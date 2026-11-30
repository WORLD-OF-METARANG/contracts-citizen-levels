const { expect } = require("chai");
const { ethers } = require("hardhat");
const { time } = require("@nomicfoundation/hardhat-network-helpers");

describe("HadETasarEngine Core Kernel v2.3 — Full Audit & Freeze Suite", function () {
  const SCALE = 1_000_000n;
  const THREE_DAYS = 3 * 24 * 3600;
  const THIRTY_DAYS = 30 * 24 * 3600;
  const ONE_DAY = 24 * 3600;

  async function deployFixture() {
    const [safeAdmin, marketOperator, judicialOperator, dadgozar, mayor, citizen, guest] =
      await ethers.getSigners();

    const MockProvider = await ethers.getContractFactory("MockCitizenshipLevelProvider");
    const levelProvider = await MockProvider.deploy(safeAdmin.address);

    await levelProvider.setCitizenLevel(dadgozar.address, 13); // 16,896 capacity
    await levelProvider.setCitizenLevel(mayor.address, 9);     // 796 capacity
    await levelProvider.setCitizenLevel(citizen.address, 4);   // 18 capacity
    await levelProvider.setCitizenLevel(guest.address, 0);     // 1 capacity

    const Engine = await ethers.getContractFactory("HadETasarEngine");
    const engine = await Engine.deploy(
      safeAdmin.address,
      await levelProvider.getAddress(),
      THREE_DAYS,
      ONE_DAY
    );

    return {
      engine,
      levelProvider,
      safeAdmin,
      marketOperator,
      judicialOperator,
      dadgozar,
      mayor,
      citizen,
      guest,
    };
  }

  it("Should deduct leased capacity from lessor native balance and prevent double-spending", async function () {
    const { engine, safeAdmin, marketOperator, dadgozar, mayor, citizen } = await deployFixture();

    await engine.connect(safeAdmin).setMarketModule(marketOperator.address);
    await engine
      .connect(dadgozar)
      ["createProposal(uint8,uint256,uint256)"](4, 10_000, 10n * SCALE);

    await engine
      .connect(marketOperator)
      .marketLeaseCapacity(mayor.address, citizen.address, 500n * SCALE, 5 * ONE_DAY);

    expect(await engine.getNativeHadETasar(mayor.address)).to.equal(296n * SCALE);
    expect(await engine.getLeasedHadETasar(citizen.address)).to.equal(500n * SCALE);

    await expect(
      engine.connect(mayor).castVote(1, true, 350n * SCALE)
    ).to.be.revertedWithCustomError(engine, "InsufficientHadETasar");

    await engine.connect(citizen).castVote(1, true, 500n * SCALE);
    expect(await engine.getLeasedHadETasar(citizen.address)).to.equal(0n);
  });

  it("Should reset depletedAt accurately when partially recovered balance is re-depleted", async function () {
    const { engine, safeAdmin, marketOperator, mayor, citizen } = await deployFixture();
    await engine.connect(safeAdmin).setMarketModule(marketOperator.address);

    // Deplete Citizen's full 18 native capacity
    await engine
      .connect(marketOperator)
      .marketLeaseCapacity(citizen.address, mayor.address, 18n * SCALE, ONE_DAY);
    expect(await engine.getNativeHadETasar(citizen.address)).to.equal(0n);

    // Wait 12 hours -> recovers 9 units (50% of 18)
    await time.increase(12 * 3600);
    const recovered = await engine.getNativeHadETasar(citizen.address);
    expect(recovered).to.equal(9n * SCALE);

    // Lease all 9 recovered units -> native balance hits 0 again, depletedAt must reset to now
    await engine
      .connect(marketOperator)
      .marketLeaseCapacity(citizen.address, mayor.address, 9n * SCALE, ONE_DAY);
    expect(await engine.getNativeHadETasar(citizen.address)).to.equal(0n);

    // 10 seconds later, balance must still be 0 (not immediately jumping back to 9)
    await time.increase(10);
    expect(await engine.getNativeHadETasar(citizen.address)).to.equal(0n);
  });

  it("Should revert on self-lease, zero duration, or insufficient lessor capacity", async function () {
    const { engine, safeAdmin, marketOperator, mayor, citizen } = await deployFixture();
    await engine.connect(safeAdmin).setMarketModule(marketOperator.address);

    await expect(
      engine.connect(marketOperator).marketLeaseCapacity(mayor.address, mayor.address, 10n * SCALE, ONE_DAY)
    ).to.be.revertedWithCustomError(engine, "SelfLeaseNotAllowed");

    await expect(
      engine.connect(marketOperator).marketLeaseCapacity(mayor.address, citizen.address, 10n * SCALE, 0)
    ).to.be.revertedWithCustomError(engine, "InvalidLeaseDuration");

    await expect(
      engine.connect(marketOperator).marketLeaseCapacity(citizen.address, mayor.address, 50n * SCALE, ONE_DAY)
    ).to.be.revertedWithCustomError(engine, "InsufficientHadETasar");
  });

  it("Should isolate lease tranches without extending older expiries and consume earliest first", async function () {
    const { engine, safeAdmin, marketOperator, dadgozar, mayor, citizen } = await deployFixture();

    await engine.connect(safeAdmin).setMarketModule(marketOperator.address);
    await engine
      .connect(dadgozar)
      ["createProposal(uint8,uint256,uint256)"](4, 10_000, 10n * SCALE);

    await engine
      .connect(marketOperator)
      .marketLeaseCapacity(mayor.address, citizen.address, 100n * SCALE, 10 * ONE_DAY);

    await engine
      .connect(marketOperator)
      .marketLeaseCapacity(mayor.address, citizen.address, 40n * SCALE, ONE_DAY);

    expect(await engine.getActiveLeaseCount(citizen.address)).to.equal(2);
    expect(await engine.getNativeHadETasar(mayor.address)).to.equal(656n * SCALE);

    await engine.connect(citizen).castVote(1, true, 40n * SCALE);

    await time.increase(ONE_DAY + 1);
    expect(await engine.getLeasedHadETasar(citizen.address)).to.equal(100n * SCALE);
    expect(await engine.getActiveLeaseCount(citizen.address)).to.equal(1);
  });

  it("Should support 30-day voting period, hook override, and full timelocked execution", async function () {
    const { engine, safeAdmin, dadgozar } = await deployFixture();

    expect(await engine.MAX_VOTING_PERIOD()).to.equal(60 * 24 * 3600);

    await engine
      .connect(dadgozar)
      ["createSettlementLiberationProposal(uint256,uint256,uint256,uint256)"](
        300,
        10_000,
        100n * SCALE,
        THIRTY_DAYS
      );

    const prop = await engine.getProposal(1);
    expect(prop.votingEndsAt - prop.createdAt).to.equal(BigInt(THIRTY_DAYS));

    await engine.connect(dadgozar).castVote(1, true, 200n * SCALE);

    // Advance past 30-day voting + 1-day timelock and execute via Safe Admin (EXECUTOR_ROLE)
    await time.increase(THIRTY_DAYS + ONE_DAY + 1);
    await engine.connect(safeAdmin).executeProposal(1);

    const executedProp = await engine.getProposal(1);
    expect(executedProp.executed).to.equal(true);
  });
});
