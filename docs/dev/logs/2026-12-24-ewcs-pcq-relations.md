# 2026-12-24: EWCS-20・PCQ-24 使用研究・関係2件（v0.162.0）

## 変更

- `meta.version` を `0.162.0`、`meta.updated` を 2026-12-24、`meta.scope` を `182概念・236尺度`。
- 概念 `workplace-cyberloafing`（職場におけるサイバーローフィング）と尺度 `nurtjahjanti-ewcs-20`（EWCS-20）、選択ガイド1件を追加。
- `luthans-pcq-24` に使用研究1件（Zhu 2026）。
- 関係2件（association／concept）：workplace-ostracism→job-satisfaction、customer-satisfaction→brand-loyalty。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`ferris-wos-10` と `acsi-customer-satisfaction` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。

## 件数

| 項目 | 前（v0.161.0） | 後（v0.162.0） |
|------|----------------|----------------|
| 概念 | 181 | 182 |
| 尺度 | 235 | 236 |
| 使用研究 | 285 | 286 |
| 選択ガイド | 117 | 118 |
| 関係 | 61 | 63 |

## 根拠確認

| 対象 | DOI | Crossref | 本文 |
|------|-----|----------|------|
| EWCS-20 開発 | 10.1016/j.heliyon.2024.e39376 | Nurtjahjanti ら・Heliyon 10(20) e39376・issued 2024-10・CC BY 4.0 | 20項目・4次元・5件法・全体α=.935・N=726 |
| PCQ-24 使用 | 10.3389/fpsyg.2026.1956847 | Zhu・Frontiers in Psychology 17:1956847・issued 2026-10-07・CC BY 4.0 | 24項目・5件法・次元別α .823／.866／.779／.803・N=200 |
| WO→JS | 10.3389/fpsyg.2021.641302 | Li ら・Frontiers in Psychology 12:641302・issued 2021-08-02・CC BY 4.0 | Table 2 k=12、N=2,363、r̄=−0.333、ρ=−0.377 |
| CS→BL | 10.1371/journal.pone.0283963 | Wang & Li・PLOS ONE 18(4) e0283963・issued 2023-04-11・CC BY 4.0 | Table 2 M=140、r=0.636 |

## カバレッジ（verify-question-match.mjs）

| | v0.161.0 | v0.162.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 85 | 86 |
| 何か候補が出る概念 | 178 | 179 |
| 出ない概念 | 3 | 3 |
| 総概念 | 181 | 182 |

## HOLD

- Shen & Shen（2025）。Frontiers in Psychology。DOI `10.3389/fpsyg.2025.1681910`。Van Dyne & LePine（1998）尺度の使用項目数が本文未記載のため、Voice 使用研究としては見送り（v0.160.0 から継続）。

## 検証

- `node verify-data.mjs` 成功（182概念・236尺度・286使用研究・118選択ガイド・63関係・項目14/160）
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功（向き付き85→86／何か178→179／なし3／総概念182）
- `git diff --check` 問題なし
