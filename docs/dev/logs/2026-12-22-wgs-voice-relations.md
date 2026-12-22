# 2026-12-22: WGS-10・Voice 使用研究・関係2件（v0.160.0）

## 変更

- `meta.version` を `0.160.0`、`meta.updated` を 2026-12-22、`meta.scope` を `180概念・234尺度`。
- 概念 `work-gratitude`（職場における感謝）と尺度 `wgs-10`（WGS-10）、選択ガイド1件を追加。
- `van-dyne-lepine-voice-6` に使用研究1件（Bai & He 2025）。
- 関係2件（association／concept）：authentic-leadership→work-engagement、consumer-involvement→purchase-intention。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`walumbwa-alq-16` と `personal-involvement-inventory-20` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。

## 件数

| 項目 | 前（v0.159.0） | 後（v0.160.0） |
|------|----------------|----------------|
| 概念 | 179 | 180 |
| 尺度 | 233 | 234 |
| 使用研究 | 283 | 284 |
| 選択ガイド | 115 | 116 |
| 関係 | 57 | 59 |

## 根拠確認

| 対象 | DOI | Crossref | 本文 |
|------|-----|----------|------|
| WGS-10 開発 | 10.3389/fpsyg.2021.795328 | Youssef-Morgan ら・Frontiers in Psychology 12:795328・issued 2022-01-05・CC BY 4.0 | 10項目・3次元・7件法・Table 6 N=625・全体α=.82 |
| Voice 使用 | 10.3389/fpsyg.2025.1560554 | Bai & He・Frontiers in Psychology 16:1560554・issued 2025-05-23・CC BY 4.0 | 6項目・5件法・α=.925・N=624 |
| AL→WE | 10.3390/ijerph18168592 | Decuypere & Schaufeli・IJERPH 18(16) 8592・issued 2021-08-14・CC BY 4.0 | Table 2 k=21、N=7,656、r=.39、r_c=.43、ρ=.43 |
| CI→PI | 10.1007/s10796-019-09924-y | Ismagilova ら・ISF 22(5) 1203–1226・issued 2019-05-09・CC BY 4.0 | Table 3 k=4、Avg(r)=.494 |

## カバレッジ（verify-question-match.mjs）

| | v0.159.0 | v0.160.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 83 | 84 |
| 何か候補が出る概念 | 176 | 177 |
| 出ない概念 | 3 | 3 |
| 総概念 | 179 | 180 |

## HOLD

- Shen & Shen（2025）。Frontiers in Psychology。DOI `10.3389/fpsyg.2025.1681910`。Van Dyne & LePine（1998）尺度の使用項目数が本文未記載のため、Voice 使用研究としては見送り。

## 検証

- `node verify-data.mjs` 成功（180概念・234尺度・284使用研究・116選択ガイド・59関係・項目14/160）
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功（向き付き83→84／何か176→177／なし3／総概念180）
- `git diff --check` 問題なし
