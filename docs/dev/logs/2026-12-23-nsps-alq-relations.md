# 2026-12-23: NSPS-44・ALQ-16 使用研究・関係2件（v0.161.0）

## 変更

- `meta.version` を `0.161.0`、`meta.updated` を 2026-12-23、`meta.scope` を `181概念・235尺度`。
- 概念 `nursing-staff-presenteeism`（看護職員のプレゼンティーズム）と尺度 `nsps-44`（NSPS-44）、選択ガイド1件を追加。
- `walumbwa-alq-16` に使用研究1件（Liu ら 2025）。
- 関係2件（association／concept）：humble-leadership→employee-voice、perceived-ease-of-use→purchase-intention。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`owens-expressed-humility-9` と `davis-perceived-ease-of-use-scale` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。

## 件数

| 項目 | 前（v0.160.0） | 後（v0.161.0） |
|------|----------------|----------------|
| 概念 | 180 | 181 |
| 尺度 | 234 | 235 |
| 使用研究 | 284 | 285 |
| 選択ガイド | 116 | 117 |
| 関係 | 59 | 61 |

## 根拠確認

| 対象 | DOI | Crossref | 本文 |
|------|-----|----------|------|
| NSPS-44 開発 | 10.1371/journal.pone.0301787 | Hung ら・PLOS ONE 19(4) e0301787・issued 2024-04-16・CC BY 4.0 | 44項目・3次元・5件法・全体α=.953・N=500 |
| ALQ-16 使用 | 10.3389/fpsyg.2025.1581513 | Liu ら・Frontiers in Psychology 16:1581513・issued 2025-09-04・CC BY 4.0 | 16項目・5件法・全体α=.849・N=378 |
| HL→Voice | 10.3389/fpsyg.2022.980322 | Luo ら・Frontiers in Psychology 13:980322・issued 2022-12-21・CC BY 4.0 | Table 4 k=13、N=4,050、r=.31、ρ=.34 |
| PEOU→PI | 10.1007/s10796-019-09924-y | Ismagilova ら・ISF 22(5) 1203–1226・issued 2019-05-09・CC BY 4.0 | Table 3 k=6、Avg(r)=.341 |

## カバレッジ（verify-question-match.mjs）

| | v0.160.0 | v0.161.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 84 | 85 |
| 何か候補が出る概念 | 177 | 178 |
| 出ない概念 | 3 | 3 |
| 総概念 | 180 | 181 |

## HOLD

- Shen & Shen（2025）。Frontiers in Psychology。DOI `10.3389/fpsyg.2025.1681910`。Van Dyne & LePine（1998）尺度の使用項目数が本文未記載のため、Voice 使用研究としては見送り（v0.160.0 から継続）。

## 検証

- `node verify-data.mjs` 成功（181概念・235尺度・285使用研究・117選択ガイド・61関係・項目14/160）
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功（向き付き84→85／何か177→178／なし3／総概念181）
- `git diff --check` 問題なし
