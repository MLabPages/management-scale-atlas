# 2026-12-25: CWVS-33・IWB-6 使用研究・関係2件（v0.163.0）

## 変更

- `meta.version` を `0.163.0`、`meta.updated` を 2026-12-25、`meta.scope` を `183概念・237尺度`。
- 概念 `work-values`（仕事価値観）と尺度 `schneider-cwvs-33`（CWVS-33）、選択ガイド1件を追加。
- `scott-bruce-iwb-6` に使用研究1件（Liu & Tong 2022）。
- 関係2件（association／concept）：thriving-at-work→burnout、brand-love→brand-loyalty。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`porath-thriving-10` と `brand-love-carroll-ahuvia-10` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。

## 件数

| 項目 | 前（v0.162.0） | 後（v0.163.0） |
|------|----------------|----------------|
| 概念 | 182 | 183 |
| 尺度 | 236 | 237 |
| 使用研究 | 286 | 287 |
| 選択ガイド | 118 | 119 |
| 関係 | 63 | 65 |

## 根拠確認

| 対象 | DOI | Crossref | 本文 |
|------|-----|----------|------|
| CWVS-33 開発 | 10.3389/fpsyg.2024.1296282 | Schneider ら・Frontiers in Psychology 15:1296282・issued 2024-04-05・CC BY 4.0 | 33項目・11次元・7件法・次元別α=.61〜.92・N=1,048 |
| IWB-6 使用 | 10.3389/fpsyg.2022.814154 | Liu & Tong・Frontiers in Psychology 13:814154・issued 2022-06-20・CC BY 4.0 | 6項目・自己評定7件法・α=0.95・N=244 |
| Thriving→Burnout | 10.1002/job.2375 | Kleine ら・JOB 40(9–10) 973–999・issued 2019-06-07 | 全体 K=73、N=21,739、r_c=−.53 |
| Brand love→Loyalty | 10.1093/jcr/ucz006 | Khamitov ら・JCR 46(3) 435–459・issued 2019-02-25 | 255文献・290研究・588弾力性、全体弾力性 .439 |

## カバレッジ（verify-question-match.mjs）

| | v0.162.0 | v0.163.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 86 | 86 |
| 何か候補が出る概念 | 179 | 180 |
| 出ない概念 | 3 | 3 |
| 総概念 | 182 | 183 |

## HOLD

- Shen & Shen（2025）。Frontiers in Psychology。DOI `10.3389/fpsyg.2025.1681910`。Van Dyne & LePine（1998）尺度の使用項目数が本文未記載のため、Voice 使用研究としては見送り（v0.160.0 から継続）。

## 検証

- `node verify-data.mjs` 成功（183概念・237尺度・287使用研究・119選択ガイド・65関係・項目14/160）
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功（向き付き86→86／何か179→180／なし3／総概念183）
- `git diff --check` 問題なし
