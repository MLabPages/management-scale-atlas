# 2026-12-16: YMS-24・RCBS 使用研究・関係2件（v0.156.0）

## 変更

- `meta.version` を `0.156.0`、`meta.updated` を 2026-12-16、`meta.scope` を `177概念・231尺度`。
- 新概念 `yoga-consumer-motivation` と尺度 `eroglu-yms-24`（YMS-24）、選択ガイド1件。
- `ridgway-rcbs-6` に使用研究1件（Rocha ら 2023）。
- 関係2件（association／concept）：servant-leadership→OCB、customer-satisfaction→positive-word-of-mouth。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`liden-sl-28` と `acsi-customer-satisfaction` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。HOLD なし。

## 件数

| 項目 | 前（v0.155.0） | 後（v0.156.0） |
|------|----------------|----------------|
| 概念 | 176 | 177 |
| 尺度 | 230 | 231 |
| 使用研究 | 279 | 280 |
| 選択ガイド | 112 | 113 |
| 関係 | 49 | 51 |

## 根拠確認

| 対象 | DOI | Crossref | 本文 |
|------|-----|----------|------|
| YMS-24 | 10.1371/journal.pone.0359209 | 著者4名・PLOS One 21(10) e0359209・issued 2026-10-09・CC BY 4.0 | PLOS HTML。次元別項目数は Discussion の最終版。EFA α は Table 記述。CFA 適合度の散文数値は未登録 |
| RCBS 使用 | 10.3389/fpsyt.2023.1157710 | Frontiers in Psychiatry 14:1157710・issued 2023-07-07・CC BY 4.0 | Frontiers HTML。α=.82、標本・件法・スキーマ結果 |
| SL→OCB | 10.1111/joop.12265 | JOOP 93(1) 1–44・print 2020-03・online 2019-03-29 | 著者受理原稿（Liverpool repository）Table 1 |
| CS→WOM | 10.1007/s11002-023-09671-w | Marketing Letters 34(2) 171–187・issued 2023-03-03・CC BY 4.0 | Springer HTML。r=.68 等。WOM 単独 k・N は空欄 |

## カバレッジ（verify-question-match.mjs）

| | v0.155.0 | v0.156.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 79 | 79 |
| 何か候補が出る概念 | 173 | 174 |
| 出ない概念 | 3 | 3 |
| 総概念 | 176 | 177 |

## 検証

- `node verify-data.mjs` 成功
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功
- `git diff --check` 問題なし
