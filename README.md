<div align="center">

# 🌌 Metaverse Rang — Citizen Levels, Governance Kernel & PSC Ecosystem
### **Production-Grade 13-Level Access, Governance & Supply Chain Smart Contract Architecture**

[![Solidity](https://img.shields.io/badge/Solidity-%5E0.8.24-383838?style=for-the-badge&logo=solidity&logoColor=white)](https://soliditylang.org/)
[![Hardhat](https://img.shields.io/badge/Tested_with-Hardhat-FFF100?style=for-the-badge&logo=hardhat&logoColor=black)](https://hardhat.org/)
[![Foundry](https://img.shields.io/badge/Also_Tested-Foundry-FF5722?style=for-the-badge&logo=fire&logoColor=white)](https://getfoundry.sh/)
[![Slither](https://img.shields.io/badge/Audited-Slither_Static_Analysis-008080?style=for-the-badge)](https://github.com/crytic/slither)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## 📖 Project Overview

The **Metaverse Rang Citizen Levels** repository is a production-hardened, standalone, and gas-optimized smart contract suite built on **Solidity `^0.8.24`**. Alongside the **13-Level Progression & Access** architecture, Soulbound access/reputation modules, multi-tier assets (`ERC-1155`), and Merkle-tree whitelist systems for **Paradise Supply Chain (PSC)**, this release finalizes **Phase A (`MR-GOV-SPEC-001` & `[GOV-SPEC-002]`)** with the stack-safe **`HadETasarEngine` (`v2.4`)** governance kernel, standalone plugin interfaces/mocks, Soulbound **`PSDToken`**, and institutional **Gnosis Safe (2-of-3)** custody verification for **Arbitrum One (`42161`)** and **Arbitrum Sepolia (`421614`)**.

---

## 🏗️ Core Governance, Token & Plugin Suite (Phase A Freeze)

* **`contracts/governance/HadETasarEngine.sol` (`v2.4`)** — Stack-safe core governance and voting-capacity kernel (`SCALE = 1e6`, 14 capacity tiers from Level 0 to Level 13, 30-to-60-day voting periods, `LeaseTranche[]` anti-double-spend capacity deduction from `lessor`, earliest-expiry-first consumption, `MAX_ACTIVE_LEASES = 16`, Sybil/level-0 leasing and proposal guards, `depletedAt` re-depletion accuracy, `ReentrancyGuard`, `Pausable`, and `AccessControl`).
* **`contracts/interfaces/IHadETasarPlugins.sol`** — Modular interfaces for `ICitizenshipLevelProvider`, `IProposalRuleHook` (including `resolveVotingPeriod`), `IQuorumCalculator`, `IHadETasarMarket` (`onLeaseSettled(lessor, lessee, amountScaled, expiresAt)`), and `IJudicialModule` (`onAppealResolved`).
* **`contracts/mocks/MockHadETasarPlugins.sol`** — Standalone mock implementations (`MockCitizenshipLevelProvider(address owner_)` with `batchSetCitizenLevels`, `MockProposalRuleHook`, `MockQuorumCalculator`, `MockHadETasarMarket`, and `MockJudicialModule`) compatible with both **Hardhat** and offline **Remix IDE**.
* **`contracts/tokens/PSDToken.sol`** — Soulbound (`IS_SOULBOUND = true`) reputation token capped at `2,000,000,000` (`18` decimals) under `[GOV-SPEC-002]`, blocking peer-to-peer transfers and approvals while restricting minting/burning/pausing to role-authorized governance and **Safe (2-of-3)** controllers.
* **`scripts/deploy-core.js`** — Production deployment script for `PSDToken` and `HadETasarEngine` with mainnet **Safe (2-of-3)** contract bytecode verification (`getCode !== "0x"`), on-chain role custody checks, and automated deployment manifest export under `deployments/`.
* **`test/HadETasarEngine.CoreAndPlugins.test.js`** — Hardhat test suite covering proposal authorization, non-zero quorum, anti-double-spend leasing, `depletedAt` reset behavior, tranche isolation, Sybil/level-0 blocks, 30-to-60-day voting windows, hook overrides, and judicial appeals.
* **`slither.config.json`** — Static analysis configuration for automated security auditing without high/critical findings.

---

## 🛠️ Additional Ecosystem & Progression Contracts

All contracts in the progression and supply-chain layers emphasize **Custom Errors**, explicit access/role controls, and safe state transitions:

1. **`LevelRewardNFT.sol`** — Manages level reward NFTs with controlled ownership lifecycle.
2. **`LevelKeyNFT.sol`** — Level access keys featuring a **Soulbound** structure (non-transferable between wallets).
3. **`LevelAssets1155.sol`** — Manages multi-tier assets, items, and rewards using standard `ERC-1155` with separated asset policies.
4. **`MerkleWhitelist.sol`** — Merkle Tree-based whitelist verification system for secure registration and distribution.
5. **`BatchUserStorage.sol`** — Handles bulk user data registration and internal wallet balances in batches.
6. **`ProductionLevelSystem.sol`** — Core logic engine for user progression across 13 levels and 7 steps based on XP.
7. **`ThirteenLevelAccess.sol`** — Central hub for access control, ETH payments for key purchases, and level rule configurations.
8. **`WhitelistWithLevels.sol`** — Initial registration logic and user identification based on IDs and custom codes.
9. **`ThirteenLevelAccessWithWhitelist.sol`** — Bridge contract connecting the whitelist to NFT reward and key minting modules.
10. **`WhitelistWithLevelsAdvanced.sol`** — Advanced whitelist implementation supporting dynamic wallet address assignment to user IDs.
11. **`UserStorage.sol`** — Comprehensive data storage structure for user details, multi-token balances, and 3D gem assets.
12. **`ThirteenLevelAccessKey_Deployable.sol`** — Unified, optimized, and non-reentrant contract variant tailored for bytecode size constraints.
13. **`PSCSystem.t.sol`** — Foundry unit and scenario test suite for progression and supply-chain modules.

---

## 🔒 Security, Audit Hardening & Optimizations

* **Anti-Double-Spend & Tranche Isolation:** Leasing capacity deducts directly from the lessor's native capacity (`marketLeaseCapacity`) and stores isolated `LeaseTranche` entries consumed earliest-expiry-first without extending prior expiration timestamps.
* **Sybil & Boundary Guards:** Enforces `NonCitizenCannotLease`, `NonCitizenCannotPropose`, `SelfLeaseNotAllowed`, `InvalidQuorum`, `InvalidLeaseDuration` (`1s .. 60 days`), and accurate `depletedAt` tracking on re-depletion.
* **Stack-Safe Without `viaIR`:** Uses memory context structs (`ProposalDraft`, `VoteContext`) and standalone modules so contracts compile cleanly in **Hardhat** and **Remix IDE** (`0.8.24`) without stack-too-deep errors or `HH701` artifact collisions.
* **Safe (2-of-3) Custody & Zero Deployer Privileges:** Mainnet deployment checks verify contract bytecode on `SAFE_MULTISIG_ADDRESS` and confirm privileged roles belong to Safe rather than the gas deployer.
* **Reentrancy & Pause Controls:** Protects state-mutating governance and token paths with `ReentrancyGuard`, `Pausable`, and role-based access control.

---

## 🚀 Getting Started, Testing & Deployment

### 1. Clone & Install
```bash
git clone [https://github.com/ParsaAbolhasani/Metaverse-Rang-Citizen-Levels.git](https://github.com/ParsaAbolhasani/Metaverse-Rang-Citizen-Levels.git)
cd Metaverse-Rang-Citizen-Levels
npm install
```

### 2. Compile & Run Hardhat Tests + Static Analysis
```bash
npx hardhat clean && npx hardhat compile && npx hardhat test
slither . --config-file slither.config.json --fail-high
```

### 3. Deploy Core Kernel & PSDToken
```bash
npx hardhat run scripts/deploy-core.js --network arbitrumSepolia
npx hardhat run scripts/deploy-core.js --network arbitrumOne
```

### 4. Optional Foundry Build & Tests
```bash
forge build
forge test --gas-report
```

> **Liquidity Pool & PSC Token Note:** The atomic Uniswap V3 pool bootstrapper (`4,000,000 PSC : 3.0 ETH` on **Arbitrum One**) is maintained in `https://github.com/iranpsc/Metaverse-Rang-UNISWAP`.

---

## 👨‍💻 Author & Maintainer

* **Name:** Parsa Abolhasani Rad
* **Role:** Senior Full-Stack Blockchain Developer & Smart Contract Architect
* **Affiliation:** Member of the Iran Blockchain Association
* **GitHub:** https://github.com/ParsaAbolhasani
* **LinkedIn:** https://www.linkedin.com/in/parsa-abolhasani-rad-

---

## 📄 License

This project is licensed under the **MIT License**. See the `LICENSE` file for details.
