# 2026-12-18: WLIS-J・SL-7 使用研究・関係2件（v0.158.0）

## 変更

- `meta.version` を `0.158.0`、`meta.updated` を 2026-12-18、`meta.scope` を `179概念・233尺度`。
- 新概念 `work-life-integration` と尺度 `uchiyama-wlis-j-17`（WLIS-J）、選択ガイド1件。
- `liden-sl-7` に使用研究1件（Zhang, Yin, & Su 2024）。
- 関係2件（association／concept）：brand-experience→brand-loyalty、psychological-empowerment→job-satisfaction。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`brand-experience-scale` と `spreitzer-psychological-empowerment-scale` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。

## 件数

| 項目 | 前（v0.157.0） | 後（v0.158.0） |
|------|----------------|----------------|
| 概念 | 178 | 179 |
| 尺度 | 232 | 233 |
| 使用研究 | 281 | 282 |
| 選択ガイド | 114 | 115 |
| 関係 | 53 | 55 |

## 根拠確認

| 対象 | DOI | Crossref | 本文 |
|------|-----|----------|------|
| WLIS-J | 10.1371/journal.pone.0356695 | 著者7名・PLOS One 21(9) e0356695・issued 2026-09-11・CC BY 4.0 | 一次文献。EFA/CFA/再検査・S1/S2 CC BY 明記 |
| SL-7 使用 | 10.1186/s40359-024-01669-x | Zhang・Yin・Su・BMC Psychology 12 article 178・issued 2024-03-28・CC BY 4.0 | 7項目・5件法・中国語・α=.836・N=416 |
| BX→BL | 10.1057/s41262-018-0104-6 | Journal of Brand Management 25(6) 519–535・issued 2018-02-19 | メタ分析 k=37、MNα=.543 |
| PE→JS | 10.1186/s12913-026-14080-6 | Li ら・BMC Health Services Research 26・issued 2026-03-18 | 看護師メタ分析 r=.33（10コホート） |

## カバレッジ（verify-question-match.mjs）

| | v0.157.0 | v0.158.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 82 | 82 |
| 何か候補が出る概念 | 175 | 176 |
| 出ない概念 | 3 | 3 |
| 総概念 | 178 | 179 |

## HOLD

- Shava（2024）CETSCALE 使用候補（DOI 10.3390/soc14070109）。5項目短縮のためフル CETSCALE 使用研究にしない（継続）。
- Uchiyama ら（2026）日本語版ワーク・ライフ・インテグレーション尺度の HOLD は本版で解消。

## 検証

- `node verify-data.mjs` 成功
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功
- `git diff --check` 問題なし
