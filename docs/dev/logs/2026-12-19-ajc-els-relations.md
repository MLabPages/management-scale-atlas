# 2026-12-19: AJC-41 概念独立・ELS-10 使用研究・関係2件（v0.159.0）

## 変更

- `meta.version` を `0.159.0`、`meta.updated` を 2026-12-19、`meta.scope` を `180概念・233尺度`。
- 新概念 `ambidextrous-job-crafting` と選択ガイド1件。既存尺度 `dai-ajc-41`（AJC-41）を `job-crafting` から移管（尺度件数は+0）。
- `brown-els-10` に使用研究1件（Liu ら 2025）。
- 関係2件（association／concept）：psychological-safety→employee-voice、perceived-usefulness→purchase-intention。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`edmondson-team-psychological-safety-scale` と `davis-perceived-usefulness-scale` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。

## 件数

| 項目 | 前（v0.158.0） | 後（v0.159.0） |
|------|----------------|----------------|
| 概念 | 179 | 180 |
| 尺度 | 233 | 233（AJC-41 は既存の移管） |
| 使用研究 | 282 | 283 |
| 選択ガイド | 115 | 116 |
| 関係 | 55 | 57 |

## 根拠確認

| 対象 | DOI | Crossref | 本文 |
|------|-----|----------|------|
| AJC-41（移管） | 10.3389/fpsyg.2026.1767375 | Dai ら・Frontiers in Psychology 17:1767375・issued 2026-05-01・CC BY 4.0 | Study 1/2 の EFA・CFA・α。尺度許諾の単独明記なし→usagePermission unknown |
| ELS-10 使用 | 10.3389/fpubh.2024.1535065 | Liu ら・Frontiers in Public Health 12:1535065・issued 2025-01-08・CC BY 4.0 | 10項目・never〜always・α=.87・N=968 |
| PS→voice | 10.1111/peps.12183 | Personnel Psychology 70(1) 113–165 | Table 1 個人水準 k=8、N=4,758、r̄=.27、ρ̂=.31 |
| PU→PI | 10.1016/j.tele.2022.101839 | Telematics and Informatics 71, 101839 | Table 5 rc=.540（k=31）；Table 6 β=.219 |

## カバレッジ（verify-question-match.mjs）

| | v0.158.0 | v0.159.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 82 | 83 |
| 何か候補が出る概念 | 176 | 177 |
| 出ない概念 | 3 | 3 |
| 総概念 | 179 | 180 |

## HOLD

- SFA-18（Li ら 2025、PLOS One、DOI 10.1371/journal.pone.0324989）。回答形式未記載のため見送り。
- Shava（2024）CETSCALE 使用候補（DOI 10.3390/soc14070109）。5項目短縮のためフル CETSCALE 使用研究にしない（継続）。

## 検証

- `node verify-data.mjs` 成功
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功（向き付き82→83／何か176→177／なし3）
- `git diff --check` 問題なし
