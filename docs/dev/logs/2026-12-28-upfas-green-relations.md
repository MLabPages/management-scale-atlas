# 2026-12-28: UPFAS-37・GREEN 使用研究・関係2件（v0.164.0）

## 変更

- `meta.version` を `0.164.0`、`meta.updated` を 2026-12-28、`meta.scope` を `184概念・238尺度`。
- 概念 `ultra-processed-food-acceptance`（超加工食品の受容）と尺度 `calvo-porral-upfas-37`（UPFAS-37）、選択ガイド1件を追加。
- `haws-green-6` に使用研究1件（Zamzow & Basso 2022）。
- 関係2件（association／concept）：servant-leadership→job-satisfaction、brand-trust→purchase-intention。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`liden-sl-28` と `brand-trust-chaudhuri-holbrook-4` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。

## 件数

| 項目 | 前（v0.163.0） | 後（v0.164.0） |
|------|----------------|----------------|
| 概念 | 183 | 184 |
| 尺度 | 237 | 238 |
| 使用研究 | 287 | 288 |
| 選択ガイド | 119 | 120 |
| 関係 | 65 | 67 |

## 根拠確認

| 対象 | DOI | Crossref | 本文 |
|------|-----|----------|------|
| UPFAS-37 開発 | 10.3390/foods13101481 | Calvo-Porral ら・Foods 13(10):1481・issued 2024-05-10・CC BY 4.0 | 37項目・9次元・7件法・次元別α=.763〜.930・N=478 |
| GREEN 使用 | 10.3389/fsufs.2022.997590 | Zamzow & Basso・Frontiers in Sustainable Food Systems 6:997590・issued 2022-09-28・CC BY 4.0 | 6項目・7件法・α=.91・N=267 |
| SL→職務満足 | 10.3389/fpsyg.2022.872568 | Fuller ら・Frontiers in Psychology 13:872568・issued 2022-04-12・CC BY 4.0 | Table 3：k=38、N=11,655、r̄=.47、ρ=.52 |
| 消費者信頼→購買意向 | 10.1093/jcr/ucad065 | Khamitov ら・JCR 51(1) 7–18・issued 2024-05-15 | Table 5：k=249、b=.377 |

## カバレッジ（verify-question-match.mjs）

| | v0.163.0 | v0.164.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 86 | 86 |
| 何か候補が出る概念 | 180 | 181 |
| 出ない概念 | 3 | 3 |
| 総概念 | 183 | 184 |

## HOLD

- Fazli（2025）。Digital Economy and Sustainable Development。DOI `10.1007/s44265-025-00067-4`。消費者視点の Corporate Digital Responsibility（CDR）尺度。Crossref で書誌・CC BY 4.0 は確認できたが、Springer 全文（表）が取得できず次元別の項目数が閉じないため見送り。
- Shen & Shen（2025）。Frontiers in Psychology。DOI `10.3389/fpsyg.2025.1681910`。Van Dyne & LePine（1998）尺度の使用項目数が本文未記載のため、Voice 使用研究としては見送り（v0.160.0 から継続）。

## 検証

- `node verify-data.mjs` 成功（184概念・238尺度・288使用研究・120選択ガイド・67関係・項目14/160）
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功（向き付き86→86／何か180→181／なし3／総概念184）
- `git diff --check` 問題なし
