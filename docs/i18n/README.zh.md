<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:32:07Z | d1cf47f6d33b -->
<div dir="ltr" lang="zh-CN" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / contracts-citizen-levels" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/contracts-citizen-levels" />
  <meta itemprop="programmingLanguage" content="Solidity ^0.8.24 (Standalone OpenZeppelin v5-compatible AccessControl/Pausable/ReentrancyGuard/Ownable2Step/ERC721/ERC1155) + Hardhat (`hardhat/hardhat.config.js` Arbitrum One `42161` / Arbitrum Sepolia `421614`) + Ethers v6 deployment scripts" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="zh-CN" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**官方语言 (7/7)：** [English](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.ja.md)
> **治理角色 (`blockchain-cryptography` · `REPO-033`):** 面向 **梅塔朗元宇宙世界 (MetaRang)** (`REPO-033`) Arbitrum One (`chainId: 42161`) 的链上 13 级公民晋升、灵魂绑定/可转移 ERC-721 与 ERC-1155 资产套件以及 `HadETasarEngine` v2.4 治理内核。包含 `14` 个 Solidity `^0.8.24` 生产合约（`4,063` 行非测试代码），涵盖 `HadETasarEngine.sol`（`1,146` 行，`1e6` 定点数）、`LevelKeyNFT`、`LevelRewardNFT`、`LevelAssets1155`、`UserStorage`、`BatchUserStorage`、`WhitelistWithLevelsAdvanced`、`ThirteenLevelAccess`、`ProductionLevelSystem` 及 `tokens/PSDToken.sol`。四层审计发现 **3 项 HIGH 缺陷**：`SEC-CLV-01`（提案人无质押自定法定人数 `1` 与最高 `5.0x` 倍率、允许自投、24 小时充能对抗 60 天租期的 `60x` 租赁通胀、0 级女巫投票及 13 级容量偏移 `16,896` vs `16,369`）；`SEC-CLV-02`（`ProductionLevelSystem` 缺少 `withdraw()` 导致 ETH 永久锁死、ERC-721 CEI 重入漏洞及缺失 `addXP()`，以及 `WhitelistWithLevelsAdvanced` 钱包覆盖）；`SEC-CLV-03`（`PSDToken` 供应上限与 `token-psd` 冲突 `10,000x` 且缺失 `HadETasarEngine` 等合约 ABI）。
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / contracts-citizen-levels`（13级公民权限套件、`LevelAssets1155` 与 `HadETasarEngine` v2.4 治理内核）

面向 **梅塔朗元宇宙世界 (MetaRang)** (`REPO-033`) Arbitrum One (`chainId: 42161`) 的链上 13 级公民晋升、灵魂绑定/可转移 ERC-721 与 ERC-1155 资产套件以及 `HadETasarEngine` v2.4 治理内核。包含 `14` 个 Solidity `^0.8.24` 生产合约（`4,063` 行非测试代码），涵盖 `HadETasarEngine.sol`（`1,146` 行，`1e6` 定点数）、`LevelKeyNFT`、`LevelRewardNFT`、`LevelAssets1155`、`UserStorage`、`BatchUserStorage`、`WhitelistWithLevelsAdvanced`、`ThirteenLevelAccess`、`ProductionLevelSystem` 及 `tokens/PSDToken.sol`。四层审计发现 **3 项 HIGH 缺陷**：`SEC-CLV-01`（提案人无质押自定法定人数 `1` 与最高 `5.0x` 倍率、允许自投、24 小时充能对抗 60 天租期的 `60x` 租赁通胀、0 级女巫投票及 13 级容量偏移 `16,896` vs `16,369`）；`SEC-CLV-02`（`ProductionLevelSystem` 缺少 `withdraw()` 导致 ETH 永久锁死、ERC-721 CEI 重入漏洞及缺失 `addXP()`，以及 `WhitelistWithLevelsAdvanced` 钱包覆盖）；`SEC-CLV-03`（`PSDToken` 供应上限与 `token-psd` 冲突 `10,000x` 且缺失 `HadETasarEngine` 等合约 ABI）。

> **安全与公开仓库声明：** 严禁将私钥、助记词、生产环境 RPC 密钥、`.env` 机密信息或未加密凭证提交至公开分支、Issue 或 Pull Request。智能合约、DAO 与 Web3 安全漏洞必须严格按照 `SECURITY.md` 进行保密披露。

---

## 1. 架构角色与四维治理分类法 (4D Governance Taxonomy)

面向 **梅塔朗元宇宙世界 (MetaRang)** (`REPO-033`) Arbitrum One (`chainId: 42161`) 的链上 13 级公民晋升、灵魂绑定/可转移 ERC-721 与 ERC-1155 资产套件以及 `HadETasarEngine` v2.4 治理内核。包含 `14` 个 Solidity `^0.8.24` 生产合约（`4,063` 行非测试代码），涵盖 `HadETasarEngine.sol`（`1,146` 行，`1e6` 定点数）、`LevelKeyNFT`、`LevelRewardNFT`、`LevelAssets1155`、`UserStorage`、`BatchUserStorage`、`WhitelistWithLevelsAdvanced`、`ThirteenLevelAccess`、`ProductionLevelSystem` 及 `tokens/PSDToken.sol`。四层审计发现 **3 项 HIGH 缺陷**：`SEC-CLV-01`（提案人无质押自定法定人数 `1` 与最高 `5.0x` 倍率、允许自投、24 小时充能对抗 60 天租期的 `60x` 租赁通胀、0 级女巫投票及 13 级容量偏移 `16,896` vs `16,369`）；`SEC-CLV-02`（`ProductionLevelSystem` 缺少 `withdraw()` 导致 ETH 永久锁死、ERC-721 CEI 重入漏洞及缺失 `addXP()`，以及 `WhitelistWithLevelsAdvanced` 钱包覆盖）；`SEC-CLV-03`（`PSDToken` 供应上限与 `token-psd` 冲突 `10,000x` 且缺失 `HadETasarEngine` 等合约 ABI）。

| 治理维度 | 基于源码核验的真实值 | 权威参考 |
| :--- | :--- | :--- |
| **仓库编号与包标识** | `REPO-033` · `WORLD-OF-METARANG/contracts-citizen-levels` · `Metaverse-Rang-Citizen-Levels` (`2.4.0 (Solidity ^0.8.24 · 14 Core Contracts · HadETasarEngine v2.4 + 13-Level Suite)`) | `audit-engine/catalog/index-40-repos.json` |
| **维度 1 — 科学分支** | `blockchain-cryptography` (Web3, Governance, Sovereign Assets & Arbitrum ABI) | `audit-engine/catalog/index-40-repos.json` |
| **维度 2 — 执行平面** | `OnChain-Web3-Arbitrum` (`arbitrum-one-smart-contract`) | `repo-topology/topology/repos.json` |
| **维度 3 — 关键等级** | `Tier-1-Mission-Critical` | `executive-specs/architecture/org-40-taxonomy.json` |
| **维度 4 — 审计版本与就绪度** | `AUDIT-v2026.12.19-R3` · **`84%`** | `audit-engine` Forensic Vault |
| **基线提交 SHA (`origin/main`)** | `7be5e8525612dd4a166a6a148ada5d25a2b5ebb1` | `git rev-parse origin/main` |
| **代码库规模与测试足迹** | `34` tracked files · `23` non-test modules (`4063` LOC) · `6` test files (`32` cases, `775` LOC) · `42` indexed symbols | Direct AST & Git scan of `origin/main` |
| **Web3 与 ABI 审计态势** | `REQUIRES_HIGH_GOVERNANCE_AND_CONTRACT_HARDENING` · `43%` ABI parity · 13-Level Citizen Access Suite + HadETasarEngine v2.4 (`1e6` fixed-point, Levels 0..13) + `LevelAssets1155` + `PSDToken` (2B cap conflict) | `audit-engine` Stage `stage8b-web3` |
| **开源许可证与代码所有权** | `AGPL-3.0-only (root LICENSE; .sol headers declare MIT)` · CODEOWNER `@hosseinqadiri` | `LICENSE`, `.github/CODEOWNERS` |
| **原子锁对等仓库** | `blockchain-abi`, `dao-governance`, `token-psd`, `shared-contracts`, `shared-sdk`, `ci-actions` | Cross-repo dependency mesh |
| **主域名与 Bale 工作组** | `metarang.com`, `arbiscan.io (Arbitrum One 42161)` · `kv-seed:repo:contracts-citizen-levels (team_chat_id:5726846086)` | `github-bale-router/kv-seed.json` |

---

## 2. 跨仓库架构与 Arbitrum One (`42161`) 网络拓扑

### 2.1 跨仓库依赖与爆炸半径流程图

```mermaid
flowchart LR
    LP["ICitizenshipLevelProvider (LevelKeyNFT / Whitelist)"] -->|"getCitizenLevel(user) [0..13]"| HDE["HadETasarEngine.sol v2.4 (SCALE 1e6 · 1,146 LOC)"]
    HDE -->|"Proposal Hooks / Quorum"| PLUG["IProposalRuleHook & IQuorumCalculator"]
    HDE -->|"60d Lease Tranches vs 24h Recharge [SEC-CLV-01]"| MKT["MARKET_ROLE / JUDICIAL_ROLE"]
    TLA["ThirteenLevelAccess / ProductionLevelSystem [SEC-CLV-02]"] -->|"mintLevelKey / mintLevelReward"| NFT["LevelKeyNFT (Soulbound) & LevelRewardNFT"]
    L1155["LevelAssets1155 (Soulbound + Transferable)"] -->|"100% ABI Match in blockchain-abi · Omitted in shared-sdk"| ABI["blockchain-abi (6/14 Parity) & shared-sdk"]
    PSD["tokens/PSDToken.sol (2B Cap)"] -.->|"10,000x Conflict vs token-psd 200K [SEC-CLV-03]"| TPSD["token-psd/PSD.sol"]
    DAO["dao-governance/workers/index.ts (Tier-13: 16,369)"] -.->|"527-Unit Drift vs 16,896 [SEC-CLV-01]"| HDE
```

### 2.2 链上执行、治理与 ABI 校验时序图

```mermaid
sequenceDiagram
    participant Citizen as Citizen Wallet (Tier 1..13)
    participant HDE as HadETasarEngine v2.4
    participant LP as ICitizenshipLevelProvider
    participant Hook as IProposalRuleHook / IQuorumCalculator
    participant Exec as EXECUTOR_ROLE (Gnosis Safe 2-of-3)
    Citizen->>HDE: createProposal(targetLevel, multiplierBps, baseQuorumScaled)
    HDE->>LP: getCitizenLevel(proposer)
    HDE->>Hook: resolveVotingPeriod() & calculateQuorum() [optional]
    Citizen->>HDE: castVote(proposalId, support, amountToConsumeScaled)
    HDE->>HDE: Prune expired leases -> consume leased then native balance
    HDE->>HDE: effectiveImpact = mulDiv(consumed, multiplierBps, 10000) * (1 - penalty)
    Exec->>HDE: executeProposal(proposalId) [after votingEndsAt + timelockDelay]
    HDE->>Hook: onProposalExecuted(proposalId, executor, isSettlement, radius)
```

---

## 3. 代码库解剖与完整导出符号矩阵 (AST Ground-Truth)

### 3.1 经核验的仓库目录结构

```text
contracts-citizen-levels/
├── .github/
│   ├── CODEOWNERS                            # Canonical @hosseinqadiri ownership
│   └── workflows/metarang-core.yml           # ci-actions@v2 caller (ai-spec-gate.needs drift -> SEC-CLV-04)
├── HadETasarEngine.sol                       # Core Governance Kernel v2.4 (1,146 LOC, CRLF, SEC-CLV-01/04)
├── LevelAssets1155.sol                       # ERC-1155 Soulbound/Transferable assets (167 LOC, 100% ABI match)
├── LevelKeyNFT.sol                           # Soulbound ERC-721 Level Key (77 LOC, 100% ABI match)
├── LevelRewardNFT.sol                        # Transferable ERC-721 Level Reward (60 LOC, 100% ABI match)
├── UserStorage.sol                           # Citizen wallet & level storage (96 LOC, 100% ABI match)
├── BatchUserStorage.sol                      # Batch citizen migration storage (69 LOC, 100% ABI match)
├── WhitelistWithLevelsAdvanced.sol           # Dual-index whitelist (106 LOC, 100% ABI match, SEC-CLV-02)
├── WhitelistWithLevelsP.sol                  # Legacy whitelist + access wrapper (130 LOC)
├── MerkleWhitelist.sol                       # Merkle-proof whitelist verifier (62 LOC)
├── ProductionLevelSystem.sol                 # 13x7 step upgrade contract (109 LOC, ETH lock + CEI -> SEC-CLV-02)
├── ThirteenLevelAccess.sol                   # Modular 13-level paid upgrade engine (185 LOC)
├── ThirteenLevelAccessKey_Deployable.sol     # Standalone ERC-721 + 13-level monolith (634 LOC)
├── tokens/PSDToken.sol                       # Standalone 2B-cap PSD ERC-20 (266 LOC, conflict -> SEC-CLV-03)
├── interfaces/IHadETasarPlugins.sol          # Plugin interfaces for LevelProvider/Hook/Quorum/Market/Judicial
├── hardhat/hardhat.config.js                 # Solidity 0.8.24 Arbitrum One (42161) & Sepolia (421614) config
├── scripts/deploy-core.js & deploy-liquidity-v3.js # Safe 2-of-3 guarded Arbitrum deployment scripts
├── mocks/ & test/                            # 4 mocks + 5 test suites (775 LOC; missing root package.json)
├── GEMINI.md                                 # Canonical AI context synchronized with repo-topology
├── LICENSE                                   # GNU AGPL-3.0-only
└── README.md                                 # 7-language synchronized documentation
```

### 3.2 完整导出合约、函数与符号清单

包含 `42` 个条目的完整 AST 符号快照已归档于 `WORLD-OF-METARANG/code-graph/snapshots/repos/contracts-citizen-levels.symbols.json`：

| 符号 / 合约 / 产物 | 类别 | 源文件与行号 |
| :--- | :--- | :--- |
| `HadETasarEngine` | `contract` | `HadETasarEngine.sol:274` |
| `HadETasarEngine.setLevelProvider` | `function` | `HadETasarEngine.sol:493` |
| `HadETasarEngine.setProposalRuleHook` | `function` | `HadETasarEngine.sol:500` |
| `HadETasarEngine.setQuorumCalculator` | `function` | `HadETasarEngine.sol:506` |
| `HadETasarEngine.setMarketModule` | `function` | `HadETasarEngine.sol:512` |
| `HadETasarEngine.setJudicialModule` | `function` | `HadETasarEngine.sol:524` |
| `HadETasarEngine.setGovernanceDelays` | `function` | `HadETasarEngine.sol:536` |
| `HadETasarEngine.marketLeaseCapacity` | `function` | `HadETasarEngine.sol:585` |
| `HadETasarEngine.marketRevokeLease` | `function` | `HadETasarEngine.sol:637` |
| `HadETasarEngine.createProposal` | `function` | `HadETasarEngine.sol:648` |
| `HadETasarEngine.createSettlementLiberationProposal` | `function` | `HadETasarEngine.sol:665` |
| `HadETasarEngine.castVote` | `function` | `HadETasarEngine.sol:682` |
| `HadETasarEngine.executeProposal` | `function` | `HadETasarEngine.sol:714` |
| `HadETasarEngine.getCurrentHadETasar` | `function` | `HadETasarEngine.sol:1126` |
| `HadETasarEngine.calculateQuadraticWeight` | `function` | `HadETasarEngine.sol:1143` |
| `BatchUserStorage` | `contract` | `BatchUserStorage.sol:6` |
| `BatchUserStorage.addUsersBatch` | `function` | `BatchUserStorage.sol:34` |
| `UserStorage` | `contract` | `UserStorage.sol:6` |
| `UserStorage.addUser` | `function` | `UserStorage.sol:48` |
| `UserStorage.addLevel` | `function` | `UserStorage.sol:74` |
| `LevelKeyNFT` | `contract` | `LevelKeyNFT.sol:7` |
| `LevelKeyNFT.mintLevelKey` | `function` | `LevelKeyNFT.sol:47` |
| `LevelRewardNFT` | `contract` | `LevelRewardNFT.sol:7` |
| `LevelRewardNFT.mintLevelReward` | `function` | `LevelRewardNFT.sol:46` |
| `LevelAssets1155` | `contract` | `LevelAssets1155.sol:7` |
| `LevelAssets1155.configureAsset` | `function` | `LevelAssets1155.sol:81` |
| `LevelAssets1155.configureDefaultAssets` | `function` | `LevelAssets1155.sol:110` |
| `LevelAssets1155.mintAsset` | `function` | `LevelAssets1155.sol:139` |
| `WhitelistWithLevelsAdvanced` | `contract` | `WhitelistWithLevelsAdvanced.sol:6` |
| `WhitelistWithLevelsAdvanced.assignWallet` | `function` | `WhitelistWithLevelsAdvanced.sol:66` |
| `WhitelistWithLevels` | `contract` | `WhitelistWithLevelsP.sol:12` |
| `ThirteenLevelAccessWithWhitelist` | `contract` | `WhitelistWithLevelsP.sol:74` |
| `MerkleWhitelist` | `contract` | `MerkleWhitelist.sol:7` |
| `ProductionLevelSystem` | `contract` | `ProductionLevelSystem.sol:10` |
| `ThirteenLevelAccess` | `contract` | `ThirteenLevelAccess.sol:14` |
| `ThirteenLevelAccessKeyDeployable` | `contract` | `ThirteenLevelAccessKey_Deployable.sol:13` |
| `PSDToken` | `contract` | `tokens/PSDToken.sol:11` |
| `ICitizenshipLevelProvider` | `interface` | `interfaces/IHadETasarPlugins.sol:4` |
| `IProposalRuleHook` | `interface` | `interfaces/IHadETasarPlugins.sol:8` |
| `IQuorumCalculator` | `interface` | `interfaces/IHadETasarPlugins.sol:45` |
| `IHadETasarMarket` | `interface` | `interfaces/IHadETasarPlugins.sol:54` |
| `IJudicialModule` | `interface` | `interfaces/IHadETasarPlugins.sol:63` |

---

## 4. 合约、治理数学模型与三方 ABI 一致性核验

### 4.1 跨仓库合约、数学公式与 ABI 核验矩阵

| 合约 / 对等接口面 | 接口 / 规范定义 | 审计核验状态 (`AUDIT-v2026.12.19-R3`) |
| :--- | :--- | :--- |
| `BatchUserStorage.sol` | `7` fns / `3` events / `5` errors (`Ownable2Step`) | VERIFIED (`100%` parity with `blockchain-abi/BatchUserStorage.abi` & `shared-sdk`) |
| `UserStorage.sol` | `8` fns / `4` events / `5` errors (`Ownable2Step`) | VERIFIED (`100%` parity with `blockchain-abi/UserStorage.abi` & `shared-sdk`) |
| `LevelKeyNFT.sol` | `24` fns (`23u`) / `7` events / `14` errors (Soulbound ERC-721) | VERIFIED (`100%` parity with `blockchain-abi/LevelKeyNFT.abi` & `shared-sdk`) |
| `LevelRewardNFT.sol` | `24` fns (`23u`) / `7` events / `13` errors (ERC-721) | VERIFIED (`100%` parity with `blockchain-abi/LevelRewardNFT.abi` & `shared-sdk`) |
| `LevelAssets1155.sol` | `23` fns / `9` events / `15` errors (Soulbound + Transferable ERC-1155) | PARTIAL (`100%` match in `blockchain-abi/LevelAssets1155.abi`; **OMITTED in `shared-sdk/src/contracts/abis.ts`**) |
| `WhitelistWithLevelsAdvanced.sol` | `13` fns / `4` events / `8` errors (`addUser`, `assignWallet`) | VERIFIED ABI (`100%` match), HIGH logic bug (`SEC-CLV-02`: duplicate wallet overwrite) |
| `HadETasarEngine.sol` v2.4 & 7 other contracts | Governance kernel, `ThirteenLevelAccess`, `ProductionLevelSystem`, `PSDToken` | MISSING (`0` published ABIs in `blockchain-abi`; `CitizenLevelCore`/`CitizenLevelsPele` are 1-fn stubs) |
| `HadETasarEngine.sol` vs `dao-governance` & `token-psd` | Tier-13 capacity `16,896` vs `16,369`; `PSDToken` `2B` vs `200K` | DIVERGENT (`SEC-CLV-01`: 527-unit Tier-13 drift; `SEC-CLV-03`: 10,000x PSD supply cap conflict) |

### 4.2 标准集成、验证与安全护栏代码片段

```solidity
// Required P0 Governance Hardening Pattern (MR-CLV-01-GOVERNANCE-HARDEN):
// 1. Enforce protocol minimum quorum floor & forbid proposer self-voting in HadETasarEngine:
if (prop.proposer == ctx.voter) revert SelfVoteProhibited();
if (draft.quorumRequiredScaled < minQuorumForTier[targetLevel]) revert QuorumBelowFloor();

// 2. Cap lessor native recharge by subtracting active leased-out principal until lease expiry:
uint256 effectiveCap = maxCap > acct.activeLeasedOutScaled ? maxCap - acct.activeLeasedOutScaled : 0;

// 3. Enforce unique wallet bijection in WhitelistWithLevelsAdvanced.assignWallet():
if (usersByWallet[wallet].wallet != address(0)) revert WalletAlreadyAssigned();
```

---

## 5. 精确安装、同步、构建与本地验证命令

```bash
# 1. Verify Hardhat config & Arbitrum One deployment scripts syntax
node --check hardhat/hardhat.config.js && node --check scripts/deploy-core.js && node --check scripts/deploy-liquidity-v3.js

# 2. Validate Slither JSON configurations
python3 -m json.tool slither.config.json > /dev/null && python3 -m json.tool test/slither.config.json > /dev/null

# 3. Audit tracked Solidity inventory & CRLF status (SEC-CLV-04)
git ls-files '*.sol' | wc -l
```

---

## 6. 运行环境、网络 (`42161`) 与安全配置矩阵

| 配置键 / 参数 | 作用域 / 网络平面 | 运行职责与安全边界 |
| :--- | :--- | :--- |
| `DEPLOYER_PRIVATE_KEY` | `hardhat/hardhat.config.js:4` (Gas Only) | Deployment gas signer only; `scripts/deploy-core.js` blocks EOA reuse as `SAFE_MULTISIG_ADDRESS` on Arbitrum One (`42161`). |
| `ARBITRUM_ONE_RPC_URL` / `ARBITRUM_SEPOLIA_RPC_URL` | `hardhat/hardhat.config.js:23,28` | Defaults to public `arb1.arbitrum.io/rpc` (`42161`) and `sepolia-rollup.arbitrum.io/rpc` (`421614`). |
| `SAFE_MULTISIG_ADDRESS` | `scripts/deploy-core.js:21` | Verified Gnosis Safe 2-of-3 bytecode contract receiving `DEFAULT_ADMIN_ROLE`, `EXECUTOR_ROLE`, `GUARDIAN_ROLE`, `PAUSER_ROLE`. |
| `LEVEL_PROVIDER_ADDRESS` | `scripts/deploy-core.js:39` | Production `ICitizenshipLevelProvider` contract address (bytecode-verified on mainnet; auto-deploys mock on testnet). |
| `DEFAULT_VOTING_PERIOD` / `DEFAULT_TIMELOCK_DELAY` | `scripts/deploy-core.js:61-62` (`3d` / `24h`) | Bounded on-chain by `MIN_VOTING_PERIOD = 1h .. 60d` and `MIN_TIMELOCK_DELAY = 1h .. 30d`. |
| `PSD_INITIAL_MINT` | `scripts/deploy-core.js:60` (`0`) | Initial mint passed to `tokens/PSDToken.sol` (`2B` cap conflicts `10,000x` with `token-psd/PSD.sol` -> `SEC-CLV-03`). |

---

## 7. 零绕过四重门禁 (`ci-actions@v2`) 治理与活跃审计发现

### 7.1 四大强制性零绕过 CI/CD 硬门禁

| 硬门禁 | 可复用工作流 (`ci-actions@v2`) | 确定性强制校验范围 |
| :--- | :--- | :--- |
| 门禁 1：`governance` | `reusable-pr-governance.yml@v2` | 校验 Conventional Commit PR 标题、DCO 签名 (`Signed-off-by`)、`Citizen-ID` (`HM-\d{4,10}`)、`Task-UID` 及 `Closes WORLD-OF-METARANG/<repo>#<num>` 关联。 |
| 门禁 2：`auto-ci` + `domain-pr-gates` | `reusable-auto-ci.yml@v2` 与 `reusable-domain-pr-gates.yml@v2` | 执行技术栈检测、Foundry/Hardhat/Node/JSON/TOML 校验、ABI Schema 验证及严格 LF 换行符检查。 |
| 门禁 3：`security-gate` | `reusable-security-gate.yml@v2` | 在零绕过策略下运行 Gitleaks 密钥扫描、Semgrep SAST、Trivy 依赖漏洞扫描、40 位 Action SHA 固定校验与 AI 红队审计。 |
| 门禁 4：`ai-spec-gate` | `reusable-ai-spec-gate.yml@v2` | 逐行比对 PR 差异与关联 `task-hub` 强制规范及双语交付文档 `docs/tasks/<TASK-UID>/README.md` 的一致性。 |

### 7.2 活跃智能合约、`sharp-edges`、`insecure-defaults` 与 CI 风险监控清单 (`AUDIT-v2026.12.19-R3`)

| 发现编号 | 严重级别 | 文件:行号定位与提交溯源 | 经核验的取证证据与安全影响 |
| :--- | :---: | :--- | :--- |
| `SEC-CLV-01` | **HIGH** | `HadETasarEngine.sol:316,585-635,648-686,745-776,1013-1030,1049-1076` (`2641ef3 | 2026-12-06 | Parsa.Rad | fix: HadETasarEngine.sol (#41)`) | **Proposer-controlled quorum/multiplier bypass, self-voting, 60x lease-recharge amplification & Tier-13 drift** — `createProposal()` accepts untrusted `baseQuorumScaled` (as low as `1` = `0.000001` units when `quorumCalculator == address(0)`) and `multiplierBps` (up to `50_000` = `5.0x`) with zero proposal stake, and `castVote()` permits proposers to vote on their own proposals and allows Level-0 guests (`1 * SCALE` every 24h) unlimited Sybil voting. In `marketLeaseCapacity()`, deducting leased capacity from `lessor` immediately triggers a 24h native recharge (`RECHARGE_CYCLE_SECONDS = 86_400`) while the lessee holds the lease up to `MAX_LEASE_DURATION = 60 days` (up to `60x` voting-power inflation per lessor). `_recordVote()` omits cross-tier burn/decay and ignores `calculateQuadraticWeight()`, and `_tierMaxCapacity[13]` (`16,896`) diverges from `dao-governance` (`16,369`). |
| `SEC-CLV-02` | **HIGH** | `ProductionLevelSystem.sol:56-97; WhitelistWithLevelsAdvanced.sol:66-78; LevelAssets1155.sol:139-166` (`2966a9b | 2026-11-18 | Parsa.Rad | citizen level contract Add files via upload (#6)`) | **Permanent ETH lock, ERC-721 CEI reentrancy & stranded XP in `ProductionLevelSystem`; wallet overwrite in `WhitelistWithLevelsAdvanced`** — `ProductionLevelSystem.buyNextLevelKeyAndAdvance()` collects ETH (`payable`) with zero `withdraw()` function (locking all funds permanently), performs external `rewardNFT.mintLevelReward(msg.sender, nextLevel)` (`_safeMint` callback) before mutating `p.level`/`p.step` without `nonReentrant` (CEI reentrancy), and lacks any `addXP()` function (stranding all users at `WELCOME_XP = 50`). `WhitelistWithLevelsAdvanced.assignWallet()` never checks `usersByWallet[wallet].wallet != address(0)`, allowing a second user ID to overwrite an existing wallet mapping. `LevelAssets1155.mintAsset()` allows `amount == 0` mints and ignores `config.claimAmount`, while `configureAsset()` can retroactively flip `Transferable` assets to `Soulbound`. |
| `SEC-CLV-03` | **HIGH** | `tokens/PSDToken.sol:18 vs token-psd/PSD.sol:15; blockchain-abi/dist/index.json; shared-sdk/src/contracts/abis.ts` (`f36f2ae | 2026-11-28 | Parsa.Rad | Create PSDToken.sol (#16); 2966a9b | 2026-11-18 | Parsa.Rad`) | **10,000x `PSDToken` supply cap conflict vs `token-psd` & missing ABIs for `HadETasarEngine` + 7 contracts** — `tokens/PSDToken.sol:18` sets `MAX_SUPPLY = 2_000_000_000 * 1e18` (2B PSD), conflicting `10,000x` with canonical `token-psd/PSD.sol:15` (`200_000 * 1e18`). Meanwhile, only `6/14` production contracts have matching ABIs in `blockchain-abi` (`BatchUserStorage`, `UserStorage`, `LevelKeyNFT`, `LevelRewardNFT`, `LevelAssets1155`, `WhitelistWithLevelsAdvanced`), `shared-sdk` omits `LevelAssets1155`, `CitizenLevelCore`/`CitizenLevelsPele` remain 1-function stubs, and `HadETasarEngine` v2.4 has zero published ABI. |
| `SEC-CLV-04` | **MEDIUM** | `HadETasarEngine.sol:1065; hardhat/hardhat.config.js; Root (missing package.json); .github/workflows/metarang-core.yml:34` (`2641ef3 | 2026-12-06 | Parsa.Rad; c6369be | 2026-11-28 | Parsa.Rad; 7be5e85 | 2026-12-17 | hosseinqadiri`) | **Inline static-analysis suppression comment, unrunnable Hardhat suite, 12 CRLF contracts & CI queue drift** — `HadETasarEngine.sol:1065` contains a banned inline Slither divide-before-multiply suppression comment violating `ci-actions@v2` Zero-Override rules; missing root `package.json`/`package-lock.json` and misplaced `hardhat/hardhat.config.js` prevent CI execution of all 5 test suites (`775` LOC); all `12` root `.sol` files retain `CRLF` endings and `SPDX-License-Identifier: MIT` vs root `AGPL-3.0`; and `.github/workflows/metarang-core.yml:34` declares `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`. |

---

## 8. `task-hub` Issue 优先工作流、XP 归属与五大治理金库

梅塔朗元宇宙世界 (**World of MetaRang**) 全部 40 个仓库中的任何智能合约、治理 Worker、ABI 或文档变更均受 `WORLD-OF-METARANG/task-hub` 单一入口流程严格治理，严禁直接推送 `main`。贡献者必须在推送分支前通过原生 Sub-Issues API 关联子 Issue，对每次提交附加 DCO 签名 (`git commit -s`)，在 `docs/tasks/<TASK-UID>/README.md` 记录双语交付物，并按四段式 XP 账本模板提交 PR。合并后，`task-hub` 将依据 `GOV-PROTO-2026-001` 计算工程 XP、更新国际开源履历并向 Bale 工作组广播签名回执。

**同步五大治理金库归档 (`AUDIT-v2026.12.19-R3` · `40/40 COMPLETE` 全覆盖)：**
- **Vault 1 (`audit-engine`):** `catalog/blockchain-cryptography/contracts-citizen-levels/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`v2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/contracts-citizen-levels.symbols.json` (`42` entries)
- **Vault 3 (`repo-topology`):** `topology/agents-guides/contracts-citizen-levels.GEMINI.md` (mirrored to root `GEMINI.md`)
- **Vault 4 (`executive-specs`):** `architecture/dossiers/blockchain-cryptography/contracts-citizen-levels-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/contracts-citizen-levels.md` (`Schema.org/SoftwareSourceCode`)

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## 实时治理、跨仓库拓扑与主表（Master Sheet）图谱

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **规范角色与架构层:** `contracts-citizen-levels` · `blockchain` / `blockchain-cryptography` (`ci_profile: solidity-foundry`) — Arbitrum Solidity citizen level progression, Had-e-Tasar & reward NFT contracts | قراردادهای هوشمند سطوح شهروندی، حد تأثیر و پاداش NFT متارنگ
- **GOV-STAGE-11 交付路径:** 标准受控 `PR -> main` 流程 (`dokploy_stage_enabled: false`)
- **治理控制平面仓库:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [动态治理宪章 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上游提供方:** [`blockchain-abi`](https://github.com/WORLD-OF-METARANG/blockchain-abi) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`core-microservices`](https://github.com/WORLD-OF-METARANG/core-microservices) · [`token-psc`](https://github.com/WORLD-OF-METARANG/token-psc)
- **下游消费方（`LOCKSTEP` 协同节点）:** 无（独立节点或控制平面）
- **已编目核心算法（`GOV-ALGO-10`）:** [`ALG-DAO-03`](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/ProductionLevelSystem.sol#L69-L79) (advanceStep) · [中央注册表](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **10 标签页主 Google Sheet 实时公开链接（Commenter 权限）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
