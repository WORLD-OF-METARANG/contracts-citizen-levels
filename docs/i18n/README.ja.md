<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:32:07Z | d1cf47f6d33b -->
<div dir="ltr" lang="ja-JP" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / contracts-citizen-levels" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/contracts-citizen-levels" />
  <meta itemprop="programmingLanguage" content="Solidity ^0.8.24 (Standalone OpenZeppelin v5-compatible AccessControl/Pausable/ReentrancyGuard/Ownable2Step/ERC721/ERC1155) + Hardhat (`hardhat/hardhat.config.js` Arbitrum One `42161` / Arbitrum Sepolia `421614`) + Ethers v6 deployment scripts" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ja-JP" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**公式言語 (7/7):** [English](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.ja.md)
> **ガバナンス役割 (`blockchain-cryptography` · `REPO-033`):** **メタラング・メタバース (MetaRang)** (`REPO-033`) の Arbitrum One (`chainId: 42161`) 向けオンチェーン13段階市民レベル管理、ソウルバウンド／譲渡可能 ERC-721・ERC-1155 資産群、および `HadETasarEngine` v2.4 ガバナンスカーネル。`HadETasarEngine.sol`（`1,146` 行、`1e6` 固定小数点）、`LevelKeyNFT`、`LevelRewardNFT`、`LevelAssets1155`、`UserStorage`、`BatchUserStorage`、`WhitelistWithLevelsAdvanced`、`ThirteenLevelAccess`、`ProductionLevelSystem`、`tokens/PSDToken.sol` を含む `14` 本の Solidity `^0.8.24` 契約（非テスト `4,063` LOC）で構成されます。4層監査により **3件の HIGH 欠陥** が判明しました：`SEC-CLV-01`（提案者による無担保のクォーラム `1`・倍率 `5.0x` 指定、自己投票許可、24時間充電対60日リースによる `60x` 増幅、レベル0シビル投票、レベル13容量乖離 `16,896` 対 `16,369`）、`SEC-CLV-02`（`ProductionLevelSystem` の `withdraw()` 欠如による永久ETHロック・ERC-721 CEIリエントランシー・`addXP()` 欠如、`WhitelistWithLevelsAdvanced` のウォレット上書き）、`SEC-CLV-03`（`token-psd` との `10,000x` `PSDToken` 上限競合および `HadETasarEngine` 等の ABI 欠落）。
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / contracts-citizen-levels`（13段階市民アクセス契約群、`LevelAssets1155` および `HadETasarEngine` v2.4 カーネル）

**メタラング・メタバース (MetaRang)** (`REPO-033`) の Arbitrum One (`chainId: 42161`) 向けオンチェーン13段階市民レベル管理、ソウルバウンド／譲渡可能 ERC-721・ERC-1155 資産群、および `HadETasarEngine` v2.4 ガバナンスカーネル。`HadETasarEngine.sol`（`1,146` 行、`1e6` 固定小数点）、`LevelKeyNFT`、`LevelRewardNFT`、`LevelAssets1155`、`UserStorage`、`BatchUserStorage`、`WhitelistWithLevelsAdvanced`、`ThirteenLevelAccess`、`ProductionLevelSystem`、`tokens/PSDToken.sol` を含む `14` 本の Solidity `^0.8.24` 契約（非テスト `4,063` LOC）で構成されます。4層監査により **3件の HIGH 欠陥** が判明しました：`SEC-CLV-01`（提案者による無担保のクォーラム `1`・倍率 `5.0x` 指定、自己投票許可、24時間充電対60日リースによる `60x` 増幅、レベル0シビル投票、レベル13容量乖離 `16,896` 対 `16,369`）、`SEC-CLV-02`（`ProductionLevelSystem` の `withdraw()` 欠如による永久ETHロック・ERC-721 CEIリエントランシー・`addXP()` 欠如、`WhitelistWithLevelsAdvanced` のウォレット上書き）、`SEC-CLV-03`（`token-psd` との `10,000x` `PSDToken` 上限競合および `HadETasarEngine` 等の ABI 欠落）。

> **セキュリティおよび公開リポジトリに関する注意:** 秘密鍵、ニーモニックシードフレーズ、本番RPCキー、`.env`シークレット、未暗号化の認証情報を公開ブランチ・Issue・Pull Requestへ絶対にコミットしないでください。スマートコントラクト・DAO・Web3の脆弱性は必ず`SECURITY.md`に従い非公開で報告してください。

---

## 1. アーキテクチャ役割と4次元ガバナンス分類 (4D Taxonomy)

**メタラング・メタバース (MetaRang)** (`REPO-033`) の Arbitrum One (`chainId: 42161`) 向けオンチェーン13段階市民レベル管理、ソウルバウンド／譲渡可能 ERC-721・ERC-1155 資産群、および `HadETasarEngine` v2.4 ガバナンスカーネル。`HadETasarEngine.sol`（`1,146` 行、`1e6` 固定小数点）、`LevelKeyNFT`、`LevelRewardNFT`、`LevelAssets1155`、`UserStorage`、`BatchUserStorage`、`WhitelistWithLevelsAdvanced`、`ThirteenLevelAccess`、`ProductionLevelSystem`、`tokens/PSDToken.sol` を含む `14` 本の Solidity `^0.8.24` 契約（非テスト `4,063` LOC）で構成されます。4層監査により **3件の HIGH 欠陥** が判明しました：`SEC-CLV-01`（提案者による無担保のクォーラム `1`・倍率 `5.0x` 指定、自己投票許可、24時間充電対60日リースによる `60x` 増幅、レベル0シビル投票、レベル13容量乖離 `16,896` 対 `16,369`）、`SEC-CLV-02`（`ProductionLevelSystem` の `withdraw()` 欠如による永久ETHロック・ERC-721 CEIリエントランシー・`addXP()` 欠如、`WhitelistWithLevelsAdvanced` のウォレット上書き）、`SEC-CLV-03`（`token-psd` との `10,000x` `PSDToken` 上限競合および `HadETasarEngine` 等の ABI 欠落）。

| ガバナンス次元 | ソースコード検証済みの実測値 | 公式リファレンス |
| :--- | :--- | :--- |
| **リポジトリIDとパッケージ** | `REPO-033` · `WORLD-OF-METARANG/contracts-citizen-levels` · `Metaverse-Rang-Citizen-Levels` (`2.4.0 (Solidity ^0.8.24 · 14 Core Contracts · HadETasarEngine v2.4 + 13-Level Suite)`) | `audit-engine/catalog/index-40-repos.json` |
| **次元1 — 科学ブランチ** | `blockchain-cryptography` (Web3, Governance, Sovereign Assets & Arbitrum ABI) | `audit-engine/catalog/index-40-repos.json` |
| **次元2 — 実行プレーン** | `OnChain-Web3-Arbitrum` (`arbitrum-one-smart-contract`) | `repo-topology/topology/repos.json` |
| **次元3 — 重要度ティア** | `Tier-1-Mission-Critical` | `executive-specs/architecture/org-40-taxonomy.json` |
| **次元4 — 監査バージョンと準備度** | `AUDIT-v2026.12.19-R3` · **`84%`** | `audit-engine` Forensic Vault |
| **ベースラインコミットSHA (`origin/main`)** | `7be5e8525612dd4a166a6a148ada5d25a2b5ebb1` | `git rev-parse origin/main` |
| **コードベース規模** | `34` tracked files · `23` non-test modules (`4063` LOC) · `6` test files (`32` cases, `775` LOC) · `42` indexed symbols | Direct AST & Git scan of `origin/main` |
| **Web3およびABI監査姿勢** | `REQUIRES_HIGH_GOVERNANCE_AND_CONTRACT_HARDENING` · `43%` ABI parity · 13-Level Citizen Access Suite + HadETasarEngine v2.4 (`1e6` fixed-point, Levels 0..13) + `LevelAssets1155` + `PSDToken` (2B cap conflict) | `audit-engine` Stage `stage8b-web3` |
| **ライセンスと所有権** | `AGPL-3.0-only (root LICENSE; .sol headers declare MIT)` · CODEOWNER `@hosseinqadiri` | `LICENSE`, `.github/CODEOWNERS` |
| **アトミックロック・ピア** | `blockchain-abi`, `dao-governance`, `token-psd`, `shared-contracts`, `shared-sdk`, `ci-actions` | Cross-repo dependency mesh |
| **主要ドメインとBaleグループ** | `metarang.com`, `arbiscan.io (Arbitrum One 42161)` · `kv-seed:repo:contracts-citizen-levels (team_chat_id:5726846086)` | `github-bale-router/kv-seed.json` |

---

## 2. リポジトリ横断アーキテクチャと Arbitrum One (`42161`) トポロジ

### 2.1 クロスリポジトリ依存関係および影響範囲フローチャート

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

### 2.2 オンチェーン実行・ガバナンス・ABI検証シーケンス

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

## 3. コードベース構造と完全エクスポートシンボルマトリクス (AST)

### 3.1 検証済みリポジトリディレクトリ構成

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

### 3.2 コントラクト・関数・エクスポートシンボル一覧

全 `42` 件のASTシンボルスナップショットは `WORLD-OF-METARANG/code-graph/snapshots/repos/contracts-citizen-levels.symbols.json` にアーカイブされています:

| シンボル / コントラクト / 成果物 | 種別 | ソースファイルと行番号 |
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

## 4. コントラクト・ガバナンス数理と3者間ABI整合性検証

### 4.1 クロスリポジトリ・コントラクト／数理／ABI整合性マトリクス

| コントラクト / ピア対象 | インターフェース / 仕様 | 監査検証ステータス (`AUDIT-v2026.12.19-R3`) |
| :--- | :--- | :--- |
| `BatchUserStorage.sol` | `7` fns / `3` events / `5` errors (`Ownable2Step`) | VERIFIED (`100%` parity with `blockchain-abi/BatchUserStorage.abi` & `shared-sdk`) |
| `UserStorage.sol` | `8` fns / `4` events / `5` errors (`Ownable2Step`) | VERIFIED (`100%` parity with `blockchain-abi/UserStorage.abi` & `shared-sdk`) |
| `LevelKeyNFT.sol` | `24` fns (`23u`) / `7` events / `14` errors (Soulbound ERC-721) | VERIFIED (`100%` parity with `blockchain-abi/LevelKeyNFT.abi` & `shared-sdk`) |
| `LevelRewardNFT.sol` | `24` fns (`23u`) / `7` events / `13` errors (ERC-721) | VERIFIED (`100%` parity with `blockchain-abi/LevelRewardNFT.abi` & `shared-sdk`) |
| `LevelAssets1155.sol` | `23` fns / `9` events / `15` errors (Soulbound + Transferable ERC-1155) | PARTIAL (`100%` match in `blockchain-abi/LevelAssets1155.abi`; **OMITTED in `shared-sdk/src/contracts/abis.ts`**) |
| `WhitelistWithLevelsAdvanced.sol` | `13` fns / `4` events / `8` errors (`addUser`, `assignWallet`) | VERIFIED ABI (`100%` match), HIGH logic bug (`SEC-CLV-02`: duplicate wallet overwrite) |
| `HadETasarEngine.sol` v2.4 & 7 other contracts | Governance kernel, `ThirteenLevelAccess`, `ProductionLevelSystem`, `PSDToken` | MISSING (`0` published ABIs in `blockchain-abi`; `CitizenLevelCore`/`CitizenLevelsPele` are 1-fn stubs) |
| `HadETasarEngine.sol` vs `dao-governance` & `token-psd` | Tier-13 capacity `16,896` vs `16,369`; `PSDToken` `2B` vs `200K` | DIVERGENT (`SEC-CLV-01`: 527-unit Tier-13 drift; `SEC-CLV-03`: 10,000x PSD supply cap conflict) |

### 4.2 標準統合・検証およびガードレールコード例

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

## 5. インストール・同期・ビルド・ローカル検証コマンド

```bash
# 1. Verify Hardhat config & Arbitrum One deployment scripts syntax
node --check hardhat/hardhat.config.js && node --check scripts/deploy-core.js && node --check scripts/deploy-liquidity-v3.js

# 2. Validate Slither JSON configurations
python3 -m json.tool slither.config.json > /dev/null && python3 -m json.tool test/slither.config.json > /dev/null

# 3. Audit tracked Solidity inventory & CRLF status (SEC-CLV-04)
git ls-files '*.sol' | wc -l
```

---

## 6. 環境・ネットワーク (`42161`) およびセキュリティ設定マトリクス

| 設定キー / パラメータ | スコープ / ネットワーク層 | 運用役割とセキュリティ境界 |
| :--- | :--- | :--- |
| `DEPLOYER_PRIVATE_KEY` | `hardhat/hardhat.config.js:4` (Gas Only) | Deployment gas signer only; `scripts/deploy-core.js` blocks EOA reuse as `SAFE_MULTISIG_ADDRESS` on Arbitrum One (`42161`). |
| `ARBITRUM_ONE_RPC_URL` / `ARBITRUM_SEPOLIA_RPC_URL` | `hardhat/hardhat.config.js:23,28` | Defaults to public `arb1.arbitrum.io/rpc` (`42161`) and `sepolia-rollup.arbitrum.io/rpc` (`421614`). |
| `SAFE_MULTISIG_ADDRESS` | `scripts/deploy-core.js:21` | Verified Gnosis Safe 2-of-3 bytecode contract receiving `DEFAULT_ADMIN_ROLE`, `EXECUTOR_ROLE`, `GUARDIAN_ROLE`, `PAUSER_ROLE`. |
| `LEVEL_PROVIDER_ADDRESS` | `scripts/deploy-core.js:39` | Production `ICitizenshipLevelProvider` contract address (bytecode-verified on mainnet; auto-deploys mock on testnet). |
| `DEFAULT_VOTING_PERIOD` / `DEFAULT_TIMELOCK_DELAY` | `scripts/deploy-core.js:61-62` (`3d` / `24h`) | Bounded on-chain by `MIN_VOTING_PERIOD = 1h .. 60d` and `MIN_TIMELOCK_DELAY = 1h .. 30d`. |
| `PSD_INITIAL_MINT` | `scripts/deploy-core.js:60` (`0`) | Initial mint passed to `tokens/PSDToken.sol` (`2B` cap conflicts `10,000x` with `token-psd/PSD.sol` -> `SEC-CLV-03`). |

---

## 7. ゼロオーバーライド4ゲート `ci-actions@v2` ガバナンスと監査指摘事項

### 7.1 必須4つのゼロオーバーライドCI/CDハードゲート

| ハードゲート | 再利用ワークフロー (`ci-actions@v2`) | 決定論的強制検証範囲 |
| :--- | :--- | :--- |
| ゲート1: `governance` | `reusable-pr-governance.yml@v2` | Conventional Commit形式のPRタイトル、`Signed-off-by` DCO署名、`Citizen-ID` (`HM-\d{4,10}`)、`Task-UID`、`Closes WORLD-OF-METARANG/<repo>#<num>` 連携を検証します。 |
| ゲート2: `auto-ci` + `domain-pr-gates` | `reusable-auto-ci.yml@v2` および `reusable-domain-pr-gates.yml@v2` | スタック自動検出、Foundry/Hardhat/Node/JSON/TOML検証、ABIスキーマ確認、厳格なLF改行コード検証を実行します。 |
| ゲート3: `security-gate` | `reusable-security-gate.yml@v2` | ゼロオーバーライド方針下でGitleaksシークレット検出、Semgrep SAST、Trivy脆弱性スキャン、40文字Action SHA固定、AIレッドチーム監査を実行します。 |
| ゲート4: `ai-spec-gate` | `reusable-ai-spec-gate.yml@v2` | 関連する`task-hub`必須仕様およびバイリンガル引継ぎ文書`docs/tasks/<TASK-UID>/README.md`に対するPR差分の行単位準拠を監査します。 |

### 7.2 スマートコントラクト・`sharp-edges`・`insecure-defaults`・CI監視リスト (`AUDIT-v2026.12.19-R3`)

| 指摘ID | 深刻度 | ファイル:行アンカーとコミット帰属 | 検証済みフォレンジック根拠と影響 |
| :--- | :---: | :--- | :--- |
| `SEC-CLV-01` | **HIGH** | `HadETasarEngine.sol:316,585-635,648-686,745-776,1013-1030,1049-1076` (`2641ef3 | 2026-12-06 | Parsa.Rad | fix: HadETasarEngine.sol (#41)`) | **Proposer-controlled quorum/multiplier bypass, self-voting, 60x lease-recharge amplification & Tier-13 drift** — `createProposal()` accepts untrusted `baseQuorumScaled` (as low as `1` = `0.000001` units when `quorumCalculator == address(0)`) and `multiplierBps` (up to `50_000` = `5.0x`) with zero proposal stake, and `castVote()` permits proposers to vote on their own proposals and allows Level-0 guests (`1 * SCALE` every 24h) unlimited Sybil voting. In `marketLeaseCapacity()`, deducting leased capacity from `lessor` immediately triggers a 24h native recharge (`RECHARGE_CYCLE_SECONDS = 86_400`) while the lessee holds the lease up to `MAX_LEASE_DURATION = 60 days` (up to `60x` voting-power inflation per lessor). `_recordVote()` omits cross-tier burn/decay and ignores `calculateQuadraticWeight()`, and `_tierMaxCapacity[13]` (`16,896`) diverges from `dao-governance` (`16,369`). |
| `SEC-CLV-02` | **HIGH** | `ProductionLevelSystem.sol:56-97; WhitelistWithLevelsAdvanced.sol:66-78; LevelAssets1155.sol:139-166` (`2966a9b | 2026-11-18 | Parsa.Rad | citizen level contract Add files via upload (#6)`) | **Permanent ETH lock, ERC-721 CEI reentrancy & stranded XP in `ProductionLevelSystem`; wallet overwrite in `WhitelistWithLevelsAdvanced`** — `ProductionLevelSystem.buyNextLevelKeyAndAdvance()` collects ETH (`payable`) with zero `withdraw()` function (locking all funds permanently), performs external `rewardNFT.mintLevelReward(msg.sender, nextLevel)` (`_safeMint` callback) before mutating `p.level`/`p.step` without `nonReentrant` (CEI reentrancy), and lacks any `addXP()` function (stranding all users at `WELCOME_XP = 50`). `WhitelistWithLevelsAdvanced.assignWallet()` never checks `usersByWallet[wallet].wallet != address(0)`, allowing a second user ID to overwrite an existing wallet mapping. `LevelAssets1155.mintAsset()` allows `amount == 0` mints and ignores `config.claimAmount`, while `configureAsset()` can retroactively flip `Transferable` assets to `Soulbound`. |
| `SEC-CLV-03` | **HIGH** | `tokens/PSDToken.sol:18 vs token-psd/PSD.sol:15; blockchain-abi/dist/index.json; shared-sdk/src/contracts/abis.ts` (`f36f2ae | 2026-11-28 | Parsa.Rad | Create PSDToken.sol (#16); 2966a9b | 2026-11-18 | Parsa.Rad`) | **10,000x `PSDToken` supply cap conflict vs `token-psd` & missing ABIs for `HadETasarEngine` + 7 contracts** — `tokens/PSDToken.sol:18` sets `MAX_SUPPLY = 2_000_000_000 * 1e18` (2B PSD), conflicting `10,000x` with canonical `token-psd/PSD.sol:15` (`200_000 * 1e18`). Meanwhile, only `6/14` production contracts have matching ABIs in `blockchain-abi` (`BatchUserStorage`, `UserStorage`, `LevelKeyNFT`, `LevelRewardNFT`, `LevelAssets1155`, `WhitelistWithLevelsAdvanced`), `shared-sdk` omits `LevelAssets1155`, `CitizenLevelCore`/`CitizenLevelsPele` remain 1-function stubs, and `HadETasarEngine` v2.4 has zero published ABI. |
| `SEC-CLV-04` | **MEDIUM** | `HadETasarEngine.sol:1065; hardhat/hardhat.config.js; Root (missing package.json); .github/workflows/metarang-core.yml:34` (`2641ef3 | 2026-12-06 | Parsa.Rad; c6369be | 2026-11-28 | Parsa.Rad; 7be5e85 | 2026-12-17 | hosseinqadiri`) | **Inline static-analysis suppression comment, unrunnable Hardhat suite, 12 CRLF contracts & CI queue drift** — `HadETasarEngine.sol:1065` contains a banned inline Slither divide-before-multiply suppression comment violating `ci-actions@v2` Zero-Override rules; missing root `package.json`/`package-lock.json` and misplaced `hardhat/hardhat.config.js` prevent CI execution of all 5 test suites (`775` LOC); all `12` root `.sol` files retain `CRLF` endings and `SPDX-License-Identifier: MIT` vs root `AGPL-3.0`; and `.github/workflows/metarang-core.yml:34` declares `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`. |

---

## 8. `task-hub` Issueファースト運用・XP帰属および5大ガバナンス金庫

40リポジトリからなる **メタラング・メタバース (MetaRang)** エコシステムにおけるすべてのスマートコントラクト・ガバナンスワーカー・ABI・ドキュメント変更は、`WORLD-OF-METARANG/task-hub` が統括する単一窓口ライフサイクルに従います。`main` への直接プッシュは禁止です。コントリビューターはブランチをプッシュする前にネイティブ Sub-Issues API でサブIssueを紐付け、全コミットに DCO (`git commit -s`) を付与し、`docs/tasks/<TASK-UID>/README.md` に成果を記録して4セクションXP台帳テンプレートでPRを作成します。マージ後、`task-hub` は `GOV-PROTO-2026-001` に基づき検証済みエンジニアリングXPを算出し、Baleワーキンググループへ署名付きレシートを配信します。

**同期済み5大ガバナンス金庫アーカイブ (`AUDIT-v2026.12.19-R3` · `40/40 COMPLETE` 完全網羅):**
- **Vault 1 (`audit-engine`):** `catalog/blockchain-cryptography/contracts-citizen-levels/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`v2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/contracts-citizen-levels.symbols.json` (`42` entries)
- **Vault 3 (`repo-topology`):** `topology/agents-guides/contracts-citizen-levels.GEMINI.md` (mirrored to root `GEMINI.md`)
- **Vault 4 (`executive-specs`):** `architecture/dossiers/blockchain-cryptography/contracts-citizen-levels-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/contracts-citizen-levels.md` (`Schema.org/SoftwareSourceCode`)

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## ライブ・ガバナンス、リポジトリ間トポロジー＆マスターシート・グラフ

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **標準ロールとアーキテクチャ層:** `contracts-citizen-levels` · `blockchain` / `blockchain-cryptography` (`ci_profile: solidity-foundry`) — Arbitrum Solidity citizen level progression, Had-e-Tasar & reward NFT contracts | قراردادهای هوشمند سطوح شهروندی، حد تأثیر و پاداش NFT متارنگ
- **GOV-STAGE-11 デリバリー経路:** 標準ガバナンス保護 `PR -> main` (`dokploy_stage_enabled: false`)
- **ガバナンス制御プレーン:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [リビング憲法 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上流プロバイダー:** [`blockchain-abi`](https://github.com/WORLD-OF-METARANG/blockchain-abi) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`core-microservices`](https://github.com/WORLD-OF-METARANG/core-microservices) · [`token-psc`](https://github.com/WORLD-OF-METARANG/token-psc)
- **下流コンシューマー（`LOCKSTEP` ピア）:** なし（独立ノード）
- **登録済みコアアルゴリズム（`GOV-ALGO-10`）:** [`ALG-DAO-03`](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/ProductionLevelSystem.sol#L69-L79) (advanceStep) · [中央レジストリ](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **ライブ 10 タブ Master Google Sheet（公開コメント権限ディープリンク）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
