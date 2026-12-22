<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:32:07Z | d1cf47f6d33b -->
<div dir="ltr" lang="tr-TR" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / contracts-citizen-levels" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/contracts-citizen-levels" />
  <meta itemprop="programmingLanguage" content="Solidity ^0.8.24 (Standalone OpenZeppelin v5-compatible AccessControl/Pausable/ReentrancyGuard/Ownable2Step/ERC721/ERC1155) + Hardhat (`hardhat/hardhat.config.js` Arbitrum One `42161` / Arbitrum Sepolia `421614`) + Ethers v6 deployment scripts" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="tr-TR" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Resmi Diller (7/7):** [English](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/docs/i18n/README.ja.md)
> **Yönetişim Rolü (`blockchain-cryptography` · `REPO-033`):** **MetaRang Evreni (WORLD-OF-METARANG)** (`REPO-033`) için Arbitrum One (`chainId: 42161`) üzerinde zincir üstü 13 seviyeli vatandaş ilerleme sistemi, Soulbound/devredilebilir ERC-721 & ERC-1155 anahtar/varlık paketi ve `HadETasarEngine` v2.4 yönetişim çekirdeği. `HadETasarEngine.sol` (`1,146` satır, `1e6` sabit nokta), `LevelKeyNFT`, `LevelRewardNFT`, `LevelAssets1155`, `UserStorage`, `BatchUserStorage`, `WhitelistWithLevelsAdvanced`, `ThirteenLevelAccess`, `ProductionLevelSystem` ve `tokens/PSDToken.sol` dahil `14` Solidity `^0.8.24` üretim sözleşmesi (`4,063` test dışı LOC) içerir. Dört katmanlı adli denetim **3 HIGH zafiyet** tespit etti: `SEC-CLV-01` (öneri sahibinin teminatsız `baseQuorumScaled=1` ve `5.0x` çarpan belirlemesi, kendine oy verme, 24s şarj/60g kiralama ile `60x` oy şişirmesi, Seviye-0 Sybil ve Seviye-13 sapması `16,896` vs `16,369`), `SEC-CLV-02` (`ProductionLevelSystem` içinde `withdraw()` olmaması nedeniyle kalıcı ETH kilidi, ERC-721 CEI yeniden giriş açığı, `addXP()` eksikliği ve `WhitelistWithLevelsAdvanced` cüzdan üzerine yazma) ve `SEC-CLV-03` (`token-psd` ile `10,000x` `PSDToken` arz çakışması ve `HadETasarEngine` ABI eksikliği).
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / contracts-citizen-levels` (13 Seviyeli Vatandaş Erişim Paketi, `LevelAssets1155` ve `HadETasarEngine` v2.4 Çekirdeği)

**MetaRang Evreni (WORLD-OF-METARANG)** (`REPO-033`) için Arbitrum One (`chainId: 42161`) üzerinde zincir üstü 13 seviyeli vatandaş ilerleme sistemi, Soulbound/devredilebilir ERC-721 & ERC-1155 anahtar/varlık paketi ve `HadETasarEngine` v2.4 yönetişim çekirdeği. `HadETasarEngine.sol` (`1,146` satır, `1e6` sabit nokta), `LevelKeyNFT`, `LevelRewardNFT`, `LevelAssets1155`, `UserStorage`, `BatchUserStorage`, `WhitelistWithLevelsAdvanced`, `ThirteenLevelAccess`, `ProductionLevelSystem` ve `tokens/PSDToken.sol` dahil `14` Solidity `^0.8.24` üretim sözleşmesi (`4,063` test dışı LOC) içerir. Dört katmanlı adli denetim **3 HIGH zafiyet** tespit etti: `SEC-CLV-01` (öneri sahibinin teminatsız `baseQuorumScaled=1` ve `5.0x` çarpan belirlemesi, kendine oy verme, 24s şarj/60g kiralama ile `60x` oy şişirmesi, Seviye-0 Sybil ve Seviye-13 sapması `16,896` vs `16,369`), `SEC-CLV-02` (`ProductionLevelSystem` içinde `withdraw()` olmaması nedeniyle kalıcı ETH kilidi, ERC-721 CEI yeniden giriş açığı, `addXP()` eksikliği ve `WhitelistWithLevelsAdvanced` cüzdan üzerine yazma) ve `SEC-CLV-03` (`token-psd` ile `10,000x` `PSDToken` arz çakışması ve `HadETasarEngine` ABI eksikliği).

> **Güvenlik ve Açık Depo Bildirimi:** Özel anahtarları, kurtarma ifadelerini, üretim RPC anahtarlarını, `.env` sırlarını veya şifrelenmemiş kimlik bilgilerini asla herkese açık dallara, Issue veya Pull Request kayıtlarına eklemeyin. Akıllı sözleşme, DAO ve Web3 zafiyetlerini yalnızca `SECURITY.md` uyarınca gizli olarak bildirin.

---

## 1. Mimari Rol ve 4 Boyutlu Yönetişim Taksonomisi (4D Taxonomy)

**MetaRang Evreni (WORLD-OF-METARANG)** (`REPO-033`) için Arbitrum One (`chainId: 42161`) üzerinde zincir üstü 13 seviyeli vatandaş ilerleme sistemi, Soulbound/devredilebilir ERC-721 & ERC-1155 anahtar/varlık paketi ve `HadETasarEngine` v2.4 yönetişim çekirdeği. `HadETasarEngine.sol` (`1,146` satır, `1e6` sabit nokta), `LevelKeyNFT`, `LevelRewardNFT`, `LevelAssets1155`, `UserStorage`, `BatchUserStorage`, `WhitelistWithLevelsAdvanced`, `ThirteenLevelAccess`, `ProductionLevelSystem` ve `tokens/PSDToken.sol` dahil `14` Solidity `^0.8.24` üretim sözleşmesi (`4,063` test dışı LOC) içerir. Dört katmanlı adli denetim **3 HIGH zafiyet** tespit etti: `SEC-CLV-01` (öneri sahibinin teminatsız `baseQuorumScaled=1` ve `5.0x` çarpan belirlemesi, kendine oy verme, 24s şarj/60g kiralama ile `60x` oy şişirmesi, Seviye-0 Sybil ve Seviye-13 sapması `16,896` vs `16,369`), `SEC-CLV-02` (`ProductionLevelSystem` içinde `withdraw()` olmaması nedeniyle kalıcı ETH kilidi, ERC-721 CEI yeniden giriş açığı, `addXP()` eksikliği ve `WhitelistWithLevelsAdvanced` cüzdan üzerine yazma) ve `SEC-CLV-03` (`token-psd` ile `10,000x` `PSDToken` arz çakışması ve `HadETasarEngine` ABI eksikliği).

| Yönetişim Boyutu | Kaynak Koddan Doğrulanmış Değer | Kanonik Referans |
| :--- | :--- | :--- |
| **Depo Kimliği ve Paket** | `REPO-033` · `WORLD-OF-METARANG/contracts-citizen-levels` · `Metaverse-Rang-Citizen-Levels` (`2.4.0 (Solidity ^0.8.24 · 14 Core Contracts · HadETasarEngine v2.4 + 13-Level Suite)`) | `audit-engine/catalog/index-40-repos.json` |
| **Boyut 1 — Bilim Dalı** | `blockchain-cryptography` (Web3, Governance, Sovereign Assets & Arbitrum ABI) | `audit-engine/catalog/index-40-repos.json` |
| **Boyut 2 — Yürütme Düzlemi** | `OnChain-Web3-Arbitrum` (`arbitrum-one-smart-contract`) | `repo-topology/topology/repos.json` |
| **Boyut 3 — Kritiklik Katmanı** | `Tier-1-Mission-Critical` | `executive-specs/architecture/org-40-taxonomy.json` |
| **Boyut 4 — Denetim Sürümü ve Hazırlık** | `AUDIT-v2026.12.19-R3` · **`84%`** | `audit-engine` Forensic Vault |
| **Temel Commit SHA (`origin/main`)** | `7be5e8525612dd4a166a6a148ada5d25a2b5ebb1` | `git rev-parse origin/main` |
| **Kod Tabanı Ayak İzi** | `34` tracked files · `23` non-test modules (`4063` LOC) · `6` test files (`32` cases, `775` LOC) · `42` indexed symbols | Direct AST & Git scan of `origin/main` |
| **Web3 ve ABI Denetim Durumu** | `REQUIRES_HIGH_GOVERNANCE_AND_CONTRACT_HARDENING` · `43%` ABI parity · 13-Level Citizen Access Suite + HadETasarEngine v2.4 (`1e6` fixed-point, Levels 0..13) + `LevelAssets1155` + `PSDToken` (2B cap conflict) | `audit-engine` Stage `stage8b-web3` |
| **Lisans ve Kod Sahipliği** | `AGPL-3.0-only (root LICENSE; .sol headers declare MIT)` · CODEOWNER `@hosseinqadiri` | `LICENSE`, `.github/CODEOWNERS` |
| **Atomik Kilit Eşleri** | `blockchain-abi`, `dao-governance`, `token-psd`, `shared-contracts`, `shared-sdk`, `ci-actions` | Cross-repo dependency mesh |
| **Ana Alan Adları ve Bale Grubu** | `metarang.com`, `arbiscan.io (Arbitrum One 42161)` · `kv-seed:repo:contracts-citizen-levels (team_chat_id:5726846086)` | `github-bale-router/kv-seed.json` |

---

## 2. Depolar Arası Mimari ve Arbitrum One (`42161`) Topolojisi

### 2.1 Depolar Arası Bağımlılık ve Etki Yarıçapı Akış Şeması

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

### 2.2 Zincir Üstü Yürütme, Yönetişim ve ABI Doğrulama Sıra Diyagramı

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

## 3. Kod Tabanı Anatomisi ve Tam Dışa Aktarılan Semboller Matrisi (AST)

### 3.1 Doğrulanmış Depo Dizin Yapısı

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

### 3.2 Tam Dışa Aktarılan Sözleşmeler, Fonksiyonlar ve Semboller

Tam `42` girişli AST sembol anlık görüntüsü `WORLD-OF-METARANG/code-graph/snapshots/repos/contracts-citizen-levels.symbols.json` konumunda arşivlenmiştir:

| Sembol / Sözleşme / Artefakt | Tür | Kaynak Dosya ve Satır |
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

## 4. Sözleşmeler, Yönetişim Matematiği ve 3 Yönlü ABI Eşitlik Doğrulaması

### 4.1 Depolar Arası Sözleşme, Matematik ve ABI Eşitlik Matrisi

| Sözleşme / Eş Yüzey | Arayüz / Şartname | Denetim Doğrulama Durumu (`AUDIT-v2026.12.19-R3`) |
| :--- | :--- | :--- |
| `BatchUserStorage.sol` | `7` fns / `3` events / `5` errors (`Ownable2Step`) | VERIFIED (`100%` parity with `blockchain-abi/BatchUserStorage.abi` & `shared-sdk`) |
| `UserStorage.sol` | `8` fns / `4` events / `5` errors (`Ownable2Step`) | VERIFIED (`100%` parity with `blockchain-abi/UserStorage.abi` & `shared-sdk`) |
| `LevelKeyNFT.sol` | `24` fns (`23u`) / `7` events / `14` errors (Soulbound ERC-721) | VERIFIED (`100%` parity with `blockchain-abi/LevelKeyNFT.abi` & `shared-sdk`) |
| `LevelRewardNFT.sol` | `24` fns (`23u`) / `7` events / `13` errors (ERC-721) | VERIFIED (`100%` parity with `blockchain-abi/LevelRewardNFT.abi` & `shared-sdk`) |
| `LevelAssets1155.sol` | `23` fns / `9` events / `15` errors (Soulbound + Transferable ERC-1155) | PARTIAL (`100%` match in `blockchain-abi/LevelAssets1155.abi`; **OMITTED in `shared-sdk/src/contracts/abis.ts`**) |
| `WhitelistWithLevelsAdvanced.sol` | `13` fns / `4` events / `8` errors (`addUser`, `assignWallet`) | VERIFIED ABI (`100%` match), HIGH logic bug (`SEC-CLV-02`: duplicate wallet overwrite) |
| `HadETasarEngine.sol` v2.4 & 7 other contracts | Governance kernel, `ThirteenLevelAccess`, `ProductionLevelSystem`, `PSDToken` | MISSING (`0` published ABIs in `blockchain-abi`; `CitizenLevelCore`/`CitizenLevelsPele` are 1-fn stubs) |
| `HadETasarEngine.sol` vs `dao-governance` & `token-psd` | Tier-13 capacity `16,896` vs `16,369`; `PSDToken` `2B` vs `200K` | DIVERGENT (`SEC-CLV-01`: 527-unit Tier-13 drift; `SEC-CLV-03`: 10,000x PSD supply cap conflict) |

### 4.2 Kanonik Entegrasyon, Doğrulama ve Güvenlik Bariyeri Örneği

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

## 5. Kesin Kurulum, Senkronizasyon, Derleme ve Yerel Doğrulama Komutları

```bash
# 1. Verify Hardhat config & Arbitrum One deployment scripts syntax
node --check hardhat/hardhat.config.js && node --check scripts/deploy-core.js && node --check scripts/deploy-liquidity-v3.js

# 2. Validate Slither JSON configurations
python3 -m json.tool slither.config.json > /dev/null && python3 -m json.tool test/slither.config.json > /dev/null

# 3. Audit tracked Solidity inventory & CRLF status (SEC-CLV-04)
git ls-files '*.sol' | wc -l
```

---

## 6. Ortam, Ağ (`42161`) ve Güvenlik Yapılandırma Matrisi

| Yapılandırma Anahtarı / Parametre | Kapsam / Ağ Düzlemi | Operasyonel Rol ve Güvenlik Sınırı |
| :--- | :--- | :--- |
| `DEPLOYER_PRIVATE_KEY` | `hardhat/hardhat.config.js:4` (Gas Only) | Deployment gas signer only; `scripts/deploy-core.js` blocks EOA reuse as `SAFE_MULTISIG_ADDRESS` on Arbitrum One (`42161`). |
| `ARBITRUM_ONE_RPC_URL` / `ARBITRUM_SEPOLIA_RPC_URL` | `hardhat/hardhat.config.js:23,28` | Defaults to public `arb1.arbitrum.io/rpc` (`42161`) and `sepolia-rollup.arbitrum.io/rpc` (`421614`). |
| `SAFE_MULTISIG_ADDRESS` | `scripts/deploy-core.js:21` | Verified Gnosis Safe 2-of-3 bytecode contract receiving `DEFAULT_ADMIN_ROLE`, `EXECUTOR_ROLE`, `GUARDIAN_ROLE`, `PAUSER_ROLE`. |
| `LEVEL_PROVIDER_ADDRESS` | `scripts/deploy-core.js:39` | Production `ICitizenshipLevelProvider` contract address (bytecode-verified on mainnet; auto-deploys mock on testnet). |
| `DEFAULT_VOTING_PERIOD` / `DEFAULT_TIMELOCK_DELAY` | `scripts/deploy-core.js:61-62` (`3d` / `24h`) | Bounded on-chain by `MIN_VOTING_PERIOD = 1h .. 60d` and `MIN_TIMELOCK_DELAY = 1h .. 30d`. |
| `PSD_INITIAL_MINT` | `scripts/deploy-core.js:60` (`0`) | Initial mint passed to `tokens/PSDToken.sol` (`2B` cap conflicts `10,000x` with `token-psd/PSD.sol` -> `SEC-CLV-03`). |

---

## 7. Sıfır-Aşım 4 Kapılı `ci-actions@v2` Yönetişimi ve Aktif Denetim Bulguları

### 7.1 Dört Zorunlu Sıfır-Aşım CI/CD Sert Kapısı

| Sert Kapı | Yeniden Kullanılabilir İş Akışı (`ci-actions@v2`) | Deterministik Uygulama Kapsamı |
| :--- | :--- | :--- |
| Kapı 1: `governance` | `reusable-pr-governance.yml@v2` | Conventional Commit PR başlığını, `Signed-off-by` DCO imzasını, `Citizen-ID` (`HM-\d{4,10}`), `Task-UID` ve `Closes WORLD-OF-METARANG/<repo>#<num>` bağlantısını doğrular. |
| Kapı 2: `auto-ci` + `domain-pr-gates` | `reusable-auto-ci.yml@v2` ve `reusable-domain-pr-gates.yml@v2` | Yığın tespiti, Foundry/Hardhat/Node/JSON/TOML doğrulaması, ABI şema kontrolleri ve katı LF satır sonu denetimi yürütür. |
| Kapı 3: `security-gate` | `reusable-security-gate.yml@v2` | Sıfır-Aşım politikası altında Gitleaks sır taraması, Semgrep SAST, Trivy bağımlılık/CVE taraması, 40 karakterlik Action SHA sabitlemesi ve AI Red-Team denetimi çalıştırır. |
| Kapı 4: `ai-spec-gate` | `reusable-ai-spec-gate.yml@v2` | PR farkını bağlı `task-hub` zorunlu şartnamesine ve iki dilli `docs/tasks/<TASK-UID>/README.md` teslim belgesine karşı satır satır denetler. |

### 7.2 Aktif Akıllı Sözleşme, `sharp-edges`, `insecure-defaults` ve CI İzleme Listesi (`AUDIT-v2026.12.19-R3`)

| Bulgu Kimliği | Önem | Dosya:Satır Çapası ve Commit Atfı | Doğrulanmış Adli Kanıt ve Etki |
| :--- | :---: | :--- | :--- |
| `SEC-CLV-01` | **HIGH** | `HadETasarEngine.sol:316,585-635,648-686,745-776,1013-1030,1049-1076` (`2641ef3 | 2026-12-06 | Parsa.Rad | fix: HadETasarEngine.sol (#41)`) | **Proposer-controlled quorum/multiplier bypass, self-voting, 60x lease-recharge amplification & Tier-13 drift** — `createProposal()` accepts untrusted `baseQuorumScaled` (as low as `1` = `0.000001` units when `quorumCalculator == address(0)`) and `multiplierBps` (up to `50_000` = `5.0x`) with zero proposal stake, and `castVote()` permits proposers to vote on their own proposals and allows Level-0 guests (`1 * SCALE` every 24h) unlimited Sybil voting. In `marketLeaseCapacity()`, deducting leased capacity from `lessor` immediately triggers a 24h native recharge (`RECHARGE_CYCLE_SECONDS = 86_400`) while the lessee holds the lease up to `MAX_LEASE_DURATION = 60 days` (up to `60x` voting-power inflation per lessor). `_recordVote()` omits cross-tier burn/decay and ignores `calculateQuadraticWeight()`, and `_tierMaxCapacity[13]` (`16,896`) diverges from `dao-governance` (`16,369`). |
| `SEC-CLV-02` | **HIGH** | `ProductionLevelSystem.sol:56-97; WhitelistWithLevelsAdvanced.sol:66-78; LevelAssets1155.sol:139-166` (`2966a9b | 2026-11-18 | Parsa.Rad | citizen level contract Add files via upload (#6)`) | **Permanent ETH lock, ERC-721 CEI reentrancy & stranded XP in `ProductionLevelSystem`; wallet overwrite in `WhitelistWithLevelsAdvanced`** — `ProductionLevelSystem.buyNextLevelKeyAndAdvance()` collects ETH (`payable`) with zero `withdraw()` function (locking all funds permanently), performs external `rewardNFT.mintLevelReward(msg.sender, nextLevel)` (`_safeMint` callback) before mutating `p.level`/`p.step` without `nonReentrant` (CEI reentrancy), and lacks any `addXP()` function (stranding all users at `WELCOME_XP = 50`). `WhitelistWithLevelsAdvanced.assignWallet()` never checks `usersByWallet[wallet].wallet != address(0)`, allowing a second user ID to overwrite an existing wallet mapping. `LevelAssets1155.mintAsset()` allows `amount == 0` mints and ignores `config.claimAmount`, while `configureAsset()` can retroactively flip `Transferable` assets to `Soulbound`. |
| `SEC-CLV-03` | **HIGH** | `tokens/PSDToken.sol:18 vs token-psd/PSD.sol:15; blockchain-abi/dist/index.json; shared-sdk/src/contracts/abis.ts` (`f36f2ae | 2026-11-28 | Parsa.Rad | Create PSDToken.sol (#16); 2966a9b | 2026-11-18 | Parsa.Rad`) | **10,000x `PSDToken` supply cap conflict vs `token-psd` & missing ABIs for `HadETasarEngine` + 7 contracts** — `tokens/PSDToken.sol:18` sets `MAX_SUPPLY = 2_000_000_000 * 1e18` (2B PSD), conflicting `10,000x` with canonical `token-psd/PSD.sol:15` (`200_000 * 1e18`). Meanwhile, only `6/14` production contracts have matching ABIs in `blockchain-abi` (`BatchUserStorage`, `UserStorage`, `LevelKeyNFT`, `LevelRewardNFT`, `LevelAssets1155`, `WhitelistWithLevelsAdvanced`), `shared-sdk` omits `LevelAssets1155`, `CitizenLevelCore`/`CitizenLevelsPele` remain 1-function stubs, and `HadETasarEngine` v2.4 has zero published ABI. |
| `SEC-CLV-04` | **MEDIUM** | `HadETasarEngine.sol:1065; hardhat/hardhat.config.js; Root (missing package.json); .github/workflows/metarang-core.yml:34` (`2641ef3 | 2026-12-06 | Parsa.Rad; c6369be | 2026-11-28 | Parsa.Rad; 7be5e85 | 2026-12-17 | hosseinqadiri`) | **Inline static-analysis suppression comment, unrunnable Hardhat suite, 12 CRLF contracts & CI queue drift** — `HadETasarEngine.sol:1065` contains a banned inline Slither divide-before-multiply suppression comment violating `ci-actions@v2` Zero-Override rules; missing root `package.json`/`package-lock.json` and misplaced `hardhat/hardhat.config.js` prevent CI execution of all 5 test suites (`775` LOC); all `12` root `.sol` files retain `CRLF` endings and `SPDX-License-Identifier: MIT` vs root `AGPL-3.0`; and `.github/workflows/metarang-core.yml:34` declares `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`. |

---

## 8. `task-hub` Issue-First İş Akışı, XP Atfı ve 5 Yönetişim Kasası

40 depolu **MetaRang Evreni (WORLD-OF-METARANG)** ekosistemindeki her akıllı sözleşme, yönetişim işçisi, ABI veya dokümantasyon değişikliği `WORLD-OF-METARANG/task-hub` tarafından yönetilen tek giriş noktalı katı bir yaşam döngüsünü izler. `main` dalına doğrudan push yasaktır. Katılımcılar herhangi bir dalı push etmeden önce yerel Sub-Issues API aracılığıyla alt Issue bağlantısını kurar, her commit'i DCO (`git commit -s`) ile imzalar, çıktıları `docs/tasks/<TASK-UID>/README.md` dosyasında belgeler ve 4 bölümlü XP Ledger şablonuyla PR açar. Birleştirme sonrasında `task-hub`, `GOV-PROTO-2026-001` uyarınca doğrulanmış mühendislik XP'sini hesaplar ve Bale çalışma grubuna imzalı makbuz yayınlar.

**Senkronize 5 Yönetişim Kasası Arşivi (`AUDIT-v2026.12.19-R3` · `40/40 COMPLETE` Kapsam):**
- **Vault 1 (`audit-engine`):** `catalog/blockchain-cryptography/contracts-citizen-levels/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`v2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/contracts-citizen-levels.symbols.json` (`42` entries)
- **Vault 3 (`repo-topology`):** `topology/agents-guides/contracts-citizen-levels.GEMINI.md` (mirrored to root `GEMINI.md`)
- **Vault 4 (`executive-specs`):** `architecture/dossiers/blockchain-cryptography/contracts-citizen-levels-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/contracts-citizen-levels.md` (`Schema.org/SoftwareSourceCode`)

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## Canlı Yönetişim, Çapraz Depo Topolojisi ve Master Sheet Grafiği

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Resmî Rol ve Mimari Katman:** `contracts-citizen-levels` · `blockchain` / `blockchain-cryptography` (`ci_profile: solidity-foundry`) — Arbitrum Solidity citizen level progression, Had-e-Tasar & reward NFT contracts | قراردادهای هوشمند سطوح شهروندی، حد تأثیر و پاداش NFT متارنگ
- **GOV-STAGE-11 Teslimat Hattı:** Standart yönetişim kapılı `PR -> main` (`dokploy_stage_enabled: false`)
- **Yönetişim Kontrol Düzlemi Depoları:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Yaşayan Anayasa `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Üst Akış Sağlayıcılar:** [`blockchain-abi`](https://github.com/WORLD-OF-METARANG/blockchain-abi) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`core-microservices`](https://github.com/WORLD-OF-METARANG/core-microservices) · [`token-psc`](https://github.com/WORLD-OF-METARANG/token-psc)
- **Alt Akış Tüketiciler (`LOCKSTEP` Eşleri):** Yok (bağımsız düğüm)
- **Kataloglanmış Çekirdek Algoritmalar (`GOV-ALGO-10`):** [`ALG-DAO-03`](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels/blob/main/ProductionLevelSystem.sol#L69-L79) (advanceStep) · [Merkezî Kayıt Defteri](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Canlı 10 Sekmeli Master Google Sheet (Herkese Açık Yorumcu Bağlantıları):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
