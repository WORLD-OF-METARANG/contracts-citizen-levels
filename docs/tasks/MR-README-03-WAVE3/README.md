# MR-README-03-WAVE3 — Full-Depth 8-Section, 7-Language Documentation & Web3 Forensic Sync (`WORLD-OF-METARANG/contracts-citizen-levels`)

## English Architecture & Handoff Summary

- **Task-UID:** `MR-README-03-WAVE3`
- **Citizen-ID:** `HM-2000001` (`@hosseinqadiri`)
- **Parent Hub Issue:** `WORLD-OF-METARANG/task-hub#106`
- **Linked Sub-Issue:** `WORLD-OF-METARANG/contracts-citizen-levels#48`
- **Audit Baseline:** `AUDIT-v2026.12.19-R3` · **Stage:** `stage8b-web3` (`40/40 COMPLETE`) · **Baseline SHA:** `7be5e8525612dd4a166a6a148ada5d25a2b5ebb1`

### Verified Deliverables (Zero Production Contract / Worker / CI Mutations)
1. **Canonical 7-Language `README.md` Bundle:** Authored complete un-summarized 8-section documentation in `README.md` (`en-US`) and `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` (`dir="rtl"` for `fa-IR` & `ar-SA`, `dir="ltr"` for others) with `Schema.org/SoftwareSourceCode` microdata, 3 live `audit-engine` SVG badges, Mermaid architecture/sequence diagrams, AST symbol tables, and 3-way Arbitrum One (`42161`) ABI/governance reconciliation matrices.
2. **Canonical `GEMINI.md` Agent Guide:** Synchronized verbatim with `WORLD-OF-METARANG/repo-topology/topology/agents-guides/contracts-citizen-levels.GEMINI.md`.
3. **Commit-Attributed 4-Layer Web3 Forensics (`sharp-edges` + `insecure-defaults` + `differential-review`):**
- `SEC-CLV-01` (**HIGH**): Proposer-controlled quorum/multiplier bypass, self-voting, 60x lease-recharge amplification & Tier-13 drift (`HadETasarEngine.sol:316,585-635,648-686,745-776,1013-1030,1049-1076`)
- `SEC-CLV-02` (**HIGH**): Permanent ETH lock, ERC-721 CEI reentrancy & stranded XP in `ProductionLevelSystem`; wallet overwrite in `WhitelistWithLevelsAdvanced` (`ProductionLevelSystem.sol:56-97; WhitelistWithLevelsAdvanced.sol:66-78; LevelAssets1155.sol:139-166`)
- `SEC-CLV-03` (**HIGH**): 10,000x `PSDToken` supply cap conflict vs `token-psd` & missing ABIs for `HadETasarEngine` + 7 contracts (`tokens/PSDToken.sol:18 vs token-psd/PSD.sol:15; blockchain-abi/dist/index.json; shared-sdk/src/contracts/abis.ts`)
- `SEC-CLV-04` (**MEDIUM**): Inline static-analysis suppression comment, unrunnable Hardhat suite, 12 CRLF contracts & CI queue drift (`HadETasarEngine.sol:1065; hardhat/hardhat.config.js; Root (missing package.json); .github/workflows/metarang-core.yml:34`)
4. **Synchronized 5-Vault Archive (`40/40 COMPLETE`):** Cross-linked to `audit-engine#10`, `code-graph#8`, `repo-topology#7`, `executive-specs#4` & `#6`, and `metarang-media#109`.

### Local Verification Commands
```bash
node --check hardhat/hardhat.config.js && node --check scripts/deploy-core.js && node --check scripts/deploy-liquidity-v3.js
python3 -m json.tool slither.config.json > /dev/null && python3 -m json.tool test/slither.config.json > /dev/null
```

---

<div dir="rtl" lang="fa-IR">

## خلاصه معماری و تحویل تسک (فارسی)

- **شناسه تسک (`Task-UID`):** `MR-README-03-WAVE3`
- **شناسه شهروندی (`Citizen-ID`):** `HM-2000001` (`@hosseinqadiri`)
- **ایشوی والد:** `WORLD-OF-METARANG/task-hub#106`
- **زیر‌ایشوی مخزن:** `WORLD-OF-METARANG/contracts-citizen-levels#48`
- **کامیت پایه:** `7be5e8525612dd4a166a6a148ada5d25a2b5ebb1` (`AUDIT-v2026.12.19-R3` · مرحله نهایی `stage8b-web3` — تکمیل `40/40`)

### اقلام تحویلی راستی‌آزمایی‌شده (بدون تغییر در کد قراردادهای تولیدی)
1. بازنویسی کامل و بدون خلاصه‌سازی ۸ بخش استاندارد در `README.md` و ۶ فایل `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` با هدر `Schema.org/SoftwareSourceCode`، جهت `dir="rtl"` برای فارسی و عربی و ۳ نشان زنده SVG.
2. همگام‌سازی کامل `GEMINI.md` با خزانه `repo-topology` و ثبت دقیق یافته‌های ممیزی قراردادهای هوشمند، ریاضیات حاکمیتی و تطبیق سه‌جانبه ABI شبکه Arbitrum One (`42161`).
3. حفظ کامل کدهای تولیدی بدون تغییر و تایید `0 CRLF` روی تمامی فایل‌های مستندات جدید.

</div>
