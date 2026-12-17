# 2026-12-17: LMWB-10・CCB-16 使用研究・関係2件（v0.157.0）

## 変更

- `meta.version` を `0.157.0`、`meta.updated` を 2026-12-17、`meta.scope` を `178概念・232尺度`。
- 新概念 `leaders-manipulative-workplace-behavior` と尺度 `luo-wang-lmwb-10`（LMWB-10）、選択ガイド1件。
- `yi-gong-ccb-16` に使用研究1件（Yin ら 2025）。
- 関係2件（association／concept）：psychological-contract-breach→job-satisfaction、perceived-ease-of-use→perceived-usefulness。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`robinson-morrison-breach-5` と `davis-perceived-ease-of-use-scale` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。

## 件数

| 項目 | 前（v0.156.0） | 後（v0.157.0） |
|------|----------------|----------------|
| 概念 | 177 | 178 |
| 尺度 | 231 | 232 |
| 使用研究 | 280 | 281 |
| 選択ガイド | 113 | 114 |
| 関係 | 51 | 53 |

## 根拠確認

| 対象 | DOI | Crossref | 本文 |
|------|-----|----------|------|
| LMWB-10 | 10.3389/fpsyg.2026.1803662 | 著者 Luo・Wang・Frontiers in Psychology 17:1803662・issued 2026-07-08・CC BY 4.0 | Frontiers HTML。EFA 83.34%、α=.937、Table 3 適合度。df=2 は通例と合わず未寄せ |
| CCB 使用 | 10.1057/s41599-025-06223-7 | HSS Communications 12:1987・issued 2025-11-21・CC BY 4.0 | Springer Nature HTML。10項目・3次元・次元別α・N=642 |
| PCB→JS | 10.1111/j.1744-6570.2007.00087.x | Personnel Psychology 60(3) 647–680・issued 2007-09 | Table 1 Job satisfaction（k=28、N=14,252、r̄=−.45、ρ=−.54） |
| PEOU→PU | 10.1016/j.im.2006.05.003 | Information & Management 43(6) 740–755・issued 2006-09 | Table 3 EU–U（77標本、N=16,123、平均r=.491）。ρは表になし |

## カバレッジ（verify-question-match.mjs）

| | v0.156.0 | v0.157.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 79 | 82 |
| 何か候補が出る概念 | 174 | 175 |
| 出ない概念 | 3 | 3 |
| 総概念 | 177 | 178 |

## HOLD

- Uchiyama ら（2026）日本語版ワーク・ライフ・インテグレーション尺度（DOI 10.1371/journal.pone.0356695、CC BY）。今回は LMWB を優先したため未着手。
- Shava（2024）CETSCALE 使用候補（DOI 10.3390/soc14070109）。5項目短縮のためフル CETSCALE 使用研究にしない。

## 検証

- `node verify-data.mjs` 成功
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功
- `git diff --check` 問題なし
