# 2027-01-01: ABP-8・FoMO 使用研究・関係2件（v0.166.0）

## 変更

- `meta.version` を `0.166.0`、`meta.updated` を 2027-01-01、`meta.scope` を `186概念・240尺度`。
- 概念 `activist-brand-perception`（アクティビスト・ブランド知覚）と尺度 `saracevic-abp-8`（ABP-8）、選択ガイド1件を追加。
- `przybylski-fomo-10` に使用研究1件（Yang ら 2024）。
- 関係2件（association／concept）：job-insecurity→job-satisfaction、attitude-toward-the-ad→brand-attitude。
- 対応する `typicalAntecedents` / `typicalOutcomes`（重複なし）。`vander-elst-jis-4` と `mackenzie-lutz-aad-3` に meta-analysis の `applicationEvidence` を追加。
- UI・検証スクリプト・`items.js` は未変更。項目本文なし。効果量（k・N・ρ/r）は原表未確認のため空欄。

## 件数

| 項目 | 前（v0.165.0） | 後（v0.166.0） |
|------|----------------|----------------|
| 概念 | 185 | 186 |
| 尺度 | 239 | 240 |
| 使用研究 | 289 | 290 |
| 選択ガイド | 121 | 122 |
| 関係 | 69 | 71 |

## 根拠確認

| 対象 | DOI | Crossref | 本文／要旨 |
|------|-----|----------|------------|
| ABP-8 開発 | 10.1016/j.jbusres.2024.114732 | Saracevic & Schlegelmilch・JBR 180:114732・issued 2024-07・CC BY 4.0 | 8項目・2次元・7件法・次元別 α=.890／.863・N=387（Studies 5–6） |
| FoMO 使用 | 10.3390/bs14080683 | Yang ら・Behavioral Sciences 14(8):683・issued 2024-08-06・CC BY 4.0 | 10項目・5件法・α=.87・N=806（中国大学生） |
| JI→JS | 10.1037/1076-8998.7.3.242 | Sverke ら・JOHP 7(3):242–264・issued 2002 | 要旨で職務満足を含む帰結への負の関連。k・N・ρ/r は原表未確認のため未登録 |
| Aad→BA | 10.1086/209284 | Brown & Stayman・JCR 19(1):34–51・issued 1992-06 | 要旨で広告態度とブランド態度の関連。k・N・ρ/r は原表未確認のため未登録 |

## カバレッジ（verify-question-match.mjs）

| | v0.165.0 | v0.166.0 |
|--|----------|----------|
| 向き付き候補が出る概念 | 88 | 88 |
| 何か候補が出る概念 | 182 | 183 |
| 出ない概念 | 3 | 3 |
| 総概念 | 185 | 186 |

## HOLD

- 食品産業のブランド・パーソナリティ尺度（DOI `10.3389/fcomm.2025.1600664`）：回答形式（件法・アンカー）が本文で閉じず見送り（マーケ優先の代替として ABP-8 を ACCEPT）。
- 静かな解雇 QF（Anand ほか 2023）：継続 HOLD。
- Fazli（2025）CDR：継続 HOLD。
- Organizational Healing Scale（DOI `10.3389/fpsyg.2024.1491182`）：継続 HOLD。
- Shen & Shen（2025）：継続 HOLD。
- Zeng ほか 2025：継続 HOLD。
- CETSCALE 5項目短縮（Shava 2024）：継続 HOLD。

## 検証

- `node verify-data.mjs` 成功（186概念・240尺度・290使用研究・122選択ガイド・71関係・項目14/160）
- `node verify-data.mjs --self-test` 成功
- `node verify-question-match.mjs` 成功（向き付き88／何か183／なし3／総概念186）
- `git diff --check` 問題なし
