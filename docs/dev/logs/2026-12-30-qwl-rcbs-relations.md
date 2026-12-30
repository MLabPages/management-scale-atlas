# 2026-12-30: QWL-48・RCBS 使用研究・関係2件（v0.165.0）

## 変更

- `meta.version` を `0.165.0`、`meta.updated` を 2026-12-30、`meta.scope` を `185概念・239尺度`。
- 概念 `quality-of-working-life`（労働生活の質）と尺度 `jenaro-qwl-48`（QWL-48）、選択ガイド1件を追加。
- `ridgway-rcbs-6` に使用研究1件（Huțul ら 2025）。
- 関係2件（association／concept）：empowering-leadership→work-engagement、perceived-csr→brand-loyalty。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`ahearne-leb-10` と `turker-perceived-csr-17` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。

## 件数

| 項目 | 前（v0.164.0） | 後（v0.165.0） |
|------|----------------|----------------|
| 概念 | 184 | 185 |
| 尺度 | 238 | 239 |
| 使用研究 | 288 | 289 |
| 選択ガイド | 120 | 121 |
| 関係 | 67 | 69 |

## 根拠確認

| 対象 | DOI | Crossref | 本文 |
|------|-----|----------|------|
| QWL-48 開発 | 10.3389/fpsyg.2026.1810409 | Jenaro ら・Frontiers in Psychology 17:1810409・issued 2026-04-13・CC BY 4.0 | 48項目・6次元＋高次・6件法・次元別 ordinal α=.82〜.97・全体 ordinal α=.98・N=407 |
| RCBS 使用 | 10.1007/s12646-025-00859-w | Huțul ら・Psychological Studies 70:471–481・issued 2025-09・CC BY 4.0 | 6項目・同意度7件法・α=.83・N=230（ルーマニア女性） |
| EL→WE | 10.3390/ijerph18168592 | Decuypere & Schaufeli・IJERPH 18(16):8592・issued 2021-08-14・CC BY 4.0 | Table 2：k=8、N=1,568、r=.38、r_c=.42、ρ=.46 |
| CSR→CL | 10.3390/su17104304 | Chi & Phan・Sustainability 17(10):4304・issued 2025-05-09・CC BY 4.0 | H4：k=21、N=8,984、r=.398 |

## カバレッジ（verify-question-match.mjs）

| | v0.164.0 | v0.165.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 86 | 88 |
| 何か候補が出る概念 | 181 | 182 |
| 出ない概念 | 3 | 3 |
| 総概念 | 184 | 185 |

## HOLD

- Organizational Healing Scale（Karsantık & Çayak, 2025）。Frontiers in Psychology。DOI `10.3389/fpsyg.2024.1491182`。21項目・2次元・α=.93／.95 までは本文で確認できたが、回答形式（件法・アンカー）が原典本文になく見送り。
- Fazli（2025）。DOI `10.1007/s44265-025-00067-4`。CDR 消費者視点尺度。継続。
- Shen & Shen（2025）。DOI `10.3389/fpsyg.2025.1681910`。Voice 使用研究としては継続見送り。

## 検証

- `node verify-data.mjs` 成功（185概念・239尺度・289使用研究・121選択ガイド・69関係・項目14/160）
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功（向き付き86→88／何か181→182／なし3／総概念185）
- `git diff --check` 問題なし
