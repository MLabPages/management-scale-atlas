# Decisions

## 2026-12-15: 関係拡充はメタ分析／体系的レビューのみ。値は確認できたものだけ

- セマンティック版は v0.155.0。機能用とデータ用で版を分けない。概念・尺度・使用研究・選択ガイドは不変（176・230・279・112）。関係は16から49。`app.js` / UI / `items.js` は変えない。
- 追加する関係は、そのペアを直接検討したメタ分析または体系的レビューに限る。単一一次研究や「よく言われる」経路は入れない。DOI は Crossref で書誌確認したものだけ。ResearchGate URL は使わない。
- `conceptIds` の並びは根拠が想定する原因→結果。向きが文献で不明なら既存の向きなし扱い（このバッチでは向き付き association のみ）。尺度版混在の概念水準であることを `caveat` に書く。効果量・相関・k・N は要旨／本文で確認できたものだけ `applicationEvidence.summary` に書き、確認できない値は書かない（推測禁止・二次引用の数値も書かない）。
- 関係の `sources` は登録済み尺度の `applicationEvidence`（必要なら新設）を url＋label で一意に指す。旗艦尺度の項目数・利用条件・日本語状況は変えない。
- 手順パネルの向き付き候補は `typicalAntecedents` / `typicalOutcomes` 由来のため、今回追加した association に限り、結果側へ原因を `typicalAntecedents`、原因側へ結果を `typicalOutcomes` として追記する（既存は残す・重複なし・UI は触らない）。オンライン年と巻号年がずれる文献は、既存の巻号年表記に揃える（Kurtessis／Mackey は 2017）。

## 2026-12-05: 問い→概念は編集語彙のクライアント照合。AI・サーバは使わない

- セマンティック版は v0.154.0。機能用とデータ用で版を分けない。概念・尺度・使用研究・選択ガイド・関係の件数は v0.153.0 のまま（176・230・279・112・16）。
- 検索（尺度を探す）画面の最上段に「問い→概念」入口を置く。現場の困りごとを日常日本語で入力し、候補概念と「当たった言い方」を示す。候補を選ぶと「この問いを研究にする手順」を出す（①結果＝目的変数 ②原因候補 ③設計アシスタント ④設計のCSV/JSON出力）。質問フォームへのリンクは今は置かない。
- 各概念に `workplacePhrases`（短い日本語の配列）を必須とする。症状・不満・目標などの現場／マーケ実践の言い回しであり、定義文や引用ではない。文献からの抽出ではなく、アトラス側の編集語彙として書く。UI にその旨の短い注記を出す。例示は組織行動とマーケ／消費者を同程度にする。
- 照合は静的サイト上のクライアントだけ。正規化（NFKC・小文字・カタカナ／ひらがな折りたたみ・空白と句読点除去・簡単な語尾耐性）、フレーズ包含、文字バイグラム重なり、名称・別名・定義への弱い加点で上位約8件を返す。AI API もサーバ側検索も使わない（運用境界を単純にし、根拠の所在をデータに閉じるため）。
- 原因／結果の提案は、既存の `typicalAntecedents` / `typicalOutcomes`、`relations`、`relatedConcepts` だけから作る。方向がデータに無いものは「関連する概念」とし、出典ラベルを付ける。因果の断定や未登録の媒介／調整は推測で足さない。役割のプリセットは既存の研究設計ロール（目的変数・説明変数など）を再利用する。候補が少ない／無いときは、関係データが拡充中である旨と、画面内の概念検索で自分で選んで役割付き追加できる導線だけを出す（指導者への相談文言は置かない）。このPRでは関係レコード自体は増やさない。
- ヒットなしのときは言い換え例と、通常のキーワード検索・概念一覧への導線だけを出す。
- `verify-data.mjs` は全概念に3件以上・各40文字以内・概念内一意を必須とし、同一言い回しが4概念超なら警告する。`verify-question-match.mjs` で例題の上位概念を確認する。
- 新規概念を足すときは、同じ変更セットで `workplacePhrases` も入れる。

## 2026-11-18: グリーンハッシングへの態度は Yakın らの16項目。職場のエゴイズムは Wnuk の8項目。Thriving-10 の追加使用は Abid らの10項目

- セマンティック版は v0.136.0。概念は159から161。尺度は211から213。使用研究は252から253。選択ガイドは95から97。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。機能用とデータ用で版を分けない。`app.js` と `items.js` は変えない。
- 概念 ID は `greenhushing-attitude`（グリーンハッシングへの態度）。尺度 ID は `yakin-gas-16`。表示略称は GAS。原典は Yakın、Çelik、Gülay（2026）、DOI `10.3390/systems14050463`。Systems, 14(5), 463。Crossref の issued は 2026-04-24。`sourceUrl` は DOI のみ。16項目。是認9、価格に基づく信頼4、グリーンウォッシュへの懐疑3。本調査の5件法は strongly disagree から strongly agree。1と5の数字は、その文にない。パイロットの19項目は 1＝Strongly disagree～5＝Strongly agree。一方に寄せない。旗艦の係数αは本調査401名の 0.91、0.80、0.79。16項目全体の単一 α は書かない。確認的因子分析の df=101 は16項目・3相関因子と一致する。探索の負荷 0.66–0.86 と、確認の 0.521 と 0.593 は寄せない。懐疑の係数α 0.79 と合成信頼性 0.80 は寄せない。抄録の初期35項目と、本文の初期41項目は寄せない。論文は略称を印刷していない。表示略称 GAS は、尺度名の頭字語で、論文に印刷された略称ではない。`usagePermission` は `unknown`。論文は CC BY 4.0。`itemPublicationStatus` は `source-open`。Table 3 は転載しない。掲載候補にはしない。`relatedConcepts` は存在する `green-consumption-values`、`perceived-csr`、`advertising-skepticism`。相手側への逆リンクは足さない。日本語は `unconfirmed`。質問紙の言語は断定しない。年齢の割合の合計99.0は、本文の釣り合いに寄せない。
- 概念 ID は `workplace-egoism`（職場のエゴイズム）。尺度 ID は `wnuk-ewaq-8`。表示略称は EWAQ。原典は Wnuk（2026）、DOI `10.3389/fpsyg.2026.1852447`。Frontiers in Psychology, 17, 1852447。公開は 2026-05-29。`sourceUrl` は DOI のみ。8項目・単一次元。5件法（completely disagree～completely agree）。1と5の数字は、予備25項目の文にない。旗艦の係数αは確認的因子分析の標本の 0.89。探索の 0.93 と標本3の 0.92 は旗艦にしない。表2は n=800。表3の注は n=754。寄せない。探索の本文の20項目と、Bartlett の df=28、表の8行は寄せない。確認的因子分析の df=11 は、8項目・1因子の自由度20と一致しない。7.9/11 は 0.718 で、本文の 0.71 とは一致しない。項目数は表の8行。女性の平均 15.73 と男性の平均 18.02 は5を上回る。合計とは断定しない。標本2の高等409名（34.5%）と独立専門職319名（24.3%）は、人数と割合を寄せない。表7の 0 54 は 0.54 に直さない。方法の同意と、倫理声明の法定代理人の同意は寄せない。`usagePermission` は `unknown`。論文は CC BY 4.0。`itemPublicationStatus` は `source-open`。Table 3 は転載しない。掲載候補にはしない。`relatedConcepts` は存在する `ethical-leadership`、`workplace-deviance`。相手側への逆リンクは足さない。日本語は `unconfirmed`。質問紙はポーランド語。同じ論文の WAMI は6項目なので、登録済み10項目の使用研究にしない。
- Thriving-10 の使用研究は Abid、Contreras、Ahmed、Qazi（2019）、DOI `10.3390/su11174686`。フル10項目。学習5、活力5。5件法（1＝strongly disagree～5＝strongly agree）は、公正の知覚を除く尺度に共通。旗艦の通例5件法は変えない。この研究の α は 0.85。合成信頼性 0.89 は係数αにしない。分析936名。α の算出人数は、936と T1 の1,105のどちらとも書いていない。1,105/1,200 は本文の92%と一致しない。測定の節の Reference [4] は、確認した参照リストでは Harvard Business Review。開発論文の DOI は、そのリストに見当たらない。項目数と5＋5は、登録済みの10項目と一致する。誌名は寄せない。相関表の平均 4.117 は、10項目合計の下限を下回る。Crossref の Francoise、Tehmina Qazi と、著者行の Françoise、Tehmina Fiaz Qazi は寄せない。開発者は著者に含まれない。旗艦の回答形式と日本語は変えない。
- 指定の HOLD は変更しない。`app.js` は変えない。

## 2026-11-17: 従業員のデジタル・ディスコネクションは Jin らの30項目。リーダーの全体的感情伝染への気づきは Petitta と Jiang の13項目。GAAIS の追加使用は Eminoğlu らの20項目

- セマンティック版は v0.135.0。概念は157から159。尺度は209から211。使用研究は251から252。選択ガイドは93から95。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。機能用とデータ用で版を分けない。`app.js` と `items.js` は変えない。
- 概念 ID は `employee-digital-disconnection`（従業員のデジタル・ディスコネクション）。尺度 ID は `jin-chinese-edds-30`。表示略称は Chinese-EDDS。原典は Jin、Li、Wang、Zhang（2026）、DOI `10.3389/fpubh.2026.1762986`。Frontiers in Public Health, 14, 1762986。公開は 2026-02-03。`sourceUrl` は DOI のみ。30項目。私的ICTの仕事外7、仕事関連ICTの仕事外8、私的ICTの仕事中8、仕事関連ICTの仕事中7。5件法（1＝never or not applicable at all～5＝always or completely applicable）。旗艦の係数αは全標本 N=795 の全体 0.925、次元別 0.888、0.938、0.944、0.875。探索的因子分析の400名と、確認的因子分析の395名に分けた係数αは書かない。4因子の df=399 は30項目と一致する。8因子の df=712 は寄せない。Verlinden らの3次元30項目とは同じ尺度にしない。著者の所属大学と、倫理審査の大学は寄せない。`usagePermission` は `unknown`。論文は CC BY 4.0。`itemPublicationStatus` は `not-published`。結論が Appendix A に項目を示すと書く一方、確認した HTML 抽出に全文はなかった。掲載候補にはしない。`relatedConcepts` は存在する `recovery-experience`、`burnout`。相手側への逆リンクは足さない。日本語は `unconfirmed`。質問紙は中国語。
- 概念 ID は `leader-holistic-contagion-awareness`（リーダーの全体的感情伝染への気づき）。尺度 ID は `petitta-lahcs-13`。表示略称は LAHCS。原典は Petitta と Jiang（2026）、DOI `10.3390/ejihpe16050061`。European Journal of Investigation in Health, Psychology and Education, 16(5), 61。公開は 2026-04-29。`sourceUrl` は DOI のみ。13項目。探索6、行動の変化2、情緒的交換への気づき3、距離への気づき2。5件法の頻度（1＝Never～5＝Always）。旗艦の係数αは Table 4。括弧外は 0.87、0.90、0.86、0.85。括弧内は 0.86、0.86、0.85、0.81。13項目全体の単一 α は書かない。確認的因子分析の df=59 は13項目・4相関因子と一致する。下位標本の 753 と 701、746 と 692 は寄せない。表注が二つの相関をどちらも対角の下と書くことは直さない。prevention、Behavioral Change、orientation to include LAHC、Includes LAHC は寄せない。項目生成の LACHS は直さない。表示略称 LAHCS は、題名と抄録が印刷した綴り。Study 2 のイタリア186名と188名は寄せない。`usagePermission` は `unknown`。論文は CC BY 4.0。`itemPublicationStatus` は `source-open`。Appendix A は転載しない。掲載候補にはしない。`relatedConcepts` は存在する `transformational-leadership`、`servant-leadership`、`leader-member-exchange`。相手側への逆リンクは足さない。日本語は `unconfirmed`。開発時の質問紙はイタリア語。
- GAAIS の使用研究は Eminoğlu、Kuşlu、Çakır（2025）、DOI `10.5336/nurses.2024-107691`。フル20項目。肯定12、否定8。トルコ語。5件法の両端の語は、この論文の GAAIS の節にない。この研究の α は全体 0.821、肯定 0.851、否定 0.835。標本414名。合計点の平均 65.87 は、20項目の合計の範囲に入り、項目平均の上限を上回る。開発者は著者に含まれない。旗艦の5件法と項目平均、日本語は変えない。
- 職場での神経可塑性リテラシーは、固有値の記述と Factor 2 の 0.789 が閉じておらず、次元ごとの項目数も閉じていないので登録しない。CS-12 の日本語は、7項目の論文と、標本の信頼性がない訳文なので登録しない。指定の HOLD は変更しない。`app.js` は変えない。

## 2026-11-16: ソーシャルメディア上のマインドフルネスは Li と Chen の19項目。職場の孤立と孤独の状態は Nakamura らの16項目。AIAS-4 の追加使用は Wang と Niu の4項目

- セマンティック版は v0.134.0。概念は155から157。尺度は207から209。使用研究は250から251。選択ガイドは91から93。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。機能用とデータ用で版を分けない。`app.js` と `items.js` は変えない。
- 概念 ID は `social-media-mindfulness`（ソーシャルメディア上のマインドフルネス）。尺度 ID は `li-chen-smms-19`。表示略称は SMMS。原典は Li と Chen（2026）、DOI `10.3389/fpsyg.2026.1660076`。Frontiers in Psychology, 17, 1660076。公開は 2026-06-12。`sourceUrl` は DOI のみ。19項目。非判断6、第2因子6、記述4、無反応3。7件法（1＝never or very rarely true～7＝always or almost always true）。旗艦の係数αは、確認的因子分析 N=373 の 0.832、0.875、0.844、0.812。19項目全体の単一 α は書かない。探索的因子分析の α で置き換えない。第2因子の awareness-acceptance と attention-acceptance は寄せない。結論の SMMs と SMMS は寄せない。表示略称 SMMS は、論文が印刷した綴りの一つ。表注が CR を二つの意味で使うことと、無反応の CR 0.808、非判断の AVE 0.475、相関 0.692 と平方根 0.689、Study 2 の 46.44% と広東・浙江の人数、二つの倫理番号は、どちらにも寄せない。`usagePermission` は `unknown`。論文は CC BY 4.0。`itemPublicationStatus` は `source-open`。Table 1 と Table 2 は転載しない。掲載候補にはしない。`relatedConcepts` は存在する `fear-of-missing-out`。FFMQ と MAAS は未登録。相手側への逆リンクは足さない。日本語は `unconfirmed`。質問紙は中国語。表の項目は英語。
- 概念 ID は `workplace-isolation-loneliness-state`（職場の孤立と孤独の状態）。尺度 ID は `nakamura-wils-16`。表示略称は WILS。原典は Nakamura ほか（2026）、DOI `10.3389/forgp.2025.1699454`。Frontiers in Organizational Psychology, 3, 1699454。公開は 2026-01-20。登録年は issued の2026。巻の表示は Volume 3 - 2025。`sourceUrl` は DOI のみ。16項目・4次元×4。4件法（1＝does not apply～4＝applies）。旗艦の係数αは Study 1 の N=648 の 0.89、0.87、0.91、0.88。16項目全体の単一 α は書かない。因子間相関の本文の下限と表の 0.52、確認的因子分析の空の span、第4因子の presence と sense、男性49%と女性50%、方法節の代表と限界の便宜標本、助成番号のスペース、例示英語と Table 1 は寄せない。空の span は χ² に補わない。`usagePermission` は `unknown`。論文は CC BY 4.0。`itemPublicationStatus` は `source-open`。Table 1 は転載しない。掲載候補にはしない。`relatedConcepts` は存在する `workplace-loneliness`、`belonging-at-work`。LAWS-16 と SLAW-3 とは合算しない。相手側への逆リンクは足さない。日本語は `original-japanese`。表の英語は便宜訳で、英語版の検証ではない。
- AIAS-4 の使用研究は Wang と Niu（2026）、DOI `10.3389/fpsyg.2026.1955267`。フル4項目。中国語。5件法は旗艦の10件法からの変更。この研究の α は 0.95。分析1,323名。Table 1 の平均 3.939 は、4項目合計の下限4を下回る。方法節の同意と倫理声明の法定代理人の同意は寄せない。開発者は著者に含まれない。旗艦の10件法、`usagePermission`、日本語は変えない。
- 消費者のイノベーション疲労（DOI `10.3390/jtaer21060191`）は、合成信頼性だけで係数αがないので登録しない。職場の内巻への態度（DOI `10.1057/s41599-026-08150-7`）は、WIAS の係数αがなく、7件法の両端は同時に使った知覚尺度の節にあり、WIAS の回答形式としては閉じていないので登録しない。従業員の予防的健康へのイニシアチブ（DOI `10.1186/s40359-025-03040-0`）は、回答者の両端が専門家評定の5件法と分かれていないので登録しない。指定の HOLD は変更しない。`app.js` は変えない。

## 2026-11-15: 職場のプレクラスティネーションは Guo らの18項目。公務員のミッション・ヴァレンスは Liu らの12項目。CS-12 の追加使用は Xie らの12項目

- セマンティック版は v0.133.0。概念は153から155。尺度は205から207。使用研究は249から250。選択ガイドは89から91。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。機能用とデータ用で版を分けない。`app.js` と `items.js` は変えない。
- 概念 ID は `workplace-precrastination`（職場のプレクラスティネーション）。尺度 ID は `guo-wps-18`。表示略称は WPS。原典は Guo、Cho、Nifadkar（2025）、DOI `10.3389/fpsyg.2025.1679477`。Frontiers in Psychology, 16, 1679477。公開は 2025-10-06。`sourceUrl` は DOI のみ。18項目。即時開始、急速な進捗、早期完了が各6。妥当性検討は5件法（strongly disagree～strongly agree）。1と5の数字は、その文にない。Table 2 の信頼性は全体 0.96、即時開始 0.95、急速な進捗 0.96、早期完了 0.95。本文の係数αの平均 0.96 と、合成信頼性 0.95、0.96、0.95 は、数値は同じで名前は寄せない。Wave 1 は291名、Wave 2 は286名。対角の波は断定しない。抄録の定義と本文の定義は寄せない。論文は略称を印刷していない。表示略称 WPS は節題の頭字語で、論文に印刷された略称ではない。`usagePermission` は `unknown`。論文は CC BY 4.0。`itemPublicationStatus` は `source-open`。Table 3 は転載しない。掲載候補にはしない。`relatedConcepts` は存在する `workaholism`、`work-engagement`、`job-satisfaction`。先延ばしは未登録。相手側への逆リンクは足さない。日本語は `unconfirmed`。倫理は University of North Georgia、2022-111-WEB。質問紙の言語は断定しない。
- 概念 ID は `civil-servant-mission-valence`（公務員のミッション・ヴァレンス）。尺度 ID は `liu-mv-12`。表示略称は MV-12。原典は Liu、Zhao、Zheng（2026）、DOI `10.3389/fpsyg.2025.1734019`。Frontiers in Psychology, 16, 1734019。公開は 2026-01-12。登録年は issued の2026。巻の表示は Volume 16 - 2025。12項目。価値属性の評価5、感情的な役割同一化4、行動への転換意図3。5件法（1＝Strongly Disagree～5＝Strongly Agree）。旗艦の係数αは、探索的因子分析 N=205 の全体 0.954。Table 4 の信頼性係数 0.959、0.977、0.968 と、本文の「0.959 より大きい」は寄せない。確認的因子分析 N=216 の合成信頼性は係数αにしない。df=51 は12項目・3相関因子と一致する。仮説検証は全項目の平均。訂正 DOI `10.3389/fpsyg.2026.1787630` は Table 8 と Table 9 の背景色で、項目数と係数αは変えない。表示略称 MV-12 は、訂正の表の変数略 MV に項目数を足したもので、論文に印刷された尺度略称ではない。`usagePermission` は `unknown`。論文は CC BY 4.0。`itemPublicationStatus` は `source-open`。Table 4 は転載しない。掲載候補にはしない。`relatedConcepts` は存在する `calling`、`organizational-identification`、`work-engagement`。公共サービス動機は未登録。相手側への逆リンクは足さない。日本語は `unconfirmed`。倫理審査は不要、書面の同意も不要、と倫理声明が書く。
- CS-12 の使用研究は Xie ら（2025）、DOI `10.3389/fpsyg.2024.1503051`。フル12項目。中国語。5件法は旗艦の7件法からの変更。この標本の α は 0.937。分析2,567名。合計点の範囲 5–60 は、12項目の下限12と一致しないので寄せない。開発者は著者に含まれない。旗艦の7件法と日本語は変えない。
- 意味のある仕事の MSMW（DOI `10.3389/fpsyg.2025.1578825`）は、項目を除いたあとの項目数と係数αが閉じていないので登録しない。出版社本文を開いていない職場の AI 信頼、職場の幸福の目録、職場の尊厳は登録しない。指定の HOLD は変更しない。`app.js` は変えない。

## 2026-11-14: 電子商取引のバーチャル・アンカーの知能は Zhong らの18項目。略称は論文にない。GWQ-12 の追加使用は El-Sayed らの12項目

- セマンティック版は v0.132.0。概念は152から153。尺度は204から205。使用研究は248から249。選択ガイドは88から89。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。機能用とデータ用で版を分けない。`app.js` と `items.js` は変えない。
- 概念 ID は `virtual-anchor-intelligence`（電子商取引のバーチャル・アンカーの知能）。尺度 ID は `zhong-evhis-18`。表示略称は EVHIS。原典は Zhong、Xie、Yang、Zhao（2025）、DOI `10.3390/jtaer20040326`。Journal of Theoretical and Applied Electronic Commerce Research, 20(4), 326。公開は 2025-11-21。`sourceUrl` は DOI のみ。18項目。誘導4、認識4、分析5、フィードバック5。7件法（1＝strongly disagree～7＝strongly agree）。旗艦の係数αは、尺度評価の Table 9（N=536）の次元別 0.939、0.909、0.883、0.935。18項目全体の単一 α は書かない。同じ論文の有効659名の次元別 α は寄せない。抄録の「残りの次元は正」と、本文の H1b（認識は負）は寄せない。4.6節の尺度名は E-commerce Virtual Host Intelligence Scale。題名は virtual anchor。Host と anchor は寄せない。論文は略称を印刷していない。表示略称 EVHIS は、4.6節の尺度名の頭字語で、論文に印刷された略称ではない。`usagePermission` は `unknown`。論文は CC BY 4.0。`itemPublicationStatus` は `source-open`。Table 7 は転載しない。掲載候補にはしない。`relatedConcepts` は存在する `virtual-influencer-effectiveness`、`brand-anthropomorphism`。相手側への逆リンクは足さない。日本語は `unconfirmed`。Institutional Review Board Statement は Not applicable。質問紙の言語は断定しない。
- GWQ-12 の使用研究は El-Sayed ら（2025）、DOI `10.1111/nin.12697`。フル12項目。過去6か月の 1＝never～5＝always は旗艦と同じ。アラビア語。この標本の α は全体 0.891。分析594名。方法節の次元の α 0.86 と 0.842 は原典の引用。旗艦の 0.925 と 0.876 には寄せない。確認的因子分析の IFI=922 は直さない。開発者は著者に含まれない。旗艦の5件法と日本語は変えない。
- 遠隔勤務スキルの RWSS（DOI `10.1371/journal.pone.0299074`）は、最終36項目の回答形式が本文で閉じないので登録しない。指定の HOLD は変更しない。`app.js` は変えない。

## 2026-11-13: 従業員経験は Yang と Zhang の20項目。職場の関係欲求は同僚向け20項目。UWES-9 の追加使用は Hanc らの9項目

- セマンティック版は v0.131.0。概念は150から152。尺度は202から204。使用研究は247から248。選択ガイドは86から88。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。機能用とデータ用で版を分けない。`app.js` と `items.js` は変えない。
- 概念 ID は `employee-experience`（従業員経験）。尺度 ID は `yang-zhang-exs-20`。表示略称は EXS。原典は Yang と Zhang（2025）、DOI `10.1057/s41599-025-04926-5`。Humanities and Social Sciences Communications, 12, 605。公開は 2025-05-02。`sourceUrl` は DOI のみ。20項目・5次元×4。5件法（1＝strongly disagree～5＝strongly agree）。旗艦の係数αは、確認的因子分析 N=427 の 0.87。df=160 は5つの相関因子と一致する。探索的因子分析の表の全体 0.76 と、本文の36項目の 0.76 は寄せない。Study 5 の 0.85 は算出人数が書けないので旗艦にしない。`usagePermission` は `unknown`。論文は CC BY-NC-ND 4.0。`itemPublicationStatus` は `not-published`。掲載候補にしない。`relatedConcepts` は存在する `job-satisfaction`、`work-engagement`、`customer-experience`。相手側への逆リンクは足さない。日本語は `unconfirmed`。
- 概念 ID は `workplace-relational-needs`（職場の関係欲求の満足）。尺度 ID は `hanc-wrnss-20`。表示略称は W-RNSS。原典は Hanc、Žvelc、Bajec（2024）、DOI `10.3389/fpsyg.2024.1419765`。Frontiers in Psychology, 15, 1419765。公開は 2024-06-27。20項目・5次元。各次元の項目数は書かない。5件法（1＝completely disagree～5＝completely agree）。下位は平均、全体は全項目の平均。旗艦の係数αは Table 5 の全体 0.93（N=273）。下位は 0.89、0.87、0.83、0.77、0.81。抄録の厳密な不等号は、表の端に寄せない。バイファクターの AIC は抄録と Table 2 で一致しない。BIC は一致する。一般の RNSS は未登録。`parentScaleId` は空。`versionType` は `original`。原著者 Žvelc は共著者なので、この論文は使用研究にしない。`usagePermission` は `unknown`。論文は CC BY 4.0。20項目の全文表はないので、`itemPublicationStatus` は `not-published`。掲載候補にしない。`relatedConcepts` は存在する `work-engagement`、`job-satisfaction`、`burnout`。相手側への逆リンクは足さない。日本語は `unconfirmed`。
- UWES-9 の使用研究は Hanc ら（2024）の同じ論文。フル9項目。0＝never～6＝always, every day。旗艦の7件法（0–6）と同じ件数。この標本の α は全体 0.93、活力 0.84、熱意 0.88、没頭 0.83。N=273。スロベニア語。Tement（2014）の DOI は転記しない。開発者は著者に含まれない。旗艦の回答形式と9項目の平均、日本語は変えない。
- SMMWC、ω だけのソーシャルメディア疲労尺度、df が合わない LMWB、件法を変えた FoMO、SLAW-3 の韓国語検証、指定の HOLD、WCS・GWQ-12・PELS・VIE の前回までの見送りは変更しない。`app.js` は変えない。

## 2026-11-13: 項目本文は、出版版が CC BY 等で所在を確認できた尺度だけ items.js に載せる

- セマンティック版は v0.130.0。機能用とデータ用で版を分けない。概念は150、尺度は202、使用研究は247、選択ガイドは86、関係は16のまま。`meta.updated` は 2026-11-12 のまま。`data.js` の尺度レコードは変えない。変えたのは `meta.version` だけ。
- 掲載基準は、出版版が CC BY（または公式に自由利用と明記）で、項目本文が論文本文・付録・公式配布物にあることを確認できた尺度。区分 B（非商用・NC/ND・条件の食い違い・研究利用のみ）、区分 C（商用・事前許諾）、不明は載せない。グリーンOAの投稿稿だけの CC 表示は、出版版の許諾にしない。
- 今回載せるのは、原文を書き起こした15尺度・166項目。区分 A の20件のうち、原文が確定していない5件（WSC-8、ATAI、TAI、VIE、ZEF）は載せない。VIE は表4と表5で Human-like movement の最後の項目の英語が一致しない。一方に寄せない。TIS-6 は出版版のライセンス表示があっても全文が論文にないため、不明のまま載せない。
- 項目の文言は書き起こしのまま。推測で補わない。逆転の印は、原典が逆転と書いた項目だけ付ける。今回の15尺度に、逆転と書いた項目はなかった。
- BAT-23 と BAT-12 は CC BY 4.0 かつ公式が無償・事前許諾不要と書く。同時に改変不可・指定文献の引用必須である。原文のまま出し、その条件と Schaufeli, Desart, & De Witte（2020）の引用を画面に出す。
- 本文のファイルは `items.js`。掲載のオンとオフは `published`。戻し方は、この変更を revert する。定時拡充の `data.js` は、項目本文ごと戻らない。
- 尺度の利用条件 `usagePermission` と、項目転載の可否は分けたまま。論文が CC BY でも、利用条件が `unknown` の尺度はある。

## 2026-11-12: 職場での所属感は Lee-Baggley らの7項目。件法の両端は二つ。ZEF の使用は Emmamally らの15項目。ATAI の追加使用は Lialiou らの5項目

- セマンティック版は v0.129.0。概念は149から150。尺度は201から202。使用研究は245から247。選択ガイドは85から86。関係は16のまま。開発論文は `usageStudies` に入れない。BWS の項目本文は空。`itemPublicationStatus` は `source-open`。機能用とデータ用で版を分けない。詳細画面の概要は、項目数・下位次元・回答形式・版区分を上部に出す。両端が一致しない10件法は、一つの文言に寄せない。
- 概念 ID は `belonging-at-work`（職場での所属感）。尺度 ID は `lee-baggley-bws-7`。表示略称は BWS。原典は Lee-Baggley, Bakour, Howatt, Gilin, & Etezad（2026）、DOI `10.1371/journal.pone.0346786`。PLOS ONE, 21(4), e0346786。Crossref の container-title は PLOS One。公開は 2026-04-10。`sourceUrl` は DOI のみ。7項目・単一次元。10件法。Table 1 は 1（low）～10（high）。方法節は 1＝Low Inclusion「Never Feeling Included」～10＝High Inclusion「always feeling included」。一方に寄せない。旗艦の係数αは Study 1 の .95（分析1,535名）と Study 2 の .96（分析3,148名）。Table 2 の注の study was 1 was は直さない。Study 2 の確認的因子分析は残差相関を自由にし、df = 10。純粋な1因子の自由度にしない。本文が Chen の基準として書く RMSEA = .001 は直さない。`usagePermission` は `unknown`。論文は CC BY 4.0 だが、尺度の利用許諾の明記はない。`relatedConcepts` は存在する `workplace-loneliness`、`psychological-safety`、`inclusive-leadership`。相手側への逆リンクは足さない。関係レコードは追加しない。日本語は `unconfirmed`。調査期間の月日の順は断定しない。Study 1 の性別の合計1,502と分析1,535、Study 2 の男性76%と表の2,356は、どちらにも寄せない。
- ZEF の使用研究は Emmamally, Wentzel, & Brysiewicz（2024）、DOI `10.4102/hsag.v29i0.2675`。フル15項目。13項目と頻度2項目の件法は旗艦と同じ。この標本の α は 0.96。分析 n=146。招待の321名と316名、回答率47.4%と148/316、得点の15–75と mean 3.12 は、どちらにも寄せない。実施言語は断定しない。開発者は著者に含まれない。旗艦の二つの件法と15項目の平均は変えない。
- ATAI の使用研究は Lialiou ら（2026）、DOI `10.3390/nursrep16040133`。フル5項目。受容2、恐れ3。11件法の両端は旗艦と同じ。この標本の α は受容 0.857、恐れ 0.715。最終276名。方法節の全体平均と、結果の下位尺度平均は、どちらにも寄せない。ギリシャ語版の検証論文は under press で開いていない。開発者は著者に含まれない。旗艦の項目割当と11件法は変えない。
- タイの ZEF、件法を一つに書いた中国の ZEF、指定の HOLD、VIE の26項目を閉じた独立使用、PELS の開発者による紹介、SLAW-3 の韓国語検証は変更しない。`app.js` は変えない。

## 2026-11-11: ビデオ会議の疲労は Fauville らの15項目。件法は二つ。FSSB-SF の追加使用は Jiang らの4項目。CS-12 の追加使用は Chen らの12項目

- セマンティック版は v0.128.0。概念は148から149。尺度は200から201。使用研究は243から245。選択ガイドは84から85。関係は16のまま。開発論文は `usageStudies` に入れない。ZEF の項目本文は空。`itemPublicationStatus` は `source-open`。機能用とデータ用で版を分けない。
- 概念 ID は `videoconference-fatigue`（ビデオ会議の疲労）。尺度 ID は `fauville-zef-15`。表示略称は ZEF。原典は Fauville, Luo, Queiroz, Bailenson, & Hancock（2021）、DOI `10.1016/j.chbr.2021.100119`。Computers in Human Behavior Reports, 4, 100119。オンラインは 2021-07-06。登録年は巻の年。著者名は Crossref のイニシャルのまま。`sourceUrl` は DOI のみ。ScienceDirect の HTML は 403。出版版の組版で Table 2–7 を確認した。そのファイルの URL は保存しない。15項目・5次元×3。13項目は 1＝Not at all～5＝Extremely。動機づけの頻度2項目は 1＝Never～5＝Always。一つの件法に寄せない。ZEF Score は15項目の平均。旗艦の係数αは、最終の問いを検証した Study 5 の Table 5。一般 .90、視覚 .88、社会 .87、動機づけ .82、情緒 .85。N の表注は 2,724。15項目全体の単一 α は Study 5 にはない。Study 3 の言い換え前の α と、Study 4 の全体 α=0.95 は旗艦にしない。情緒の負荷 .879 は丸めない。`usagePermission` は `unknown`。論文は CC BY 4.0 だが、尺度の利用許諾の明記はない。`relatedConcepts` は存在する `burnout`。相手側への逆リンクは足さない。関係レコードは追加しない。日本語は `unconfirmed`。
- FSSB-SF の使用研究は Jiang, Meng, & Liu（2026）、DOI `10.1057/s41599-026-07013-5`。フル4項目。5件法の両端は旗艦と同じ。中国語。この研究の α は Study 1 が 0.94（完了265名）、Study 2 が 0.86（完了324名）。一つの値に寄せない。配布は400超と500超。回答率66%と64%から分母は確定しない。開発者は著者に含まれない。旗艦の5件法と日本語は変えない。
- CS-12 の使用研究は Chen ら（2026）、DOI `10.3389/fpsyg.2026.1949566`。フル12項目。Pei と Zhao（2015）の中国語版。5件法は旗艦の7件法からの adaptation。この研究の α=0.969。有効543名。可能な合計点の範囲12–60は、平均採点とは断定しない。引用の 0.87–0.95 はこの標本の α にしない。看護師への領域置換は原典の設計。開発者は著者に含まれない。旗艦の7件法と日本語は変えない。中国語使用を日本語根拠にしない。
- 応答形式が本文にない Pan らの4項目、開発者が共著者の FSSB、ギリシャの11項目ガスライティング尺度、WCS の独立使用、GAAIS のイタリア語検証、指定の HOLD は変更しない。`app.js` は変えない。

## 2026-11-10: バーチャル・インフルエンサーの推薦効果は Cho の26項目。4項目は混ぜない。FoMO の使用は Xu と Tian。EmpRes の追加使用は Li と Zhang の9項目

- セマンティック版は v0.127.0。概念は147から148。尺度は199から200。使用研究は241から243。選択ガイドは83から84。関係は16のまま。開発論文は `usageStudies` に入れない。VIE の項目本文は空。`itemPublicationStatus` は `source-open`。機能用とデータ用で版を分けない。
- 概念 ID は `virtual-influencer-effectiveness`（バーチャル・インフルエンサーの推薦効果）。尺度 ID は `cho-vie-26`。表示略称は VIE。原典は Cho（2025）、DOI `10.3390/jtaer20020090`。Journal of Theoretical and Applied Electronic Commerce Research, 20(2), 90。公開は 2025-05-01。`sourceUrl` は DOI のみ。26項目・4次元。コミュニケーション10、物語の戦略6、視覚的外見5、人間らしい動き5。5件法（1＝strongly disagree～5＝strongly agree）。旗艦の係数αは、確認的因子分析 N=209 の Table 5。0.94、0.90、0.84、0.88。26項目全体の単一 α は書かない。各一次因子から1項目を選んだ4項目の α=0.85 は、このレコードにしない。`usagePermission` は `unknown`。論文は CC BY 4.0 だが、尺度の利用許諾の明記はない。表4と表5で、人間らしい動きの最後の項目の英語は一致しない。一方に寄せない。項目本文は転載しない。方法節の18–65歳、考察の18–64歳、表3の >60 は、どちらにも寄せない。質問紙の言語は断定しない。`relatedConcepts` は存在する `source-credibility` と `brand-anthropomorphism`。相手側への逆リンクは足さない。関係レコードは追加しない。日本語は `unconfirmed`。
- FoMO の使用研究は Xu と Tian（2023）、DOI `10.3389/fpsyt.2023.1301198`。フル10項目。両端は旗艦と同じ。Study 1 の α=0.85。分析は78名。算出人数を募集80名と分析78名のどちらとも書いていない。男女の平均 24.91 と 24.41 は合計範囲に入るが、合計とは断定しない。Study 2 の72名には α を転用しない。実施言語は断定しない。開発者は著者に含まれない。旗艦の5件法と平均採点は変えない。
- EmpRes の使用研究は Li と Zhang（2022）、DOI `10.3389/fpsyg.2022.938878`。Näswall ら（2019）の9項目。中国語。5件法の同意は旗艦の頻度7件法からの adaptation。この研究の α=0.920。有効はリーダー85名、従業員417名。時点2の評定者はチームリーダー。例示は一人称のまま。評定者と人称は寄せない。開発者は著者に含まれない。旗艦の7件法と日本語は変えない。JMP 2019 の表の係数は旗艦にしない。
- 上司名を足した例示の EmpRes、項目数の明示がない EmpRes、Hammer 2009 とだけ書く4項目、FoMO の言語別検証、WCS・SLAW-3・PELS・ATAI・日本語版 WFES の独立使用、前回までの HOLD は変更しない。`app.js` は変えない。

## 2026-11-09: 取り残されることへの恐れは Przybylski らの10項目。EWWS の追加使用は Karaca の博士論文

- セマンティック版は v0.126.0。概念は146から147。尺度は198から199。使用研究は240から241。選択ガイドは82から83。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。FoMO の `itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 ID は `fear-of-missing-out`（取り残されることへの恐れ）。尺度 ID は `przybylski-fomo-10`。表示略称は FoMO。論文の呼称は FoMOs。原典は Przybylski, Murayama, DeHaan, & Gladwell（2013）、DOI `10.1016/j.chb.2013.02.014`。Computers in Human Behavior, 29(4), 1841–1848。オンラインは 2013-04-09。登録年は巻の年。`sourceUrl` は DOI のみ。10項目・単一次元。5件法（1＝Not at all true of me～5＝Extremely true of me）。得点は10項目の平均。旗艦の係数αは Study 1 の .87（N=1,013）。Study 2 の .90 と Study 3 の .89 で旗艦は置き換えない。25項目の適合度は10項目の適合度にしない。`usagePermission` は `unknown`。出版版は Elsevier の All rights reserved。`relatedConcepts` は空。衝動購買と物質主義は未接続のまま、caution で分ける。相手側への逆リンクは足さない。関係レコードは追加しない。日本語は `unconfirmed`。
- EWWS の使用研究は Karaca（2023）。博士論文。DOI はない。`url` は大学リポジトリのハンドル。フル8項目。5件法の両端は旗艦と同じ。この標本の α=0.904（N=300）。Table 2 の AVE 0.608 と Table 8 の AVE 0.605、Table 4 の平均 3.42 と Table 9 の 3.413 は、どちらにも寄せない。Q7 と Q8 の負荷は 0.70 未満だが、項目は除いていない。表注の Beck Translated は直さない。開発者は著者に含まれない。旗艦の5件法と日本語は変えない。
- WCS のポルトガル語検証、6指標へ合わせた教師調査、EWWS の α の帰属が本文で閉じないインドネシアの論文、ATAI ではない12項目の態度尺度、前回までの HOLD は変更しない。`app.js` は変えない。

## 2026-11-08: 英語の WFES は本文未開封なので HOLD。日本語18項目は別レコード。FSSB-SF の追加使用は Zhao らの4項目

- セマンティック版は v0.125.0。概念は145から146。尺度は197から198。使用研究は239から240。選択ガイドは81から82。関係は16のまま。開発論文と検証論文は `usageStudies` に入れない。項目本文は空。機能用とデータ用で版を分けない。想定件数（概念146・尺度198・使用研究240・選択ガイド82・検証済み28）と一致した。
- 概念 ID は `work-family-enrichment`（ワーク・ファミリー・エンリッチメント）。定義は、一方の役割の経験が他方の役割の生活の質を向上させる程度（Greenhaus & Powell, 2006）。Crossref の書誌は Academy of Management Review, 31(1), 72–92、issued 2006-01。AMR の本文は未開封。原（2018）の引用文には「程度」がない。指定の定義と原の引用文は、どちらにも寄せない。ワーク・ファミリー・コンフリクト、ポジティブ・スピルオーバー、ファシリテーションとは別。得点は合算しない。`relatedConcepts` は存在する `work-family-conflict` と `family-supportive-supervisor-behaviors` だけ。相手側への逆リンクは足さない。関係レコードは追加しない。
- 英語旗艦 Carlson ら（2006）、DOI `10.1016/j.jvb.2005.02.002` は登録しない。Crossref の書誌は一致する。出版社本文は 403 で、公式 OA も著者手稿も見つかっていない。原（2018）が引用する原著の N＝243、全体 α＝.92、CFI＝.95、RMSEA＝.06 は英語版に転用しない。Kacmar ら（2014）の短縮6項目と、Wayne ら（2004）の4項目 facilitation は同じ尺度にしない。
- 日本語版の尺度 ID は `hara-wfes-j-18`。渡井らの WFCS-J と同じく、翻訳版は独立レコード。英語原版が未登録なので `parentScaleId` は空。`versionType` は `translated`。表示名は「ワーク・ファミリー・エンリッチメント尺度日本語版（Carlson系）」。18項目・6因子・各3。5件法（1＝全くあてはまらない～5＝全くそのとおりである）。研究1の下位 α は .85、.89、.93、.90、.89、.91。18項目全体は表1注の .93。方法節の Cronback は直さない。`usagePermission` は `unknown`。許可メールは日本語版の作成であり、第三者の無条件利用ではない。`itemPublicationStatus` は `not-published`。`doi` は空。JaLC の DOI は Crossref にない。`sourceUrl` は J-STAGE の論文ページ。検証論文と研究2は使用研究にしない。
- FSSB-SF の使用研究は Zhao ら（2024）、DOI `10.3389/fpsyg.2024.1339899`。フル4項目。5件法は旗艦と同じ。全標本の α=0.827（N=279）。世代別の α は残し、一つに寄せない。開発者は著者に含まれない。旗艦の5件法と日本語は変えない。Komlenac ら（2022、DOI `10.3390/ijerph19095769`）は、4項目とこの標本の α が読めるが、今回の使用研究は1件なので登録しない。品質上の却下ではない。
- 前回までの HOLD は変更しない。`app.js` は変えない。

## 2026-11-07: FSSB-SF は4項目の原版として登録する。14項目版と改変版は混ぜない。EmpRes の追加使用は ω のまま

- セマンティック版は v0.124.0。概念は144から145。尺度は196から197。使用研究は237から239。選択ガイドは80から81。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。FSSB-SF の `itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 ID は `family-supportive-supervisor-behaviors`（家族支援的上司行動）。尺度 ID は `hammer-fssb-sf-4`。表示略称は FSSB-SF。原典は Hammer, Kossek, Bodner, & Crain（2013）、DOI `10.1037/a0032612`。Journal of Occupational Health Psychology, 18(3), 285–296。`sourceUrl` は DOI のみ。4項目・超一次元。各次元（emotional support、instrumental support、role modeling、creative work-family management）から1項目。5件法（1＝strongly disagree～5＝strongly agree）。旗艦の係数αは Study 1 の .823 と Study 2 の .88。採点（合計か平均か）は書かない。
- `versionType` は `original`。短縮だが、この論文自体が FSSB-SF の開発である。`parentScaleId` は空。Hammer ら（2009）の FSSB-14 は未登録なので、推測でリンクしない。`usagePermission` は `unknown`。APA の VOR PDF は未開封。数値は PMC 著者原稿（PMC3863646）と二次の OA 使用研究の方法節。出版版で値が違う可能性は notes に書く。PMC の URL は保存しない。`itemPublicationStatus` を `source-open` にすると画面が「原著で公開」になり、リンク先は未開封の VOR になる。転載しない方針に合わせ、`not-published` とする。
- `relatedConcepts` は存在する `work-family-conflict` だけ。一般的な上司支援は未登録なので入れない。相手側への逆リンクは足さない。関係レコードは追加しない。日本語は `unconfirmed`。Kawasumi ら（J UOEH 2026）は日本語の14項目版なので、SF の日本語根拠にしない。
- 使用研究は Escribano（2022）、DOI `10.3389/fpsyg.2022.1026352`。フル4項目。5件法は旗艦と同じ。この標本の α=.91。チリの民間銀行。部下205名、上司84名の対応。開発者は著者に含まれない。Luo ら（2022、DOI `10.3389/fpsyg.2022.992458`）の3項目・6件法、Yang ら（2023、DOI `10.3389/fpsyg.2023.1079201`）の7件法は、この4項目版の使用研究にしない。
- EmpRes の使用研究は Caniëls（2023）、DOI `10.3389/fpsyg.2022.1066909`。巻は13、公開は 2023-01-09。Näswall et al.（2019）の9項目を明示。オランダのリーダー—フォロワー dyad、最終146組。信頼性は McDonald の ω=0.80。α に書き換えない。回答形式の再記述はないので、旗艦の7件法は変えない。心理測定根拠の `verifiedAt` は 2026-11-05 のまま。JMP 2019 の表の係数は旗艦にしない。
- FSSB-14 本体、Kawasumi の14項目日本語、ELS（Brotheridge）、AILS、SNAIL、前回までの HOLD は変更しない。`app.js` は変えない。

## 2026-11-06: SLAW-3 は LAWS-16 の項目削除版にしない。PELS は LEB-10 と別尺度。GAAIS の使用は Bergdahl らの Study 2 だけ

- セマンティック版は v0.123.0。概念は144のまま。尺度は194から196。使用研究は236から237。選択ガイドは80のまま。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。機能用とデータ用で版を分けない。
- SLAW-3 の尺度 ID は `ayase-slaw-3`。既存概念 `workplace-loneliness` に足す。新概念は作らない。原典は Ayase ほか、DOI `10.1093/joccuh/uiaf068`。Journal of Occupational Health, 68(1), uiaf068。オンラインは 2025-11-27、印刷は 2026-01-06。登録年は印刷年。3項目・単一次元。5件法（1＝Never～5＝Often/Almost always）。α=.91。分析標本は1,228名。`parentScaleId` は空。`versionType` は `original`。LAWS-16 から項目を抜いた短縮版ではない。一般的孤独感の3項目尺度に職場の文脈を足した短い代替である。その旨は notes と選択ガイドに書く。同じ論文の SLAW-1 は登録しない。`usagePermission` は `unknown`。論文は CC BY 4.0 だが、尺度の利用許諾の明記はない。原著者の許諾は、元の3項目を改めるためのもので、利用条件にはしない。`itemPublicationStatus` は `source-open`。方法節と Table 2 に項目がある。転載しない。実施言語の明記はないので、日本語は `unconfirmed`。Table 2 の Total 平均 7.82 は項目平均の和と一致する。合計とは断定しない。同じ論文が基準として使った LAWS は、`wright-laws-16` の使用研究に足さない。
- PELS の尺度 ID は `schermuly-pels-24`。既存概念 `empowering-leadership` に足す。原典は Schermuly, Algner, & Lorenz（2025）、DOI `10.3389/fpsyg.2025.1539085`。24項目・6次元×4。7件法。Study 2 の全体 α は t1 0.96、t2 0.97。ωt も同じ。Study 1 の全体 α は書かない。Table 1 の sense making の α は印刷の 89/0.95 のまま残し、0.89 に直さない。Ahearne の LEB-10 と Arnold の ELQ とは別尺度。`usagePermission` は `unknown`。`itemPublicationStatus` は `source-open`。Table 1 は転載しない。Study 2 の実施国は断定しない。`psychometricEvidence` は1件にまとめる。複数件に分けると、使用研究が空の尺度の画面が「複数環境・日本語での検証根拠あり」になる。
- GAAIS の使用研究は Bergdahl ら（2023）、DOI `10.1016/j.tele.2023.102013` の Study 2 だけ。フル20項目。7件法と、合計したうえで 1–7 に戻す採点は adaptation。旗艦の5件法と項目平均は変えない。ω は T1 が肯定 0.92、否定 0.88、T2 が肯定 0.93、否定 0.88。T1 N=1,226、T2 N=828。同じ論文の Study 1（短縮8項目）はこの使用研究にしない。Study 1 がフィンランド語と書いたことを、Study 2 の言語には転用しない。Schepman と Rodway は著者に含まれない。`url` は DOI のみ。大学リポジトリの URL は保存しない。
- 選択ガイドは、既存の2概念に choice を1つずつ足す。ガイドの件数は増えない。`app.js` は変えない。前回までの HOLD は変更しない。

## 2026-11-05: 従業員レジリエンスの旗艦は2015年技術報告。JMP の DOI は併記のみ

- セマンティック版は v0.122.0。概念は143から144。尺度は193から194。使用研究は234から236。選択ガイドは79から80。関係は16のまま。開発論文と技術報告は `usageStudies` に入れない。項目本文は空。EmpRes の `itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 ID は `employee-resilience`（従業員レジリエンス）。尺度 ID は `naswall-empres-9`。旗艦の数値は Näswall, Kuntz, & Malinen（2015）の技術報告のみ。Resilient Organisations Research Report 2015/04。ISSN 1178-7279。DOI はない。`sourceUrl` は Resilient Organisations の公式 PDF。ResearchGate と第三者 PDF は使わない。表紙の題は Measurement Properties。引用指定は Technical Report。登録の題名は引用指定に合わせる。表紙の題は notes に残し、一方に寄せない。
- 9項目・単一因子。旗艦の回答形式は方法節の7件法（1＝Never～7＝Almost always）。導入の Never～Always では置き換えない。本文の分散54%と Table 2、表の 54.07 と Table 1、固有値 4.87 は両方残す。α は .91。有効 N は listwise 後の295（送付363、回答302）。採点（合計か平均か）は書かない。
- 査読版 Näswall, Malinen, Kuntz, & Hodliffe（2019）、DOI `10.1108/jmp-02-2018-0102` は、概念の `references` と尺度の notes に置く。Crossref の書誌は一致する。表のαとNは未確認なので、旗艦のαとNにしない。`doi` と `sourceUrl` にはしない。2013年の初版（Research Report 2013/06）は、項目とアンカーを直す前の版なので、同じレコードにしない。
- `usagePermission` は `research-use`。技術報告 2.2 は、引用と匿名化データの提供を求め、詳細は著者へ連絡するよう書く。既存列挙値は `unknown`、`open`、`research-use`、`permission-required`、`commercial`。有償の実施ライセンスではないので `commercial` にしない。条件の記載があるので `unknown` にしない。使用前の許可審査とは書いていないので、NAQ 型の `permission-required`（画面は「申請が必要」）にはしない。無条件の公開でもないので `open` にしない。残る `research-use`（画面は「研究利用可」）に、引用と匿名化データの依頼を `usagePermissionNote` で書く。学術は無料・商業は事前許諾、とは技術報告が書いていない。その違いは notes に残す。新しい列挙値は作らない。
- 技術報告の表に項目がある。アトラスには転載しない。`itemPublicationStatus` を `source-open` にすると画面が「原著で公開」になる。項目本文を画面に出さない指定に合わせ、`not-published` とする。
- `relatedConcepts` は存在する `psychological-capital`、`work-engagement`、`thriving-at-work`、`burnout`。相手側への逆リンクは足さない。関係レコードは追加しない。日本語は `unconfirmed`。大会抄録のみの日本語は根拠にしない。
- 使用研究は Mao ら（2022）、DOI `10.3389/fpsyg.2022.901085`。9項目。5件法の同意は旗艦の頻度7件法からの adaptation。この標本の α は 0.949。女性224と男性640の合計は最終884と一致しない。開発者は著者に含まれない。
- DUBS の使用研究は van den Berg と Beute（2021）、DOI `10.1016/j.jenvp.2021.101641`。6項目。1＝never～7＝always。6項目の平均。α=.91 は3波の平均。N=40。旗艦の 0–6 は変えない。心理測定根拠の `verifiedAt` は 2026-11-03 のまま。
- FSSB-SF、FSSB-14／FSSB-J、EmpRes の日本語、JMP 2019 の表の係数、Ojică 2022、Spanouli、WCS のポルトガル語検証、Fatemi らの EWWS、DUBS の3項目抜粋、ELS、テクノストレスの原典、MQQS は変更しない。`app.js` は変えない。

## 2026-11-03: 職場の退屈は DUBS。BITS-8 の使用研究は Ma と Xie

- セマンティック版は v0.120.0。概念は141から142。尺度は191から192。使用研究は231から232。選択ガイドは77から78。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。DUBS の `itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 ID は `workplace-boredom`（職場の退屈）。尺度 ID は `reijseger-dubs-6`。原典は Reijseger ほか（2013）、DOI `10.1080/10615806.2012.720676`。Anxiety, Stress & Coping, 26(5), 508–525。登録年は印刷年。オンラインは 2012-09-21。確認した全文は出版社配信の accepted author version で、印刷頁の組版ではない。6項目・単一因子。初期8項目は登録しない。旗艦の回答形式は Sample 1 の7件法。Sample 2 と Sample 3 の5件法で置き換えない。Sample 1 の6項目の α は .80。Table 2 の対角 .87 は標準化得点。`usagePermission` は `unknown`。`relatedConcepts` は存在する `burnout`、`work-engagement`、`job-satisfaction`、`quiet-quitting`。相手側への逆リンクは足さない。
- 日本語は `validated`。Kawada ほか（2022）、DOI `10.1002/1348-9585.12354`。6項目は Table 5 が原典の残した項目と一致する。方法節の落ち着かなさは表に寄せない。Appendix S1 は開いていない。開発者 Schaufeli は共著者なので使用研究にしない。第4波の年は本文のまま残す。
- BITS-8 の使用研究は Ma と Xie（2024）、DOI `10.3390/bs14070600`。8項目。中国語。5件法。アンカーは書かない。この標本の α は 0.88。N=285。72.83% は 335/460。開発者は著者に含まれない。旗艦の5件法は変えない。
- EWWS の使用研究は、抄録または項目数・回答形式・αが本文にないため登録しない。Gahrmann と Klumb（2024）、FSSB-SF、ELS、AILS、SNAIL、AISES、MAILS 短縮版、K-AAAW、GAAIS Atalla 2024、ATAI 日本語版は変更しない。`app.js` は変えない。

## 2026-11-02: 職場のエウダイモニック・ウェルビーイングは EWWS。GAAIS と AIAS-21 に同じ論文の使用研究を足す

- セマンティック版は v0.119.0。概念は140から141。尺度は190から191。使用研究は229から231。選択ガイドは76から77。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。EWWS の `itemPublicationStatus` は `source-open`。機能用とデータ用で版を分けない。
- 概念 ID は `eudaimonic-workplace-well-being`（職場のエウダイモニック・ウェルビーイング）。尺度 ID は `bartels-ewws-8`。原典は Bartels, Peterson, & Reina（2019）、DOI `10.1371/journal.pone.0215957`。PLOS ONE, 14(4), e0215957。2019-04-25。CC BY 4.0。8項目。対人4、個人内4。5件法。検証標本の係数αは全体 .87–.90、個人内 .83–.85、対人 .87–.93。探索的因子分析の r はαにしない。採点（合計か平均か）は書かない。`usagePermission` は `unknown`。`relatedConcepts` は存在する `job-satisfaction`、`work-engagement`、`meaningful-work`、`thriving-at-work`。相手側への逆リンクは足さない。
- GAAIS と AIAS-21 の使用研究は同じ Zeng ら（2026）、DOI `10.3389/fpubh.2026.1918134`。GAAIS は20項目（肯定12、否定8）。AIAS-21 は21項目。開発者は著者に含まれない。旗艦の採点と回答形式は変えない。GAAIS の項目番号1–12／13–20は、この論文の割り当てとして残し、原典の番号とは同一視しない。AIAS-21 の理論範囲21–147は、原典の最大136に置き換えない。
- BITS-8 の Gahrmann と Klumb（2024）は、不合理タスクのαの数値が本文抽出で確認できないため登録しない。MAILS、AILS、SNAIL、ATAI 日本語版、テクノストレス、EmpRes、AISES、K-AAAW、GAAIS の Atalla と Rózsa、CS-12 日本語、LMWB、GWQ-12 は変更しない。`app.js` は変えない。

## 2026-11-01: 不当なタスクは BITS-8。ATAI と AIAS-21 に使用研究を1件ずつ足す

- セマンティック版は v0.118.0。概念は139から140。尺度は189から190。使用研究は227から229。選択ガイドは75から76。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。BITS-8 の `itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 ID は `illegitimate-tasks`（不当なタスク）。尺度 ID は `semmer-bits-8`。原典は Semmer, Tschan, Meier, Facchin, & Jacobshagen（2010）、DOI `10.1111/j.1464-0597.2009.00416.x`。Crossref の container-title は Applied Psychology。誌名の柱は Applied Psychology: An International Review。オンラインは 2009-12-18、印刷は 2010-01。登録年は印刷年。8項目。不必要なタスク4、不合理なタスク4。旗艦の回答形式は Study 1 の5件法。Study 2 の7件法で置き換えない。全体 α は .83 と .88。下位尺度の α は書かない。Table 1 の平均 2.16 は 1–5 の範囲にある。平均採点とは断定しない。初期の9項目版は登録しない。`usagePermission` は `unknown`。ライセンスは Wiley の vor 条件。`relatedConcepts` は存在する `organizational-justice`、`role-ambiguity-role-conflict`、`workplace-deviance`、`psychological-contract-breach`。相手側への逆リンクは足さない。
- ATAI の使用研究は Sáez-Velasco ら（2025）、DOI `10.3390/su17073096`。5項目、11件法、項目割当は原版と一致する。本文は Fear を rejection と呼ぶ。この標本の α は受容 0.614、拒否 0.693。N=23。開発者は著者に含まれない。旗艦の項目割当と11件法は変えない。
- AIAS-21 の使用研究は Liu ら（2025）、DOI `10.1186/s12912-025-04142-1`。21項目、7件法、合計点、この標本の全体 α は 0.98。有効450名。方法節の原典年（2023）と引用文献（2022）、および AI構成 α の引用 0.916 と原典記録 .961 の食い違いは残す。0.916 はこの標本の α にしない。開発者の Wang, Y.-Y. と Wang, Y.-S. は著者に含まれない。同じ論文の GAAIS は15項目なので、登録済み20項目の使用研究にしない。旗艦の合計採点と規準値は変えない。
- MAILS の独立した使用研究、GWQ-12 の使用研究、CS-12 の日本語版、AILS、SNAIL、MAILS 短縮版、ATAI 日本語版、テクノストレス、EmpRes、AISES、K-AAAW は変更しない。LMWB は CFA の df が10項目と両立しないため登録しない。`app.js` は変えない。

## 2026-10-31: MAILS は AIリテラシー。AIAS-4 と AIAS-21 に使用研究を1件ずつ足す

- セマンティック版は v0.117.0。概念は138から139。尺度は188から189。使用研究は225から227。選択ガイドは74から75。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。MAILS の `itemPublicationStatus` は GAAIS・AIAS-21 と同じ `not-published`。機能用とデータ用で版を分けない。
- 概念 ID は `ai-literacy`（AIリテラシー）。尺度 ID は `carolus-mails-34`。原典は Carolus ほか（2023）、DOI `10.1016/j.chbah.2023.100014`。34項目を一つの合計にしない。二次因子 AI literacy は18項目。Create AI は別構成概念。AI Self-efficacy と AI Self-competency は心理的メタ能力。AI Ethics の α は出版版が「= 75」と印刷しているので、0.75 には補わない。`usagePermission` は `unknown`。論文は CC BY-NC-ND 4.0 だが、尺度の利用許諾の明記はない。`attitudes-toward-ai` にだけ逆リンクと caution を足す。`technology-readiness` への逆リンクは足さない。
- AIAS-4 の使用研究は Arslan ら（2026）、DOI `10.1186/s12889-026-28997-4`。トルコ語版の使用で、検証研究ではない。開発者 Grassini は著者に含まれない。旗艦の採点と回答形式は変えない。
- AIAS-21 の使用研究は Russo ら（2025）、DOI `10.3389/fpsyg.2025.1559457`。イタリア語のバックトランスレーション。検証研究ではない。開発者は著者に含まれない。合計か平均かは本文にないので断定しない。旗艦の合計採点は変えない。
- AILS（Wang, Rau, & Yuan, 2023）は出版社本文が取れないため登録しない。SNAIL、短縮版 MAILS、既存 HOLD は変更しない。`app.js` は変えない。

## 2026-10-31: AAAW は職場でのAI適用への態度。DAI は AI依存。どちらも注記付きで登録する

- セマンティック版は v0.116.0。概念は136から138。尺度は186から188。使用研究は225のまま。選択ガイドは72から74。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空。`itemPublicationStatus` は GAAIS・AIAS-21 と同じ `not-published`。機能用とデータ用で版を分けない。
- AAAW は既存の `attitudes-toward-ai` に入れない。概念 ID は `attitudes-toward-ai-at-work`。尺度 ID は `park-woo-kim-aaaw-25`。原典の定義は、職場での AI 適用に対する労働者の多面的態度である。プレプリントは、一般人口向けの既存尺度では職場を捉えきれないとし、Schepman & Rodway（2020）の GAAIS を一般的態度の尺度として併記する。Study 3 は GAAIS を併存尺度として使う。分野は「組織行動・人的資源」。GAAIS・ATAI・AIAS-4・AIAS-21・TAI・DAI とは合算しない。`attitudes-toward-ai` と `ai-anxiety` の `relatedConcepts` と caution、および GAAIS・ATAI・AIAS-4・AIAS-21・TAI の採点に、合算しない旨を足す。`technology-readiness` への逆リンクは足さない。
- AAAW の数値は PsyArXiv（DOI `10.31234/osf.io/sxdp9`）の本文と表。出版版 DOI `10.1111/joop.12502` は Crossref で書誌が一致してから `doi` と `sourceUrl` に使う。出版版の本文は未確認。notes に、数値はプレプリントの値で、出版版で項目や値が変わっている可能性がある、と書く。本文の信頼性 .84–.90 と、Table 3 の adaptability .91 は両方残し、一方に寄せない。各次元の項目数は Table 1 を数えた値。合計か平均かは書かない。
- DAI は新概念 `ai-dependence`（AI依存）。尺度 ID は `morales-garcia-dai-5`。表示略称は DAI。抄録の DIA は同じ尺度。AI不安と AI への態度とは別概念で、`relatedConcepts` を相互に足す。notes に、開発標本はペルーの医学生で、組織や消費者の場面での妥当性は未検証、と書く。中間アンカーと採点式は本文にないので書かない。本文の「α and ω = 87」は、Table 3 の 0.87 を採る。
- 韓国語の K-AAAW（抄録上27項目）は本文未確認のため登録しない。SNAIL、AISES、既存 HOLD は変更しない。`app.js` は変えない。

## 2026-10-17: BAT-12 を短縮版として足す。PLB-22 の使用研究は Meng ら。BAT-23 の使用研究は Brulin ら

- セマンティック版は v0.100.0。概念は128のまま。尺度は174から175。使用研究は197から199。選択ガイドは64のまま。関係は16のまま。開発論文は `usageStudies` に入れない。BAT-12 の項目本文は空、`itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 新概念は作らない。尺度 ID は `hadzibajramovic-bat-12`（BAT-12）。既存概念 `burnout` に足す。親は `schaufeli-bat-23`。`versionType` は既存の正式短縮版と同じ `short`。`parentScaleId` は `schaufeli-bat-23`。原典は Hadžibajramović, E., Schaufeli, W., & De Witte, H.（2022）, BMC Public Health, 22, 560。DOI は `10.1186/s12889-022-12946-y`。公開は 2022-03-22。CC BY 4.0。`sourceUrl` は https://doi.org/10.1186/s12889-022-12946-y のみ。著者の名は根拠メモがイニシャルのため、フルネームは補わない。
- `itemCount` は12。4下位尺度×3（疲弊、心的距離、認知的障害、情緒的障害）。心的距離・認知的障害・情緒的障害は BAT15 の段階で各3項目。疲弊は6項目から3項目。BAT15 は別尺度にしない。5件法の頻度（1＝never～5＝always）は BAT-23 と同じ。4下位尺度は単一のバーンアウト得点に合成できる。Rasch 上は、下位尺度内の局所依存を testlet で処理したあと適合する。標本はオランダとフランドル（ベルギー）の就業者代表標本（各 n=1500）。完全回答 n=2978（オランダ 1500、フランドル 1478）。原版オランダ語 BAT-23。Rasch 分析と項目内容分析・専門家判断。年齢・性別・国で DIF なし。
- 信頼性は α として書かない。根拠メモは α の報告がなく、Person Separation Index（PSI。α に類似）だけを記す。subsample 1（n=800）は12項目 .91、4 testlets .82。subsample 2（n=800）は12項目 .90、4 testlets .81。`psychometricEvidence` は1件。使用研究が空の尺度で測定根拠を分けると、カード要約が「複数環境・日本語での検証根拠あり」になる。
- `usagePermission` は `open`。BAT 公式サイトは無償・許諾不要・改変不可・Schaufeli et al.（2020）の引用。公式の英語質問票に短縮版項目の印があり、BAT-12 は公式配布物の一部。BAT-23 と同じ列挙値。新しい列挙値は作らない。短い `usagePermissionNote` も置く。項目本文は転載しない。逆転項目の番号は根拠メモに別記がないため記録しない。
- 日本語は `unconfirmed`。`japaneseEvidence` は空。Sakakibara ら（2020）の BAT-J は23項目版の検証なので、BAT-12 の日本語根拠にしない。未確認は106から107。検証済みレコードは23のまま。関連版は14のまま。
- 開発論文は `usageStudies` に入れない。使用研究は空。BAT4（Hadžibajramović et al. 2024、PLoS One）は登録しない。`burnout` の decisionGuide は変えない。BAT-23 の notes に、短縮版が別レコードである旨を足す。BAT-23 の項目数、回答形式、開発論文の α、利用条件、日本語根拠は変えない。
- `zhang-plb-22` に `usageStudies` を1件追加する。既存の Stynen & Semeijn（2023）は残す。Meng, W., Xu, Z., Abuliezi, Z., Lyu, Y., & Zhang, Q.（2023）, Frontiers in Psychology, 14, 1052732。DOI `10.3389/fpsyg.2023.1052732`（epub 2023-04-06、CC BY 4.0）。Zhang ら（2015）の22項目。5次元（SO 5、UI 5、RF 4、DC 4、CA 4）を本文が明記。中国本土の複数企業。2時点（1か月間隔）。最終 60チーム・メンバー254名（有効率82.70%）。PLB はチームメンバーが上司を評定（T1）。中国語（Brislin 1980 の翻訳・逆翻訳）。5件法の同意（1＝strongly disagree～5＝strongly agree）。原版の頻度形式からの変更は adaptation に書き、旗艦の `responseFormat` は変えない。α=.94。倫理承認は East China Normal University（HR2-1110-2020）。`url` は DOI、`fullTextUrl` は Frontiers の出版社ページ。中国語使用を日本語の `usage-example` にしない。
- `schaufeli-bat-23` に `usageStudies` を1件追加する。それまで空。Brulin, Wilczek, Ekberg, Lidwall, De Beer, Hadzibajramovic, Landstad, & Nyberg（2025）, BMJ Open, 15(4), e090966。DOI `10.1136/bmjopen-2024-090966`（epub 2025-04-10、CC BY-NC 4.0）。BAT-23 の23項目すべて（疲弊8、心的距離5、情緒的障害5、認知的障害5）。5件法（1＝never～5＝always）。下位尺度と全体の平均得点。赤カットオフ（全体 ≥3.02、Schaufeli et al. 2023）は adaptation に書く。旗艦の採点（開発論文では臨床カットオフ未確立）は変えない。α は全体 .95、疲弊 .92、心的距離 .84、情緒的障害 .90、認知的障害 .85（Table 2）。LOHHCS。医師の代表標本6699名に招待。ベースライン回答2761名（41.3%）。両時点回答1575名。実施言語は本文に明記がない。スウェーデンの調査であることをもって言語を書かない。共著に De Beer と Hadzibajramovic がいるが開発論文ではない。`url` は DOI、`fullTextUrl` は BMJ Open の出版社ページ。
- 登録版そのものが3・4項目の尺度は29のまま（BAT-12 は12項目）。使用研究側の3・4項目は27のまま（Meng らは22項目。Brulin らは23項目）。
- 見送り。PCQ-24 の Su & Hahn（2023、Behav Sci 13:981）は、例示項目が原典と異なり、本研究の PCQ の α を本文から確認できない。KSS-7 の Al-Rjoub & Mrayyan（2024）は、α .78 が本研究の値ではなく、回答形式の表記も誤記。どちらもデータに入れない。
- CSR-17、Aad-3、UTAUT-SI／FC、P–O fit-3、RC-3、Price Consciousness 5、Brand Affect 3／OBE-4 の日本語、Mitchell–Ambrose 5、CX Scale 18 の第2使用、Brand Hate-18 の使用、Frontiers 2020 の JIS、LEB-10 の Khan（2025）、Voice-6 の Chen（2023）、PSI-18、Nagano 2024 日本語版 LAWS、Matsuo WORK 2024 は HOLD のまま変更しない。

## 2026-10-17: BAT-23 の利用条件文を詳細に出す

- セマンティック版は v0.99.0。概念128、尺度174、使用研究197、選択ガイド64、関係16。件数は変えない。`usagePermission` は `open` のまま。新しい列挙値は作らない。
- 2026-10-17 に https://burnoutassessmenttool.be/en/ を開いた。英語は “The BAT is non-proprietary and may be used free of charge without requesting permission from the authors. Please note, however, that the instrument should not be modified, and the following publication should be cited: Schaufeli, W. B., Desart, S., & De Witte, H. (2020).” である。https://burnoutassessmenttool.be/ のオランダ語も同趣旨（gratis、著者への許諾不要、instrument は改変しない、同じ文献を記す）。別の利用条件ページは、このトップの文言以外には確認していない。
- 表示文は「無償で利用可・事前許諾不要・項目の改変不可・出典の引用必須（BAT公式サイト記載）」。出典 URL は英語ページ。公式の “the instrument should not be modified” は尺度全体の改変不可で、項目文だけに限るとは書いていない。表示の「項目の改変不可」は、その公式文の範囲で項目を変えない、という意味で置く。商用の可否はページが述べていないので書かない。
- `license`、`usageNote`、`permissionNote` は他尺度にない。条件文は `notes` に追記する。`notes` は尺度項目欄の長文なので、利用条件セルには短い `usagePermissionNote` を出す。空の尺度ではセルの見た目は区分ラベルのまま。

## 2026-10-16: バーンアウトに BAT-23 を足す。TPS-7 の使用研究は Wang ら。PLB-22 の使用研究は Stynen と Semeijn

- セマンティック版は v0.98.0。概念は128のまま。尺度は173から174。使用研究は195から197。選択ガイドは63から64。関係は16のまま。開発論文と日本語の検証論文は `usageStudies` に入れない。BAT-23 の項目本文は空、`itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 新概念は作らない。尺度 ID は `schaufeli-bat-23`（BAT-23）。既存概念 `burnout` に足す。原典は Schaufeli, W. B., Desart, S., & De Witte, H.（2020）, International Journal of Environmental Research and Public Health, 17(24), 9495。DOI は `10.3390/ijerph17249495`。オンライン公開は 2020-12-18。CC BY 4.0。`sourceUrl` は https://doi.org/10.3390/ijerph17249495 のみ。著者名は依頼文のイニシャルのままにし、フルネームは補わない。
- `itemCount` は23。4次元は疲弊 exhaustion 8、心的距離 mental distance 5、認知的障害 cognitive impairment 5、情緒的障害 emotional impairment 5。5件法の頻度（1＝never, 2＝rarely, 3＝sometimes, 4＝often, 5＝always）。全項目が症状方向で、逆転項目は確認されない。`reverseItems` は空。二次因子モデルを採用し、総得点と4下位尺度得点を使える。臨床カットオフは本論文では確立されていない。フランドルの就業者 N=1,500（iVOX オンラインパネル、2017年春）を折半し EFA n=750 / CFA n=750。相関4因子と二次因子の適合は同等（CFI .95, TLI .94, RMSEA .06）。α は疲弊 .92、心的距離 .91、認知的障害 .92、情緒的障害 .90、BAT-C 合計 .95。BAT-S .90（心理的 .81、心身症的 .85）。MTMM は MBI-GS（UBOS）・OLBI との収束・弁別、UWES-3・DUWAS・DUBS との弁別。
- 二次症状 BAT-S（心理的愁訴5・心身症的愁訴5の10項目。合計 BAT 33項目）は別尺度にしない。notes に書く。抑うつ気分は BAT に含まれない。著者は 4DSQ の抑うつ下位尺度の併用を推奨する。`psychometricEvidence` は開発論文の1件。日本語の係数は `japaneseStatusNote` と `japaneseEvidence` に書き、検証論文を `usageStudies` に入れない。
- `usagePermission` は `open`。公式サイト https://burnoutassessmenttool.be/en/ は、BAT は non-proprietary で、著者への許諾請求なしに無償で使え、尺度は改変せず、Schaufeli, Desart, & De Witte（2020）を引用する、と記載する。既存列挙値は `unknown`、`open`、`research-use`、`permission-required`、`commercial`。`research-use` はこのアトラスでは学術は無料・商業は事前許諾（DUWAS、WAMI）なので、許諾不要という公式記載より狭い。`open`（掲載・利用可）が最も近い。改変不可と引用必須は notes に残す。新しい列挙値は作らない。項目本文は、CC BY でも本アトラスの直近の慣例どおり転載しない。
- 日本語は同じレコードの `validated`。別尺度レコードは作らない。Sakakibara, K., Shimazu, A., Toyama, H., & Schaufeli, W. B.（2020）, Frontiers in Psychology, 11, 1819。DOI `10.3389/fpsyg.2020.01819`。2020-08-11。CC BY 4.0。翻訳は KS・AS、バイリンガル心理学者が逆翻訳、Schaufeli が調整、認知面接を実施。インターネットモニター調査（2018年5月）の分析対象 N=982（フルタイム・64歳未満、平均年齢39.8、男性51.0%、ホワイトカラー83.2%）。1か月後再検査 485名（招待498）。BAT-JC 23項目・BAT-JS 10項目、同じ5件法。α は BAT-JC .96（疲弊 .93、心的距離 .86、情緒的障害 .91、認知的障害 .93）、BAT-JS .92（心理的苦痛 .89、心身症的 .87）。再検査信頼性は BAT-JC .64、BAT-JS .71。bifactor ESEM が最良（BAT-JC: CFI .98, TLI .96, RMSEA .04。ECV .70）。二次因子 CFA は CFI .93, TLI .92, RMSEA .06。日本語版 MBI-GS と収束、UWES・DUWAS と弁別（AVE > 相関の二乗）。原典と日本語版で下位尺度の項目番号の並び表記が異なるため、項目番号で下位尺度を対応づけない。
- `burnout` に decisionGuide はなかった。MBI-GS（3次元、比較可能性、ライセンス）と BAT-23（4症状、総得点、無償、日本語検証あり）の2択を新設する。caution に、UWES と DUWAS は別概念、BAT-S は未登録、抑うつは 4DSQ を併用、臨床カットオフは未確立、項目番号で下位尺度を対応づけない、と書く。選択ガイドは63から64。既存概念への逆リンクは足さない。関係レコードは追加しない。
- 日本語の検証済みレコードは22から23。関連版は14のまま。未確認は106のまま（追加尺度は `validated`）。登録版そのものが3・4項目の尺度は29のまま。使用研究側の3・4項目は27のまま（追加した使用研究は7項目と22項目）。
- `edmondson-tps-7` に `usageStudies` を1件追加する。Wang, Y., Chen, Y., & Zhu, Y.（2021）, Frontiers in Psychology, 11, 598090。DOI `10.3389/fpsyg.2020.598090`（2021-01-12 公開、CC BY 4.0）。登録年は依頼文の2021。Edmondson（1999）の一次元7項目をすべて使用。中国南部の企業。リーダー81名とその直属部下342名の3時点。心理的安全性は第2時点（第1時点の2〜3か月後）に部下が回答し、チームに集約せず個人レベルで分析。英語尺度を標準的な翻訳・逆翻訳で中国語化。全尺度5件法（1＝全くそう思わない～5＝とてもそう思う）。原版7件法からの変更は adaptation に書き、旗艦の `responseFormat` は変えない。α=.78。研究内容は、リーダーの心理的資本から心理的安全性（部分媒介）を経て従業員の革新的行動、成長欲求強度が調整。
- `zhang-plb-22` に `usageStudies` を1件追加する。Stynen, D., & Semeijn, J.（2023）, Frontiers in Psychology, 14, 1148822。DOI `10.3389/fpsyg.2023.1148822`（2023-11-24 公開、CC BY 4.0）。Zhang ら（2015）の22項目すべてを T0 で使用し、従業員が上司を評定。オランダの11組織（ケア・福祉、運輸、メディア、教育、製造、建設）。便宜的サンプリング。T0 は 2021年3月末、T1 はその6か月後。両時点完答 N=287（平均年齢47歳、男性55%）。5件法の同意尺度（1＝全くそう思わない～5＝とてもそう思う）。原版の頻度形式からの変更は adaptation に書き、旗艦の `responseFormat` は変えない。α=.94。CFA は22項目を7パーセル。施行言語は本文に明記がないため、言語欄には未記載と書き、オランダ語とは推測しない。PLB は T1 の職務満足・キャリア満足・生活満足と正の関連。職の不安定感が職務満足とキャリア満足との関係を部分媒介。生活満足の媒介までは書かない。
- 編集前の `data.js` 検索で、BAT、Burnout Assessment Tool、DOI `10.3390/ijerph17249495`、`10.3389/fpsyg.2020.01819`、`10.3389/fpsyg.2020.598090`、`10.3389/fpsyg.2023.1148822`、Stynen、Sakakibara は、追加対象の尺度・使用研究としては未登録だった。WorkBAT はワーカホリズム notes の未登録尺度であり、BAT-23 とは別なので追加しない。
- 観光ドメイン（MTE-24、DES-15、4E-16、PA-12、ESS-10、SUS-TAS-44、RETS-12、RETS-JP-11、Tourism NS-21）は変更しない。CSR-17 の使用研究、Aad-3 の使用研究、UTAUT-SI／FC の使用研究、P–O fit-3 の使用研究、RC-3 の使用研究、Price Consciousness 5、Brand Affect 3／OBE-4 の日本語、Mitchell–Ambrose 5、CX Scale 18 の二件目使用研究、Brand Hate-18 の使用研究、Frontiers 2020 の JIS、LEB-10 の Khan（2025）、Voice-6 の Chen（2023）、PSI-18、Nagano 2024 日本語版 LAWS、Matsuo WORK 2024 は HOLD のまま変更しない。

## 2026-10-15: 心理的安全性の旗艦は Edmondson TPS-7。知識共有は Lee KSS-7。EH-9 の日本語は Matsuo ら

- セマンティック版は v0.96.0。概念は119から120、尺度は162から164。使用研究は195のまま。選択ガイドは53から55。関係は16のまま。開発論文と日本語の検証論文は `usageStudies` に入れない。項目本文は空、`itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 尺度 ID は `edmondson-tps-7`（TPS-7）。既存概念 `psychological-safety` に足す。原典は Edmondson（1999）, Administrative Science Quarterly, 44(2), 350–383。DOI は `10.2307/2666999`。`sourceUrl` は https://doi.org/10.2307/2666999 のみ。Crossref の当該レコードに、この DOI 以外の別名はなかったので、別名は書かない。MIT 授業用 PDF の URL は `sourceUrl` にしない。notes に「著者公開相当の授業用PDFで Table 2 を確認」とだけ書く。
- `itemCount` は7、単一次元。7件法（1＝not at all～7＝strongly agree）。この回答形式は Matsuo ら（2024）が原典の回答形式として明記した記述と、原典 Table 2 の平均 5.25（SD=1.03）と整合する。旗艦 α は Table 2 対角の .82（N=51 teams / 427 members）。逆転は原典と Matsuo が明示する3項目。項目番号は Matsuo Table 2 / Appendix の 1, 3, 5。項目本文は転載しない。`usagePermission` は `unknown`。`versionType` は `original`。`recordStatus` は `verified-metadata`。`psychometricEvidence` は1件。`usageStudies` は空。
- 日本語は `validated`。Matsuo, Tsujita, Kita, Ayaya, & Kumagaya（2024）, Management and Labour Studies, 49(3), 375–388。DOI `10.1177/0258042X231191871`。Online First 2023-10-02。印刷年は2024。CC BY-NC 4.0。原著者許可・翻訳・逆翻訳。12組織・就業者893名（EFA/CFAは半数分割）。CFA 1因子 CFI=0.95、SRMR=0.044、RMSEA=0.089。α=0.82。日本語アンカーは Appendix の「まったくあてはまらない～非常にあてはまる」。verifiedAt は 2026-10-15。
- decisionGuide は既存概念に1件足す。旗艦は TPS-7。Liang 系、Ochiai & Otsuka（2021）の別系統、根拠未確認の PSI-18、Plouffe らの30項目 Psychological Safety Inventory は旗艦にしない。先行レコード `edmondson-team-psychological-safety-scale` の4項目使用と Ochiai & Otsuka（2022）は移さない。`relatedConcepts` は変えない。2026-10-07 の判断どおり、既存概念への逆リンクは足さない。
- 概念 ID は `knowledge-sharing`（知識共有 / Knowledge Sharing）。尺度 ID は `lee-knowledge-sharing-7`（KSS-7）。原典は Jae-Nam Lee（2001）, Information & Management, 38(5), 323–335。DOI は `10.1016/S0378-7206(00)00074-4`。`sourceUrl` は DOI のみ。7項目（明示的4＋暗黙的／implicit 3）。5件法 Likert（1＝strongly disagree～5＝strongly agree）。旗艦αは Table 2 の Explicit .901、Implicit .758。全体7項目の単一αは原典にないため記さない。原文脈は韓国公共部門195組織の IS アウトソーシング。職場チーム内への転用は adaptation。`usagePermission` は `unknown`。`usageStudies` は空。項目本文は空。
- KSS-7 の日本語も同じ Matsuo ら（2024）で `validated`。日本語7項目。原典の「we and our service provider」をチーム内の「私たちは…互いに共有している」へ文脈適応した点を japaneseStatusNote に書く。5件法。CFA は2因子がやや良い（CFI=0.95, SRMR=0.041, RMSEA=0.097）。下位αは Explicit .74 / Implicit .77（Matsuo Table 2）。N=893 の半数分割。検証論文は使用研究に入れない。
- `relatedConcepts` は存在する `knowledge-hiding`、`psychological-safety`、`humble-leadership`、`absorptive-capacity` だけにする。相手側への逆リンクは足さない。関係レコードは追加しない。decisionGuide で KH-12 と、アウトソーシング原典と職場適応の違いを分ける。
- `owens-expressed-humility-9` の `japaneseVersionStatus` を `unconfirmed` から `validated` にする。同じ Matsuo ら（2024）。フル9項目・3因子（Willingness / Appreciation / Teachability）。日本語は7件法（1＝全く同意しない～7＝強く同意する）。原典5件法からの件数変更は japaneseStatusNote に書き、旗艦の `responseFormat` は変えない。CFA 3因子は CFI=0.99、SRMR=0.026、RMSEA=0.054（1因子より良い）。下位αは Willingness .73、Appreciation .88、Teachability .89（Matsuo Table 2）。全体9項目の単一αはこの表にないため記さない。回答者はフォロワーのみ。EHS 分析用半数は n_a=367 / n_b=368。原著者許可・翻訳・逆翻訳。検証論文は使用研究に入れない。既存の Qian ら（2018）と Zou & Chen（2022）は残す。WORK 誌の Matsuo ら（2024、DOI 10.3233/WOR-230197）は同一データ系列の一部（Sample A+B）の再分析のため、独立の `usageStudies` に入れない。notes に「同一データ系列のため見送り」と書く。
- 日本語の検証済みレコードは18から21。未確認は100から99。使用例は17のまま。登録版そのものが3・4項目の尺度は29のまま。使用研究側の3・4項目は27のまま。
- PSI-18、Plouffe PSI-30、Ayase 2026 LAWS、Nagano 2024 LAWS 抄録、CSR-17、Aad-3、UTAUT-SI／FC、P–O fit-3、RC-3、Price Consciousness 5、Brand Affect 3／OBE-4 の日本語、Mitchell–Ambrose 5、CX18 の第2使用、Frontiers 2020 の JIS、LEB-10 の Khan、Voice-6 の Chen、項目本文、ResearchGate 等のミラー URL は HOLD のまま変更しない。

## 2026-10-14: パラドキシカル・リーダーシップは PLB-22。CSE-3 の使用研究は Tu ら。WAMI-10 の使用研究は Letona-Ibañez ら

- セマンティック版は v0.95.0。概念は118から119、尺度は161から162。使用研究は193から195。選択ガイドは52から53。関係は16のまま。開発論文は `usageStudies` に入れない。PLB-22 の項目本文は空、`itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 ID は `paradoxical-leadership`（パラドキシカル・リーダーシップ / Paradoxical Leadership）。尺度 ID は `zhang-plb-22`（PLB-22）。原典は Zhang, Y., Waldman, D. A., Han, Y.-L., & Li, X.-B.（2015）, Academy of Management Journal, 58(2), 538–566。DOI は `10.5465/amj.2012.0995`。`sourceUrl` は https://doi.org/10.5465/amj.2012.0995 のみ。ResearchGate 等の第三者ホスト URL は保存しない。著者の名は根拠メモがイニシャルだけなので、フルネームは補わない。所属は Peking University、Arizona State University、Shanghai University of Finance and Economics、East China University of Science and Technology（Crossref と一致）。著者と所属の対応は根拠メモにないため書かない。`versionType` は `original`、`recordStatus` は `verified-metadata`。
- `itemCount` は22。26項目から Sample 2 の EFA で交差負荷4項目を削除。5次元は UI 5、SO 5、CA 4、RF 4、DC 4。5件法の頻度（0＝not at all～4＝a lot）。部下による直属上司の評定。Study 2 の leader behavior 尺度も 0～4 の5件法で、他の尺度は6件法。項目は両極を1文に含む double-barreled 設計（意図的）。順序を逆にした版との相関は r=.88。反射型の一次・二次因子（Jarvis et al. 2003）。二次因子モデルを採用。Study 2 は次元得点を平均して総合 PLB 得点。実施言語は中国語（脚注2、Brislin 1980 の翻訳・逆翻訳）。項目は英語で論文に掲載。`language` にはその両方を書く。
- 旗艦 α は Sample 5（N=478、中国の製造・サービス5社）の Table 5 対角 .94。各因子 α は .86 超。Sample 3 subsample 1 の .95 や、Study 2 の Table 7 上司（集計）レベル .94 で旗艦 α を置き換えない。Table 2（Sample 2, N=204）の Reliability は UI .87、SO .81、CA .84、RF .83、DC .78。Sample 3（N=193）の各次元 α は .84 超。Sample 4 Time 1（N=186）は DC .82、RF .85、UI .89、CA .88、SO .83。Time 2 の .84、.90、.91、.90、.85 は、Time 1 と同じ並びの続きとして記録する。Study 2（私企業6社、上司76・部下516）の次元 α は .80～.88。Table 7 対角は部下レベル .91、上司（集計）レベル .94。再検査は Time1–Time3（4週間後）相関 .69。二次因子の適合は Sample 3 が χ²(204)=399.00、CFI .97、SRMR .05、RMSEA .07、Sample 5 が χ²(204)=515.21、CFI .99、SRMR .04、RMSEA .06。Study 1 の5標本は 228、204、193、186/172/116、478。172 と 116 を時点に割り当てない。
- `psychometricEvidence` は1件にまとめる。2件以上に分けると、使用研究がない尺度のカード要約が「複数環境・日本語での検証根拠あり」になる。2026-10-11 以降の新規尺度と同じ扱い。
- Table 2 に項目文がある。AOM の著作物で、利用条件の明示は未確認。転載しない。`usagePermission` は `unknown`。PsycTESTS の Paradoxical Leader Behavior in People Management Scale（2015）は旗艦 DOI の代替にしない。DOI 番号は根拠メモにないため書かない。
- 両利きリーダーシップ（opening/closing）、paradox mindset、トップ層の戦略的パラドックス・リーダーシップ、行動的複雑性、managerial flexibility、取引型、家父長型は旗艦にしない。謙虚なリーダーシップ（EH-9）、LMX、変革型リーダーシップとは decisionGuide で分ける。`relatedConcepts` は存在する `humble-leadership`、`leader-member-exchange`、`transformational-leadership` だけにする。取引型と家父長型は概念として未登録なのでリンクにしない。2026-10-07 の判断どおり、既存概念への逆リンクは足さない。既存のリーダーシップ概念の choice／label は変えない。区別は新概念の decisionGuide 内で完結する。関係レコードは追加しない。
- `japaneseVersionStatus` は `unconfirmed`。`japaneseEvidence` は空。開発論文の中国語実施は日本語版にしない。未確認は99から100。検証済みレコードは18のまま。使用例は17のまま。
- 開発論文（Study 1・Study 2）は `usageStudies` に入れない。使用研究は空。
- `tierney-farmer-cse-3` に、これまで無かった `usageStudies` を1件追加する。Tu, Cheng, & Liu（2019）, Frontiers in Psychology, 10, 1215。DOI `10.3389/fpsyg.2019.01215`（CC BY 4.0、PMC6548827、epub 2019-05-29）。Tierney & Farmer（2002）の3項目をすべて使用。例示項目は原典と一致。中国の大手通信会社。従業員230名・上司50名に配布し、195組（回答率84.8%）。女性53.3%、平均年齢28.59歳。CSE は従業員の自己評定（時点1）。創造性は約1か月後に上司評定。中国語（Brislin 1986 の翻訳・逆翻訳）。Measures 冒頭は全尺度を 1 (strongly disagree) to 7 とし、上端も strongly disagree と本文に誤記がある。誤記の訂正文言は根拠メモにないため書かない。α=0.83（Measures 本文と Table 2 対角が一致）。アンカーの誤記は adaptation に書き、旗艦の `responseFormat`（1＝very strongly disagree～7＝very strongly agree）は変えない。同論文の WOS 10項目（adapted）は入れない。日本語状況は変えない。中国語使用を `usage-example` にしない。
- `steger-wami-10` に、これまで無かった `usageStudies` を1件追加する。Letona-Ibañez, Martinez-Rodriguez, Ortiz-Marques, Carrasco, & Amillano（2021）, International Journal of Environmental Research and Public Health, 18(10), 5383。DOI `10.3390/ijerph18105383`（CC BY 4.0、PMC8158331、epub 2021-05-18）。Steger, Dik, & Duffy の WAMI のスペイン語訳を10項目すべて使用。5件法（1＝totally untrue～5＝totally true）。就業者814名（女性50.4%、平均41.68歳、22～71歳）。スノーボール法と求職関連サイト経由。本文は Spanish sample。著者所属は Deusto 大学（スペイン・ビルバオ）。倫理承認 ETK-23/17-18。本研究の α は Table 1 対角（表題に Cronbach's alpha と明記）の 0.899（N=814）。Methods 本文の reliability index of 0.84 は、この研究の値と明記されていないため本研究の α にしない。下位次元の α は報告なし。アンカー文言の違いは adaptation に書き、旗艦の `responseFormat`（通例5件法 absolutely untrue–absolutely true）は変えない。日本語状況は変えない。スペイン語使用を `usage-example` にしない。
- 登録版そのものが3・4項目の尺度は29のまま（PLB-22 は22項目）。使用研究側の3・4項目は26から27（Tu らは3項目。Letona-Ibañez らは10項目。PLB-22 の使用研究は空）。
- CSR-17、Aad-3、UTAUT-SI／FC、P–O fit-3、RC-3、Price Consciousness 5、LAWS の Ayase／Nagano、Brand Affect 3／OBE-4 の日本語、Mitchell–Ambrose 5、CX Scale 18 の第2使用、Brand Hate-18 の使用、LEB-10 の Khan（2025）、Voice-6 の Chen（2023）、Frontiers 2020 の JIS、自己一致性（Sirgy）、サービス・リカバリー公正（Tax ら）、`ahearne-leb-10`、DC-14、PSI、Matsuo らの EH-9 日本語、PMC9598897 の CSE、Junça-Silva らの WAMI は HOLD のまま変更しない。

## 2026-10-13: 職場の孤独感は LAWS。WOS-10 の使用研究は Fiset ら。PCB-5 の使用研究は Shen ら

- セマンティック版は v0.94.0。概念は117から118、尺度は160から161。使用研究は190から193。選択ガイドは51から52。関係は16のまま。開発論文は `usageStudies` に入れない。LAWS の項目本文は空、`itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 ID は `workplace-loneliness`（職場の孤独感 / Workplace loneliness）。尺度 ID は `wright-laws-16`（LAWS）。原典は Wright, Burt, & Strongman（2006）, New Zealand Journal of Psychology, 35(2), 59–68。著者は Sarah L. Wright、Christopher D. B. Burt、Kenneth T. Strongman。定義は p.60。一般的孤独感とは別に、職場という文脈に限定する。`itemCount` は16（情緒的剥奪9：項目1–9、社会的交友7：項目10–16）。逆転は Table 1 の注（asterisked items）の 5, 6, 10, 11, 12, 14, 15, 16。本文 p.62 は正方向8・逆方向8でバランスさせたと述べる。`versionType` は `original`、`recordStatus` は `verified-metadata`。
- DOI は Crossref で該当がない。`doi` は空にする。第三者の文書共有サイトの URL は置かない。`sourceUrl` は出版元（New Zealand Psychological Society）のジャーナルアーカイブ公開 PDF（https://www.psychology.org.nz/journal-archive/NZJP-Vol352-2006-1-Wright.pdf）にする。DOI がある旗艦が `sourceUrl` を DOI にする慣例とは、DOI がないときの開き先を分ける。アプリの「原文を開く」は `sourceUrl` を使う。UC Research Repository の handle http://hdl.handle.net/10092/2751 は notes に併記し、`sourceUrl` にはしない。
- 7件法 Likert（strongly disagree (1)～strongly agree (7)）は60項目パイロット段階の記述（p.61）。最終16項目の研究1・2で回答形式は再記述されていない。`responseFormat` には7件法のアンカーを書き、研究1の得点範囲16–107（平均40.38、SD=17.09）が理論範囲16–112と整合することを `psychometricEvidence` と notes に明記する。研究2の LAWS の α は未確認のため書かない。
- 研究1（p.62–63、Table 1）は537回答中 usable 514名。KMO=.96。斜交回転の EFA で2因子（固有値 8.55／1.34、説明率 53.44%／8.37%）、因子間相関 r=.63。α は情緒的剥奪 .93、社会的交友 .87。再検査（221名、約4–7週間後）は両因子とも .80。研究2（p.64–65、Table 2）は374回答中 usable 363名。2因子モデル（GFI .87、AGFI .83、CFI .93、RMSEA .09［90%CI .08–.10］、BIC 582.99）は1因子モデル（GFI .75、AGFI .67、CFI .85、RMSEA .12、BIC 872.51）より有意に良い（Δχ²=300.4、Δdf=1、p<.001）。著者は RMSEA が基準をやや満たさないと述べる。その留保は result に残す。
- `psychometricEvidence` は1件にまとめる。研究1と研究2を分けると、使用研究の有無にかかわらず測定根拠が2件になる。LAWS には使用研究があるため、カード要約の「複数環境・日本語での検証根拠あり」にはならない。1件にまとめるのは、2026-10-11 以降の新規尺度と同じ扱いである。
- Table 1 に項目文がある。利用条件は未確認のため転載しない。`usagePermission` は `unknown`。
- UCLA 孤独感尺度などの一般的孤独感、職場排斥（WOS-10）、ソーシャル・サポート、心理的安全性とは decisionGuide で分ける。`relatedConcepts` は存在する `workplace-ostracism` と `psychological-safety` だけにする。ソーシャル・サポートは概念として未登録なので入れない。2026-10-07 の判断どおり、既存概念への逆リンクは足さない。関係レコードは追加しない。
- `japaneseVersionStatus` は `usage-example`。`japaneseEvidence` は Sasaki, Tsuno, Kuroda, Imamura, Eguchi, Shimazu, & Kawakami（2025）, Journal of Occupational Health, 67(1), uiaf009。DOI `10.1093/joccuh/uiaf009`（CC BY 4.0、OUP／日本産業衛生学会、PMC11879050）。日本の常勤従業員（E-COCO-J、ベースライン在職かつ追跡回答の n=706）が日本語版16項目に回答。過去4週間、7件法、得点範囲16–112、α=.932。同論文は翻訳・逆翻訳と、Nagano ら（2024、ICP 抄録、Int J Psychol 59(S1), 424）の信頼性・妥当性報告に触れる。抄録自体は未開封なので `validated` にしない。同じ論文を `usageStudies` にも1件登録する。使用例と使用研究の併記は、Global JE-7 の Allen らと同じである。未確認は99のまま。検証済みレコードは18のまま。使用例は16から17。
- Sasaki らは逆転を9項目と書く。原典 Table 1 は8項目（5, 6, 10, 11, 12, 14, 15, 16）。食い違いは `japaneseStatusNote`、notes、使用研究の adaptation に残し、原典の `reverseItems` は変えない。どちらかに寄せて項目番号を推測しない。
- `ferris-wos-10` に、これまで無かった `usageStudies` を1件追加する。Fiset, Al Hajj, & Vongas（2017）, Frontiers in Psychology, 8, 1528。DOI `10.3389/fpsyg.2017.01528`（CC BY）。使用は研究2（フィールド研究）のみ。研究1のビネットは排斥を1項目で測っており WOS ではないので含めない。フル10項目。過去6か月。7件法（1＝never～7＝always）。Table 4 対角の α=0.95（N=232）。カナダの大学の大学院生がスノーボール法で募集したフルタイム就業者301名のうち、1週間間隔の2回調査を完了した232名（回答率77.07%）。実施言語は本文にないので断定しない。想起期間とアンカーは adaptation に書き、旗艦の `responseFormat`（通例7件法の頻度 never–always）は変えない。日本語の `translation-study` は変えない。
- `robinson-morrison-breach-5` に、これまで無かった `usageStudies` を1件追加する。Shen, Schaubroeck, Zhao, & Wu（2019）, Frontiers in Psychology, 10, 67。DOI `10.3389/fpsyg.2019.00067`（CC BY）。Robinson & Morrison（2000）の5項目をすべて使用。中国の製薬製造企業。従業員312名・監督者86名に配布し、最終分析は部下232名・監督者71名（平均3.26名／集団）。PCB は部下の自己報告。本文 Measures 冒頭は、以下の例外を除き6件法とし、PCB は例外に挙がっていない。6件法 Likert 型（1＝strongly disagree～6＝strongly agree）。言語は中国語（専門翻訳者による英→中翻訳と Brislin の逆翻訳）。α=0.80（本文および Table 2 対角）。翻訳と6件法は adaptation に書き、旗艦の `responseFormat`（件数は根拠ファイルで未確定）はこの論文を根拠に変えない。日本語状況は変えない。
- CSR-17、Aad-3、UTAUT-SI／FC、P–O fit-3、RC-3、Price Consciousness 5、Brand Affect 3／OBE-4 の日本語、Mitchell–Ambrose 5、CX Scale 18 の第2使用、Brand Hate-18 の使用、LEB-10 の Khan（2025）、Voice-6 の Chen（2023）、Frontiers 2020 の JIS、自己一致性（Sirgy）、サービス・リカバリー公正（Tax ら）、`ahearne-leb-10`、CSE-3 の使用研究、DC-14、WAMI、パラドキシカル・リーダーシップ、PSI は HOLD のまま変更しない。

## 2026-10-11: 謙虚なリーダーシップは EH-9。創造的自己効力感は CSE-3。EH-9 の使用研究は Qian ら

- セマンティック版は v0.92.0。概念は114から116、尺度は157から159。使用研究は186から187。選択ガイドは48から50。関係は16のまま。開発論文は `usageStudies` に入れない。EH-9 と CSE-3 の項目本文は空、`itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 ID は `humble-leadership`（謙虚なリーダーシップ / Humble Leadership (Expressed Humility)）。尺度 ID は `owens-expressed-humility-9`（EH-9）。原典は Owens, Johnson, & Mitchell（2013）, Organization Science, 24(5), 1517–1538。DOI は `10.1287/orsc.1120.0795`。著者は Crossref で Bradley P. Owens、Michael D. Johnson、Terence R. Mitchell。`itemCount` は9（正確な自己認識への意欲・他者の強みの評価・教えられやすさが各3。Table 3 の項目1–3、4–6、7–9）。3つの一次因子が二次の expressed humility に載る反射型。`versionType` は `original`、`recordStatus` は `verified-metadata`。
- 数値は著者公開PDF（https://faculty.washington.edu/mdj3/Humility%20and%20performance.pdf）の Table 2、Table 3、Study 1、Study 3 で確認した。2026-10-11 の IL-9 と同じく、著者ホストの URL は `psychometricEvidence` に置く。`sourceUrl` は DOI のままにする。項目本文は PDF にあっても掲載しない。
- Study 1 の回答は strongly disagree～strongly agree の Likert。件数の明記は Study 3 で、humility は five-point（5＝strongly agree）。`responseFormat` にはその両方を書く。評定は他者評定（Sample A・B はよく知る人物、Sample C はプロジェクト成員、Sample D・E と Study 3 は直属上司）。自己評定ではない。
- 旗艦αは開発 Sample A（N=164）の .94。Sample D（N=511、フィールド）の .95 は、学生標本の .94 と同等と本文が述べる。Study 3 の Table 7 対角は .97（従業員704名が218名のリーダーを評定）。.97 を旗艦αに置き換えない。適合度のカイ二乗など、PDF 抽出で小数が崩れた値は記録しない。
- 著者PDFの terms は、研究・教育・私的研究を認め、商業利用と自動的な大量ダウンロードは出版社の明示的承認がなければ不可とする（permissions@informs.org）。有料誌で利用条件の記載がない DC-14・IL-9・ACAP-14 の `unknown` とは分け、明示の商業利用制限があるため `usagePermission` は `permission-required`。Mind Garden 型の有料実施ライセンスではないので `commercial` にはしない。尺度実施そのものの別ライセンス文書は確認していない。
- Ou ら（2014）の19項目拡張、HEXACO honesty-humility、modesty は旗艦にしない。IL-9、サーバント、エンパワーリング、真正・倫理的リーダーシップ、LMX とは decisionGuide で分ける。`relatedConcepts` は存在する ID だけにする。2026-10-07 の判断どおり、既存概念への逆リンクは足さない。
- `japaneseVersionStatus` は `unconfirmed`。`japaneseEvidence` は空。Qian ら（2018）は中国語使用であり、日本語版にしない。`japaneseStatusNote` にだけ書く。未確認は96から98。検証済みレコードは18のまま。
- `psychometricEvidence` は1件にまとめる。2件以上に分けると、使用研究がない尺度のカード要約が「複数環境・日本語での検証根拠あり」になる。EH-9 には使用研究があるが、CSE-3 と扱いを揃える。
- 概念 ID は `creative-self-efficacy`（創造的自己効力感 / Creative Self-Efficacy）。尺度 ID は `tierney-farmer-cse-3`（CSE-3）。原典は Tierney & Farmer（2002）, Academy of Management Journal, 45(6), 1137–1148。登録 DOI は `10.5465/3069429`。Crossref が保持する DOI 文字列は `10.2307/3069429` で、AOM の版リンクは `10.5465/3069429`。IWB-6 が `10.5465/256701` を登録 DOI にしたのと同じく、AOM 形式を正本にする。`10.2307/3069309` は別論文であり、DOI 欄にも notes の採用値にも使わない。著者の名は Crossref がイニシャル（P.、S. M.）だけなので、フルネームは補わない。
- `itemCount` は3、単一次元。7件法（1＝very strongly disagree～7＝very strongly agree）。α は manufacturing .83、operations .87。この回答形式と α は Abulela（2024、Frontiers in Education、2024-01-19、DOI `10.3389/feduc.2023.1306532`）が原典を要約した値である。AMJ 原典の表は未開封なので、ページ番号や標本人数は書かない。項目本文は二次文献で通例文言が知られていても掲載しない。`usagePermission` は `unknown`。
- Karwowski らの SSCS CSE-6、Beghetto（2006）の3項目、Abbott（2010）の多次元版は旗艦にしない。一般性自己効力感、PCQ-24 の Efficacy、創造的パーソナルアイデンティティとは decisionGuide で分ける。創造的パーソナルアイデンティティは概念として未登録なので `relatedConcepts` に入れない。相手側への逆リンクは足さない。
- `owens-expressed-humility-9` に、これまで無かった `usageStudies` を1件追加する。Qian, Li, Song, Wang, Wang, Chang, & Xiong（2018）, Frontiers in Psychology, 9, 563。DOI `10.3389/fpsyg.2018.00563`（CC BY）。Owens ら（2013）の9項目をすべて使用。中国のホテルグループ。研修に参加した上司64名から各5名の部下を無作為抽出し、有効は上司57名（89.06%）と部下248名（77.5%）。部下が直属上司を評定。Brislin（1980）の翻訳・逆翻訳で中国語化。7件法（1＝strongly disagree～7＝strongly agree）。原典の5件法からの改変は adaptation に書き、尺度の `responseFormat` は変えない。この標本の α=0.93。サンプル項目は転載しない。Owens ら（2013）は開発論文なので使用研究に入れない。
- 登録版そのものが3・4項目の尺度は28から29（CSE-3）。使用研究側の3・4項目は26のまま（Qian らは9項目）。
- CSR-17、Aad-3、UTAUT-SI／FC、P–O fit-3、RC-3、Price Consciousness 5、Brand Affect 3／OBE-4 の日本語、CX Scale 18 の第2使用研究、Mitchell–Ambrose の5項目、Brand Hate-18 の使用研究、自己一致性（Sirgy）、サービス・リカバリー公正（Tax ら）、`ahearne-leb-10` の候補使用研究、Voice-6 の4項目抜粋は HOLD のまま変更しない。

## 2026-10-11: ダイナミック・ケイパビリティは DC-14。インクルーシブ・リーダーシップは IL-9。WIS-7 の使用研究は Gan ら

- セマンティック版は v0.91.0。概念は112から114、尺度は155から157。使用研究は185から186。選択ガイドは46から48。関係は16のまま。開発論文は `usageStudies` に入れない。DC-14 と IL-9 の項目本文は空、`itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 `dynamic-capabilities`（ダイナミック・ケイパビリティ / Dynamic Capabilities）と尺度 `kump-dc-14`（DC-14）を追加する。原典は Kump, Engelmann, Kessler, & Schweiger（2019）, Industrial and Corporate Change, 28(5), 1149–1172。DOI は `10.1093/icc/dty054`。オンライン公開は2018-12-13、登録年は印刷年の2019。`itemCount` は14（感知5・捕捉4・変革5）。16項目の EFA で交差負荷の SE6・T6 を削除した（§4.3.2、Table 2）。6件法 Likert（1＝strongly disagree～6＝strongly agree、§4.2.1）。確認標本 n=307 の α は .84／.84／.87、全体 .91（Table 4）。開発標本 n=269 の α は .88／.83／.86、全体 .91（Table 3）。`versionType` は `original`、`recordStatus` は `verified-metadata`。
- 原典は © OUP、All rights reserved で、CC ライセンスはない。`usagePermission` は `unknown`。`sourceUrl` は DOI。項目本文は掲載しない。
- 数値は出版論文の Advance Access 版で確認した。第三者の文書共有サイトの URL は `sourceUrl`、`fullTextUrl`、notes、文書のどこにも置かない。引用は DOI と節・表番号にする。2026-10-09 の ENJ-3、TRI 2.0、ACAP-14 と同じ出処の扱い。
- Teece（2007）と Teece ら（1997）は概念枠であり尺度ではない。特許数、研究開発費、再編回数などの代理指標、Wilden ら（2013）の活動頻度型、提携・新製品開発など業界・機能別の DC 尺度は登録しない。捕捉の一部は Flatten らの ACAP-14 の内容を改作している（§4.2.2）。吸収能力、組織学習能力（OLC-14）、市場志向とは decisionGuide で分ける。感知は反応的な市場志向に近い挙動を示した（§5.2）。その注意は caution に書く。
- `psychometricEvidence` は1件にまとめる。2件以上に分けると、既存のカード要約が「複数環境・日本語での検証根拠あり」になる。日本語未確認の尺度にその表示は使わない。
- `japaneseVersionStatus` は `unconfirmed`。`japaneseEvidence` は空。濵﨑・大江（2024、DOI `10.11497/jasmin.202411.0_114`）は空港のアーカイブデータで感知を測り、Kump を引用するだけである。`japaneseStatusNote` にだけ書く。
- 概念 `inclusive-leadership`（インクルーシブ・リーダーシップ / Inclusive Leadership）と尺度 `carmeli-il-9`（IL-9）を追加する。原典は Carmeli, Reiter-Palmon, & Ziv（2010）, Creativity Research Journal, 22(3), 250–260。DOI は `10.1080/10400419.2010.504654`。`itemCount` は9（開放性3・availability 4・accessibility 2。Appendix A の区分）。5件法（1＝not at all～5＝to a large extent）。因子分析は1因子（固有値6.18、説明率68.74%、負荷 .51–.82）。α=.94、N=150。3側面は内容上の区分であり、下位尺度得点の妥当性は原典で検証されていない。採点は9項目の平均として書く。
- 数値は UNO DigitalCommons の著者受理稿（Psychology Faculty Publications 30、https://digitalcommons.unomaha.edu/psychfacpub/30、© 2010 Taylor & Francis）の Method・Table 1・Appendix A で確認した。2026-09-27／28 の著者ホスト PDF と同じく、受理稿の URL は `psychometricEvidence` に置ける。`sourceUrl` は DOI のままにする。`itemPublicationStatus` は `not-published` とする。受理稿に項目が載っていても、アプリの「原文を開く」は `sourceUrl` を使うため、DOI を機関リポジトリへ付け替えない。CC ライセンスはなく、`usagePermission` は `unknown`。項目本文は掲載しない。ページ番号は受理稿のものなので、節名と Table 1・Appendix A で引用する。
- 調査国と実施言語は受理稿に記載がない。所属機関から国を推測しない。`targetPopulation` に国名を書かない。
- Nembhard & Edmondson（2006）のリーダー包摂性、Randel ら（2018）と Shore ら（2011）の所属感・独自性、Owens, Johnson, & Mitchell（2013）の謙虚なリーダーシップは別の項目集合であり、登録しない。心理的安全性（TPS）は原典の結果変数であり、IL-9 と同一視しない。LMX、サーバント、エンパワーリング、変革型とは decisionGuide で分ける。後続研究の6項目抜粋は IL-9 として扱わない。
- `japaneseVersionStatus` は `unconfirmed`。`japaneseEvidence` は空。金・牛丸（2022、ビジネス科学研究 11、DOI `10.82765/jobsr.11.0_11`）は同尺度から6項目を用いた（p. 15、α=.923）。フル9項目の日本語版ではない。`japaneseStatusNote` にだけ書く。日本語の項目文は写さない。未確認は94から96。検証済みレコードは18のまま。
- `relatedConcepts` は存在する ID だけにする。2026-10-07 の判断どおり、吸収能力や心理的安全性への逆リンクは足さない。
- `cortina-wis-7` に、これまで無かった `usageStudies` を1件追加する。Gan, Zeng, & Wang（2023）, Frontiers in Psychology。DOI `10.3389/fpsyg.2023.1320703`（PMC10715392、CC BY）。Cortina ら（2001）の7項目をすべて使用。変更は、原典の文脈（Eighth Circuit Court）を一般の職場にしたことと、想起期間を過去5年から過去6か月にしたことだけ。5件法（1＝Never～5＝Most of the time）。この標本の α=0.93。シンガポールの就業者、募集152名から有効118名。同じ段落の 0.91／0.92 は Lim & Lee（2011）の値であり、標本αにしない。原典の `responseFormat`（0＝never～4＝most of the time、想起は過去5年）は変えない。実施言語は本文にないので、「記載なし」と書く。日本語状況は変えない。
- Xia, Wang, Li, He, & Wang（2022、DOI `10.3389/fpsyg.2022.921161`）はフル7項目の候補だが、上端アンカーが always で、中国語訳でもある。今回の使用研究には入れず、予備として残す。
- CSR-17、Aad-3、UTAUT-SI／FC、P–O fit-3、RC-3 の使用研究、Price Consciousness 5 は HOLD のまま変更しない。

## 2026-10-09: 技術レディネスは TRI 2.0。吸収能力は ACAP-14。Thriving-10 の使用研究は Ni ら

- セマンティック版は v0.90.0。概念は110から112、尺度は153から155。使用研究は184から185。選択ガイドは44から46。関係は16のまま。開発論文は `usageStudies` に入れない。TRI 2.0 と ACAP-14 の項目本文は空、`itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 `technology-readiness`（技術レディネス / Technology Readiness）と尺度 `parasuraman-colby-tri-2-16`（TRI 2.0）を追加する。原典は Parasuraman & Colby（2015）, Journal of Service Research, 18(1), 59–74。DOI は `10.1177/1094670514539730`。`itemCount` は16（楽観・革新・不快・不安の各4、Table 5）。5件法の同意形式。Table 5 の α は .80／.83／.70／.71（N=878）。第三者要約の不安 .77 は採らない。`versionType` は `original`、`recordStatus` は `verified-metadata`。
- Table 2 の注は、TRI 1.0 と TRI 2.0 が Rockbridge Associates と著者の著作物で、利用には著者の書面許諾が必要だとする。`usagePermission` は `permission-required`。Mind Garden の有料配布である PCQ-24 の `commercial` とは分ける。`sourceUrl` は DOI。項目本文は掲載しない。
- 根拠の表番号は OnlineFirst 版で確認した。印刷版ページとの対応は未確認のため、ページ番号ではなく表番号で引用する。第三者の文書共有サイトの URL は `sourceUrl`、`fullTextUrl`、notes のどこにも置かない。
- TRI 1.0（Parasuraman 2000、36項目）、Lin & Hsieh（2012）の削除による16項目、Radius Insights の10項目版は別の項目セットであり、登録しない。TAM・UTAUT の知覚有用性・知覚容易性・社会的影響・促進条件・知覚楽しさ、および消費者革新性とは decisionGuide で分ける。
- `japaneseVersionStatus` は `unconfirmed`。`japaneseEvidence` は空。中野（2026、組織科学 59(3)、DOI `10.11207/soshikikagaku.20260430-1`）は16項目を日本語化して7件法で聴取したが、INS4 を除いた15項目で分析している。`japaneseStatusNote` にだけ書く。未確認は92から94。検証済みレコードは18のまま。
- `psychometricEvidence` は1件にまとめる。2件以上に分けると、既存のカード要約が「複数環境・日本語での検証根拠あり」になる。日本語未確認の尺度にその表示は使わない。
- 概念 `absorptive-capacity`（吸収能力 / Absorptive Capacity）と尺度 `flatten-acap-14`（ACAP-14）を追加する。2026-10-01／02／04 の HOLD（原典の方法・項目表が未取得）は解除する。原典は Flatten, Engelen, Zahra, & Brettel（2011）, European Management Journal, 29(2), 98–116。DOI は `10.1016/j.emj.2010.11.002`。最終尺度は Table 10（p. 110）の14項目（獲得3・同化4・変換4・活用3）。7件法 Likert 型（p. 105）。両端アンカーは確認した箇所にないため、`responseFormat` にアンカーを書かない。標本2（n=361）の α は Table 8 で .73／.85／.93／.80。
- 標本1は本文が285社、同じ頁の回答者内訳が283票と食い違う。推測で埋めず、notes に両方を残す。検証の旗艦数値は標本2（n=361）に置く。
- 研究開発費比率などの代理指標と Zahra & George（2002）は旗艦にしない。Chiva らの OLC-14 は学習促進条件の従業員知覚であり、ACAP-14 とは decisionGuide で分ける。後続の11項目などの短縮・改変は登録しない。`usagePermission` は `unknown`。項目本文は、利用条件が未確認で Elsevier の著作権があるため載せない。
- `japaneseVersionStatus` は `unconfirmed`。程・渡邉（2024、DOI `10.11497/jasmin.202411.0_174`）は中国所在子会社の学会要旨であり、日本語版の根拠にしない。
- `relatedConcepts` は存在する ID だけにする。2026-10-07 の判断どおり、組織学習能力などへの逆リンクは足さない。
- `porath-thriving-10` に、これまで無かった `usageStudies` を1件追加する。Ni, Zeng, & Zhou（2023）, Frontiers in Psychology。DOI `10.3389/fpsyg.2023.1136470`（PMC10702575）。Porath らの10項目（学習5・活力5）をすべて使用、7件法、中国の既婚就業者、有効372名。Table 2 の α は全体 0.868、学習 0.767、活力 0.809。筆頭著者は Ni であり、Jiang らではない。第4・第8項目の逆転採点は当該質問紙の番号なので、原典の `reverseItems` は空のままにする。原典の `responseFormat`（通例5件法 Likert）も変えない。日本語状況は変えない。同じ論文の DUWAS 使用は今回の範囲外であり入れない。
- CSR-17、Aad-3、UTAUT-SI／FC、P–O fit-3、RC-3 の使用研究、Price Consciousness 5 は HOLD のまま変更しない。

## 2026-10-09: 知覚楽しさは Davis らの ENJ-3。MBI-GS の使用研究は Seibt & Kreuzfeld のみ。CSR-17 は HOLD

- セマンティック版は v0.89.0。概念は109から110、尺度は152から153。使用研究は183から184。選択ガイドは43から44。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空、`itemPublicationStatus` は `not-published`。機能用とデータ用で版を分けない。
- 概念 `perceived-enjoyment`（知覚楽しさ / Perceived Enjoyment）と尺度 `davis-bagozzi-warshaw-enjoyment-3`（ENJ-3）を追加する。原典は Davis, Bagozzi, & Warshaw（1992）, Journal of Applied Social Psychology, 22(14), 1111–1132。DOI は `10.1111/j.1559-1816.1992.tb00945.x`。`itemCount` は3。7件法の両極形式で、2項目は likely/unlikely、1項目は unpleasant/pleasant。定義は p. 1113。研究1は α=.81（MBA学生 n=200、Table 1、p. 1118）。研究2はシステム名を入れた would 形式で α=.92（n=80、p. 1124）。`versionType` は `original`、`recordStatus` は `verified-metadata`。`usagePermission` は `unknown`。
- 数値は出版論文のスキャンで確認した。第三者の文書共有サイトの URL は `sourceUrl`、`fullTextUrl`、notes のどこにも置かない。引用は DOI とページ番号にする。Crossref の Wiley オンライン掲載日 2006-07-31 は出版年にしない。
- `psychometricEvidence` は1件にまとめる。2件以上に分けると、既存のカード要約が「複数環境・日本語での検証根拠あり」になる。日本語未確認の尺度にその表示は使わない。
- UTAUT2 の快楽動機（Venkatesh, Thong, & Xu 2012、DOI `10.2307/41410412`。Kim et al. 2005 由来の Likert 同意形式）と、van der Heijden（2004、DOI `10.2307/25148660`）の意味微分4組は別項目セットであり、登録しない。Moon & Kim の playfulness と Koufaris の enjoyment もこの版では登録しない。フロー、プレゼンス、快楽的・功利的態度、買物価値とは decisionGuide で分ける。
- `japaneseVersionStatus` は `unconfirmed`。`japaneseEvidence` は空。中川（2021、DOI `10.32299/jsmdreview.5.2_41`）の「知覚された楽しさ」は、本論文を参考にした独自の7件法 Likert（楽しい／ワクワク／喜び）であり、ENJ-3 の翻訳使用でも `usage-example` でもない。`japaneseStatusNote` にだけ区別を書く。未確認は91から92。検証済みレコードは18のまま。
- `relatedConcepts` は存在する `perceived-usefulness`、`perceived-ease-of-use`、`social-influence`、`facilitating-conditions`、`flow` だけにする。2026-10-07 の判断どおり、関連概念は対称である必要はない。既存概念への逆リンクは足さない。
- `maslach-burnout-inventory-general-survey` に、これまで無かった `usageStudies` を1件追加する。Seibt & Kreuzfeld（2021）, International Journal of Environmental Research and Public Health, 18(4), 1535。DOI `10.3390/ijerph18041535`（PMC7914652）。ドイツ語版 MBI-GS、16項目（5＋5＋6）、0–6件法。この標本のαは 0.79〜0.84 で、下位尺度別の内訳はない。分析標本はドイツの教員12,014名（常勤6,109、非常勤5,905）。Kalimo 式の重み付け総合得点（0.4×消耗＋0.3×シニシズム＋0.3×効力感）を使っているので、その違いは adaptation に書く。レコードの `scoring`（総合得点に統合しない）は変えない。日本語状況は `validated` のまま。
- Bodendieck ら（2022、DOI `10.1186/s12875-022-01831-7`）は項目数と標本αが本文にないため不採用。Pina ら（2022、DOI `10.1371/journal.pone.0268636`）は予備であり入れない。
- CSR-17（`turker-perceived-csr-17`）の使用研究は HOLD のまま変更しない。Cek & Eyupoglu（2019、DOI `10.4102/sajbm.v50i1.1481`）は Methods で17項目とα .88／.71／.89 を述べるが、Table 3 の測定モデルは内部 CSR の5指標と外部 CSR の4指標（CSR5 が両因子に重複）に減っており、フル17項目の使用として受理しない。P–O fit-3、RC-3、Aad-3、UTAUT-SI／FC、Price Consciousness 5 も変更しない。

## 2026-10-07: 心理的資本は PCQ-24。CPC-12R と PCQ-12 は登録しない

- セマンティック版は v0.88.0。概念は108から109、尺度は151から152。使用研究は183のまま。選択ガイドは42から43。関係は16のまま。開発論文と構造確認の論文は `usageStudies` に入れない。項目本文は空、`itemPublicationStatus` は `not-published`。
- 概念 `psychological-capital`（心理的資本 / Psychological Capital）と尺度 `luthans-pcq-24`（PCQ-24）を追加する。原典は Luthans, Avolio, Avey, & Norman（2007）, Personnel Psychology, 60(3), 541–572。DOI は `10.1111/j.1744-6570.2007.00083.x`。`itemCount` は 4×6＝24。6件法（1＝strongly disagree～6＝strongly agree）。`versionType` は `original`、`recordStatus` は `verified-metadata`。
- 公式の配布は Mind Garden（https://www.mindgarden.com/136-psychological-capital-questionnaire）。`sourceUrl` は製品ページ、`doi` は開発論文。`usagePermission` は `commercial`。研究許可と License to Administer は分離。ライセンスなしの項目転載は不可。
- Görgens-Ekermans & Herbert（2013）、DOI `10.4102/sajip.v39i2.1131` は、各6項目と 1–6 Likert の構造確認である。使用研究にはしない。Mind Garden の確認とあわせ、`psychometricEvidence` は1件にまとめる。2件以上に分けると、既存のカード要約が「複数環境・日本語での検証根拠あり」になる。日本語未確認の尺度にその表示は使わない。
- 逆転項目の番号は、開発論文の確認抜粋と Mind Garden 製品ページでは確定していない。二次ソースの番号は `reverseItems` に入れない。項目文は書かない。
- `japaneseVersionStatus` は `unconfirmed`。Mind Garden の Japanese Self Form は品質未保証で、MLQ・ALQ と同じく `validated` にしない。池田・波多野・田中・中原（2023）の CPC-12R（DOI `10.3389/fpsyg.2022.1053601`）は別のオープン尺度であり、PCQ の日本語根拠にしない。PCQJ は査読誌の検証としては未確認のため `translation-study` にしない。
- PCQ-12、CPC-12、CPC-12R は同時登録しない。一般性自己効力感、職務埋め込み、ワーク・エンゲイジメントとは decisionGuide で分ける。
- `general-self-efficacy.relatedConcepts` は既に `psychological-capital` を指している。概念を足すとその参照が解決する。`work-engagement`、`authentic-leadership`、`thriving-at-work` への逆リンクは足さない。関連概念は既存データでも対称ではない。
- Aad-3 の使用研究と、UTAUT-SI／UTAUT-FC の使用研究は HOLD のまま変更しない。

## 2026-10-06: リカバリー経験は REQ-16 と REQ-J。関係的コミットメントの原版は7項目

- セマンティック版は v0.87.0。概念は107から108、尺度は149から151。使用研究は183のまま。選択ガイドは41から42。関係は16のまま。開発論文と翻訳・検証論文は `usageStudies` に入れない。項目本文は空、`itemPublicationStatus` は `not-published`。
- 概念 `recovery-experience`（リカバリー経験）を追加する。`workaholism` と `burnout` とは decisionGuide と relatedConcepts で分ける。心理的距離だけ、または他の1下位尺度だけの利用はフル16項目の使用として登録しない。
- 尺度 `sonnentag-req-16`（REQ-16）は Sonnentag & Fritz（2007）, Journal of Occupational Health Psychology, 12(3), 204–221。DOI は `10.1037/1076-8998.12.3.204`。著者は Crossref で Sabine Sonnentag、Charlotte Fritz。`itemCount` は 4×4＝16。5件法（1＝do not agree at all～5＝fully agree）。仕事後の自由な夕方。`versionType` は `original`。較正／交差検証のαは心理的距離 .84／.85、リラックス .85／.85、熟達 .79／.85、コントロール .85／.85。Table 2 の適合度と Table 3 の負荷量の個別値は根拠抜粋にないため記さない。
- 尺度 `shimazu-req-j`（REQ-J）は島津・Sonnentag・窪田・川上（2012）, Journal of Occupational Health, 54(3), 196–205。DOI は `10.1539/joh.11-0220-OA`。著者のローマ字は Crossref で Akihito Shimazu、Sabine Sonnentag、Kazumi Kubota、Norito Kawakami。`versionType` は既存の翻訳版区分 `translated`。`parentScaleId` は `sonnentag-req-16`。`language` は Japanese。`japaneseVersionStatus` は `validated`。フル16、日本の従業員 N=2,520、4因子を優先する確認的因子分析。αは心理的距離 0.85、リラックス 0.89、熟達 0.87、コントロール 0.85。回答件数は根拠抜粋で未確定のため、英語原版の5件法を REQ-J の確定値にはしない。
- 英語 REQ-16 の `japaneseVersionStatus` も `validated` とする。Carlson 英語原版と同じく、対応する検証済み日本語版が別レコードにあることを示す。検証済みレコード数は16から18。独立した日本語検証論文は島津ら（2012）の1本であり、未確認90は変わらない。
- 関係的コミットメントの既存レコードは、二次情報の「通例3項目」を原版として扱っていた。Morgan & Hunt（1994）付録Aは Relationship commitment（7 items）、複合信頼性 .895、Cronbach のα .895、VEE .626、平均負荷量 .736。脚注aは7件法。付録が印刷するのはサンプル3項目のみ。ID を `morgan-hunt-relationship-commitment-7`、略称を RC-7、`itemCount` を7へ改める。3項目短縮のレコードと使用研究は作らない。Allen & Meyer の転用は入れない。開発論文は使用研究にしない。登録版そのものが3・4項目の尺度は28から27。
- Lopez（2009）と Astakhova（2016）は Cable & DeRue の P–O fit 3項目の使用として受理しない。Price Consciousness は入れない。

## 2026-10-05: JIS-4 の使用研究は Sultana ら（2022）のフル4項目だけ

- セマンティック版は v0.86.0 のまま。概念107、尺度149。使用研究は182から183。Vander Elst ら（2014）の心理測定論文は `usageStudies` に入れない。項目本文は空のまま。`japaneseVersionStatus` は `unconfirmed`。
- `vander-elst-jis-4` に Sultana ら（2022）を1件入れる。BMC Psychology, 10, 265。DOI は `10.1186/s40359-022-00974-7`。書誌の筆頭は Naznin Sultana。Crossref は BMC Psychology, 10(1)、発行日 2022-11-14。
- PMC の Methods で、De Witte（2000）が開発し Vander Elst らが検証した4項目をすべて使用し、1項目逆転、5件法（1 = strongly disagree～5 = strongly agree）、平均点であることを確認した。標本はバングラデシュ・コックスバザールの人道支援従事者。466名配布、有効445名。2021年4–5月のオンライン調査。確認した節に実施言語はない。
- この使用研究の α は 0.62。本文が引用する 0.82 は原英語版の値であり、標本αにしない。分析では 4–5点を不安定ありとして insecure / not insecure に分けている。αの低さと二値化を adaptation と notes に残す。
- Richter, Vander Elst, & De Witte（2020）の Frontiers in Psychology 論文は1項目なので、JIS-4 の使用研究にしない。Price Consciousness は入れない。JCQ／Karasek 系の日本語4項目は `japaneseEvidence` にしない。
- Global JE-7 の概念・尺度・Allen ら（2016）の使用例は変えない。

## 2026-10-05: 職務埋め込みは Crossley の Global JE-7。Mitchell 複合版は登録しない

- セマンティック版は v0.86.0。概念は106から107、尺度は148から149。使用研究は181から182。選択ガイドは40から41。関係は16のまま。開発論文は `usageStudies` に入れない。項目本文は空、`itemPublicationStatus` は `not-published`。
- 概念 `job-embeddedness`（職務埋め込み）と尺度 `crossley-global-je-7`（Global JE-7）を追加する。原典は Crossley, Bennett, Jex, & Burnfield（2007）, Journal of Applied Psychology, 92(4), 1031–1042。DOI は `10.1037/0021-9010.92.4.1031`。`itemCount` は Table 2 の7。単一次元・反射型。`versionType` は `original`、`recordStatus` は `verified-metadata`。
- 開いた UNL 著者稿（copy of record ではない）では、本調査とパイロットの回答は5件法（5 = strongly agree）。低端の 1 = strongly disagree は、正誤の抄録側の記載であり、正誤本文では確認していない。`reverseItems` は `[6]`（Table 2 の6番目、脚注 a）。項目文は転載しない。
- パイロットは別組織の看護師・薬物リハビリのカウンセラー N=87、α=.88。本調査は米国中西部の介護・生活支援組織で、自発的離職以外の退職12名を除いた N=306、α=.89。CFA は χ²(14)=79.95、CFI .94、GFI .93、SRMR .04。複合 JE との r=.59。StudyResponse 登録者 N=97 では、感情的・規範的・継続的コミットメントおよび離職意図と別因子。
- Mitchell, Holtom, Lee, Sablynski, & Erez（2001）の複合（形成型）職務埋め込みは登録しない。Crossley らの方法節では40項目、組織と地域社会の links・fit・sacrifice。Lee らの on/off 版と、Allen ら（2016）Study 2 の Mitchell 短縮9項目も登録しない。TIS-6 と組織コミットメントとは decisionGuide で分ける。
- 正誤 Crossley ら（2011）, Journal of Applied Psychology, 96(6), 1316、DOI `10.1037/a0025569` は notes に留める。書誌は Crossref で一致。本文は未開封。PsycNET 抄録（検索結果経由）が教示文の追記を述べる、という範囲を超えて教示の有無を断定しない。正誤は使用研究にしない。
- 使用研究と `japaneseEvidence` は Allen, Peltokorpi, & Rubenstein（2016）Study 1 の1件。DOI `10.1037/apl0000134`。Journal of Applied Psychology, 101(12), 1670–1686。日本の調査会社経由、首都圏のフルタイム従業員。T1 799名から T3 有効597名。7件法への改変、Brislin（1980）の逆翻訳、α=.84。`japaneseVersionStatus` は `usage-example`。検証済み日本語版や標準版にはしない。開いた節の標本記述はフルタイム従業員であり、雇用形態を正社員と追加断定しない。
- Price Consciousness と、JIS-4 への Frontiers in Psychology（2020）の1項目は入れない。Sultana ら（2022）のフル4項目は、ユーザー承認のあと同じ版へ追加した。

## 2026-10-04: IWB-6 の使用研究は Wang, Ellinger, & Wu（2013）のフル6項目だけ

- セマンティック版は v0.84.0。概念105、尺度143のまま。使用研究は171から172。機能用とデータ用で版を分けない。
- `scott-bruce-iwb-6` に Wang, Ellinger, & Wu（2013）, Management Decision, 51(2), 248–266 を1件入れる。DOI は `10.1108/00251741311301803`。R&Dマネジャーによる上司評定、フル6項目、5件法。確認した方法節に両端アンカーがないため、既存レコードの二次文献アンカーは転記しない。
- 標本は台湾の1サイエンスパーク。ハイテク企業83社（企業回答率30.29%）。上司83名が部下268名を評定。従業員質問紙の有効回答は268名（64.58%）。マネジャーは、R&Dプロジェクトチームで3年超のシニアを3〜5名選ぶ。機会認識等の従業員自己報告は、この使用の評定者ではない。
- この使用研究の α は Table I の 0.92（6項目。標準化負荷 0.780、0.806、0.791、0.793、0.827、0.844）。本文 §4.2 の 0.89 は Scott and Bruce（1994）引用時の数字であり、標本αにしない。開発論文側の二次文献による α=.89 は残す。
- Scott & Bruce（1994）は開発論文なので `usageStudies` に入れない。Janssen（2000）の9項目と Scott & Bruce（1998）の4項目短縮は登録しない。項目本文は空、`itemPublicationStatus` は `not-published` のまま。
- Arnold らの ELQ は、2000年論文の方法・因子表で項目数を確定できていないため未登録のまま。Flatten の ACAP-14、Brand Hate の使用研究、その他の候補は今回の範囲外であり追加しない。

## 2026-09-30: 週次ダイジェストは LEB-10 の新規と、TIS-6・GREEN の使用研究各1件

- セマンティック版は v0.81.0。概念は103から104、尺度は139から140。使用研究は165から167。開発・検証論文は `usageStudies` に入れない。項目本文は空、`itemPublicationStatus` は `not-published`。
- エンパワーリング・リーダーシップ `empowering-leadership` / `ahearne-leb-10` は Ahearne, Mathieu, & Rapp（2005）の LEB。DOI `10.1037/0021-9010.90.5.945`。`itemCount` は原典 Methods の 3+2+2+3＝**10**。合成α=.88。二次文献の12項目は Zhang & Bartol（2010、DOI `10.5465/amj.2010.48037118`）付録であり、旗艦にも使用研究にもしない。Arnold らの ELQ は別尺度で未登録。Spreitzer の心理的エンパワーメント（部下の認知状態、12項目）とは decisionGuide で分ける。`psychological-empowerment` の relatedConcepts に双方向の参照を足す。
- LEB の `japaneseVersionStatus` は `unconfirmed`。回答形式の Likert 件数は原典 Methods で未確定のため、二次の件数は採用しない。`versionType` は `original`、`recordStatus` は `verified-metadata`。開発論文は使用研究にしない。
- TIS-6（`bothma-roodt-tis-6`）の使用研究は Els, Brouwers, & Lodewyk（2021）の英語・フル6項目・南アフリカ製造業従業員400名（DOI `10.4102/sajhrm.v19i0.1407`）のみ。Bothma & Roodt（2013）の検証論文とハンガリー語の心理測定検証は使用研究にしない。日本語は `unconfirmed` のまま。
- GREEN（`haws-green-6`）の使用研究は Bailey, Mishra, & Tiamiyu（2018）のフル6項目（DOI `10.1002/mar.21140`。3研究でα=.93/.91/.93）のみ。Haws らの開発論文は使用研究にしない。日本語は `unconfirmed` のまま。GREEN-J は査読付き DOI が未確認のため `translation-study` にしない。

## 2026-09-30: 組織行動 Priority-B は旗艦4件。DUWAS の日本語は開発論文内検証

- セマンティック版は v0.80.0。概念は99から103、尺度は135から139。使用研究は165件のまま。開発論文は `usageStudies` に入れない。項目本文は空、`itemPublicationStatus` は `not-published`、`versionType` は `original`、`recordStatus` は `verified-metadata`。
- ワーカホリズム `workaholism` / `schaufeli-duwas-10` は Schaufeli, Shimazu, & Taris（2009）の DUWAS 短尺、10項目・2次元（働き過ぎ5＋強迫的働き5。DOI `10.1177/1069397109337239`）。`work-engagement` と `burnout` とは decisionGuide で分ける。長尺DUWAS、WART、WorkBAT は登録しない。
- DUWAS の `japaneseVersionStatus` は `validated-in-development-paper`。2009年論文の日本サンプル（N=3,311）で二因子を確認した、という開発論文内の根拠である。独立した後続の日本語検証論文を意味する `validated` にはしない。フィルタ「検証・開発済み」には含める。表示ラベルは「開発論文内で日本語版を検証」。
- 職場での繁栄 `thriving-at-work` / `porath-thriving-10` は Porath ら（2012）の10項目・2次元（DOI `10.1002/job.756`）。印刷は2012年2月、オンライン公開は2011-05-19。登録年は印刷年。`work-engagement`、`psychological-safety`、`job-crafting` とは別。日本語は `unconfirmed`。
- 意味のある仕事 `meaningful-work` / `steger-wami-10` は Steger, Dik, & Duffy（2012）の WAMI、10項目・3次元（DOI `10.1177/1069072711436160`）。`psychological-empowerment` の意味次元とは別。Lips-Wiersma 系と Common Good 単項目は登録しない。日本語は `unconfirmed`。
- 職場排斥 `workplace-ostracism` / `ferris-wos-10` は Ferris ら（2008）の WOS、10項目・単一次元（DOI `10.1037/a0012743`）。`workplace-incivility` と `abusive-supervision` とは decisionGuide で分ける。日本語は津村（2025）の WOS-J により `translation-study`。出版社ページの DOI 文字列 `10.14966/jssp.2023-033` は Crossref が HTTP 404 のため、旗艦DOIにも `japaneseEvidence.doi` にも入れない。
- DUWAS と WAMI の `usagePermission` は `research-use`。根拠ファイルが著者サイトの表記として、学術・非営利は無料、商業利用は事前許諾、と記す。Thriving と WOS は `unknown`。PsycTESTS の尺度データセット DOI は旗艦DOIの代替にしない。

## 2026-09-30: 組織行動 Priority-A は旗艦12概念。MLQ と ALQ は商用

- セマンティック版は v0.79.0。概念は87から99、尺度は122から135（プロアクティブ・パーソナリティは原版17と短尺10の2レコード）。使用研究は165件のまま。開発論文は `usageStudies` に入れない。項目本文は空、`itemPublicationStatus` は `not-published`、`japaneseVersionStatus` は `unconfirmed`、`recordStatus` は `verified-metadata`。
- 変革型リーダーシップ `transformational-leadership` / `bass-avolio-mlq-5x-short` は MLQ Form 5X-Short の通例45項目。Mind Garden 公式が Multi-rater / Rater / Self を45項目、Actual/Ought を90項目とする。公開メタの DOI は `10.1037/t03624-000`（内容作成年1995）。`usagePermission` は `commercial`。ライセンスなしの項目転載は不可。Actual/Ought、Long 版、GTL、変革型だけの抜粋は登録しない。ELS-10、SL、LMX、虐待的監督とは別。
- 真正なリーダーシップ `authentic-leadership` / `walumbwa-alq-16` は Walumbwa ら（2008）の16項目・4次元（DOI `10.1177/0149206307308913`）。項目数16は Mind Garden の製品記載。`usagePermission` は `commercial`。研究許可と License to Administer は分離。次元配分の二次例（4/5/4/3）は確定内訳にしない。
- 離職意向の旗艦は Bothma & Roodt（2013）の TIS-6（DOI `10.4102/sajhrm.v11i1.507`）。6項目・単一次元・5件法、α=.80。`versionType` は `validated-short-form`。Roodt（2004）の15項目は未登録。Mobley 系は入れない。検証論文は使用研究にしない。
- 職場逸脱は Bennett & Robinson（2000）の19項目（組織12＋対人7。DOI `10.1037/0021-9010.85.3.349`）。WIS-7、AS-15、OCB、Spector らの CWB-C は登録しない。
- 個人–組織適合は Cable & DeRue（2002）の P–O fit 3項目だけ（DOI `10.1037/0021-9010.87.5.875`）。PFS 全体9項目は登録しない。`versionType` は `subscale`。
- ワーク・ファミリー・コンフリクトは Netemeyer ら（1996）の10項目（DOI `10.1037/0021-9010.81.4.400`）。Carlson らの18項目は入れない。渡井らの日本語報告は書誌未確定のため `unconfirmed` のまま。
- 心理的契約の不履行は Robinson & Morrison（2000）の global breach 5項目。DOI は `10.1002/1099-1379(200008)21:5<525::AID-JOB40>3.0.CO;2-T`。violation は登録しない。SICI 形式の山括弧を通すため、`verify-data.mjs` の DOI 文字クラスに `<>` を加えた。
- 職の不安定性は Vander Elst ら（2014）の JIS 4項目（DOI `10.1080/1359432X.2012.745989`。誌面 23(3), 364–380。オンラインは2013-01-17）。2014年論文は心理測定評価であり使用研究にしない。Hellgren らの多次元版は入れない。
- 上司への信頼は McAllister（1995）の11項目（認知6＋感情5。DOI `10.2307/256727`）。Mayer & Davis（1999、DOI `10.1037/0021-9010.84.1.123`）は入れない。
- プロアクティブ・パーソナリティは Bateman & Crant（1993）の17項目（DOI `10.1002/job.4030140202`）を原版、Seibert ら（1999）の10項目（DOI `10.1037/0021-9010.84.3.416`）を `versionType: short` の主運用にする。
- 役割曖昧性と役割葛藤は1概念 `role-ambiguity-role-conflict`、通例14項目（葛藤8＋曖昧性6。DOI `10.2307/2391486`）。約29項目の原プールと役割過負荷は登録しない。
- 職務特性の旗艦は Morgeson & Humphrey（2006）の WDQ 77項目・21特性（DOI `10.1037/0021-9010.91.6.1321`）。自律性9項目などの抜粋は正式短縮版にしない。JDS（DOI `10.1037/h0076546`）は related の注意のみ。
- Mind Garden が一覧する日本語訳は品質未保証のため、MLQ も ALQ も `usage-example` や `validated` にしない。

## 2026-09-30: マーケ典型概念Bは旗艦4件。Wiedmann の48項目は原典本文で確定

- セマンティック版は v0.78.0。概念は83から87、尺度は118から122。使用研究は165件のまま。開発論文は `usageStudies` に入れない。項目本文は空、`itemPublicationStatus` は `not-published`、`japaneseVersionStatus` は `unconfirmed`、`versionType` は `original`、`recordStatus` は `verified-metadata`。
- 強迫購買 `compulsive-buying` / `ridgway-rcbs-6` は Ridgway, Kukar-Kinney, & Monroe（2008）の RCBS／CBI、6項目・2次元（DOI `10.1086/591108`）。`buying-impulsiveness` とは別。Faber & O'Guinn（1992、DOI `10.1086/209315`）の7項目臨床スクリーナは登録しない。臨床カットオフは原典の表を開いていないため採用しない。
- グリーン消費価値 `green-consumption-values` / `haws-green-6` は Haws らの GREEN、6項目・単一次元（DOI `10.1016/j.jcps.2013.11.002`）。印刷年は2014。`perceived-csr` と `materialism` とは別。GREEN-J の学会発表は査読付きDOIが未確認のため `translation-study` にしない。
- 説得知識 `persuasion-knowledge` / `bearden-persuasion-knowledge-6` は Bearden, Hardesty, & Rose（2001）の CSC 下位6項目（DOI `10.1086/321951`）。`advertising-skepticism` とは別。Friestad & Wright（1994、DOI `10.1086/209380`）は理論であり尺度本体にしない。PTPK とスポンサーコンテンツ特化尺度は登録しない。
- ラグジュアリー価値知覚 `luxury-value-perception` / `wiedmann-lvp-48` は登録する。Wiedmann, Hennigs, & Siebels（2009、DOI `10.1002/mar.20292`）の本文が、10因子構造・KMO 0.906・48項目、5件法（1＝strongly disagree～5＝strongly agree）を述べる。初期案の150項目ではない。財務次元は残った10因子に含まれない。二次の20項目主張は採用しない。Hennigs ら（2012、DOI `10.1002/mar.20583`）の短縮版は項目数未確定のため登録しない。Vigneron & Johnson の BLI も登録しない。`status-consumption`、`materialism`、`consumer-need-for-uniqueness`、`perceived-value`、`willingness-to-pay-premium` とは decisionGuide と relatedConcepts で分ける。

## 2026-09-30: マーケ典型概念は旗艦11件、自己一致性と Tax の公正は HOLD

- セマンティック版は v0.77.0。概念は72から83、尺度は107から118。使用研究は165件のまま。開発論文は `usageStudies` に入れない。項目本文は空、`itemPublicationStatus` は `not-published`、`japaneseVersionStatus` は `unconfirmed`、`versionType` は `original`、`recordStatus` は `verified-metadata`。
- 広告態度 `attitude-toward-the-ad` / `mackenzie-lutz-aad-3` は、MacKenzie–Lutz 系の通例3項目意味微分を主版にする。代表 DOI は `10.1177/002224378602300205`。構造的先行要因の DOI `10.1177/002224298905300204` は併記するが、1989年論文の項目数としては登録しない。4–6項目版は別項目セット。`brand-attitude` と `advertising-skepticism` とは別。
- 快楽的・功利的態度は Voss らの HED/UT 10項目（DOI `10.1509/jmkr.40.3.310.19238`）。`shopping-value` とは別。
- CSII は Bearden らの12項目（DOI `10.1086/209186`）。認知欲求は Cacioppo, Petty, & Kao（1984）の NFC-18（DOI `10.1207/s15327752jpa4803_13`）。神山・藤原（1991）の日本語15項目は NFC-18 の標準日本語版にしない。1982年の34項目原版は登録しない。
- 情報源信頼性は Ohanian（1990）の15項目（DOI `10.1080/00913367.1990.10673191`）。`brand-credibility` とは対象が異なる。
- 知覚CSRの旗艦は Turker（2009）の17項目（DOI `10.1007/s10551-008-9780-6`）。Pérez 系（DOI `10.1007/s11628-012-0171-9`）は登録しない。
- 関係的コミットメントは Morgan & Hunt（1994）の通例3項目（DOI `10.1177/002224299405800302`）。`organizational-commitment` と `brand-loyalty` とは定義で分ける。Likert の件数は未確定のまま記す。
- 顧客市民行動は Yi & Gong（2013）の市民行動側16項目（DOI `10.1016/j.jbusres.2012.02.026`）。共創全体29項目と参加側は登録しない。`organizational-citizenship-behavior` とは別。回答形式の件数は未確定。
- 原産国イメージは Parameswaran & Pisharodi（1994）（DOI `10.1080/00913367.1994.10673430`）。`itemCount` 40（GCA 12 / GPA 18 / SPA 10）と10件法は、Pereira, Hsu, & Kundu（2005。DOI `10.1016/S0148-2963(02)00479-4`）が原版として記した記述に依る。原典の表は未開封。24項目・6次元の改訂と Roth & Romeo（1992。DOI `10.1057/palgrave.jibs.8490276`）は登録しない。`consumer-ethnocentrism`、`perceived-brand-globalness`、`brand-local-iconness` とは別。
- UTAUT は方針a。`social-influence` と `facilitating-conditions` を別概念にする（各通例4項目。DOI `10.2307/30036540`）。単一の UTAUT 概念は作らない。パフォーマンス期待と努力期待は既存の知覚有用性・知覚容易性のため追加しない。UTAUT2（DOI `10.2307/41410412`）の快楽動機・価格価値・習慣は今回入れない。
- 自己一致性は HOLD。Sirgy 系は直接法が中核で、固定多項目の旗艦として `exact itemCount` を確定できない。`self-brand-connection` と `consumer-brand-identification` に近接する。
- サービス・リカバリー公正（Tax, Brown, & Chandrashekaran 1998。DOI `10.1177/002224299806200205`）は HOLD。3次元であることは確認できたが、原典PDFを開いておらず、二次文献の項目数（計18項目の例と各3項目の適応、手続・相互作用各5項目と分配の複数ルール採点）が一致しない。`itemCount` を推測で置かない。`organizational-justice` とは別概念のまま未登録。Smith ら（1999）も登録しない。

## 2026-09-28: ブランド・ヘイトは Zarantonello の18項目、Voice-6 と AS-15 の使用研究は各1件

- 概念 `brand-hate` と尺度 `zarantonello-brand-hate-18` を追加する。原典は Zarantonello, Romani, Grappi, & Bagozzi（2016）, Journal of Product & Brand Management, 25(1), 11–25。DOI は `10.1108/JPBM-01-2015-0799`。
- ブランド・ヘイトは、能動的負感情と受動的負感情の集合であり、ブランド・ラブの単純な欠如ではない。既存の `brand-love` とは related で結ぶ。
- 項目数18と6一次元（anger、contempt/disgust、fear、disappointment、shame、dehumanization。active は前2、passive は後4）は、同一著者の総説（DOI `10.1146/annurev-psych-010419-051008`）の要約に依る。原典の表は未開封のため、αと回答形式は記さない。
- Hegner らの6項目単一次元、Kucuk 系、Fetscherin の Sternberg 適応、Romani, Grappi, & Dalli（2012）の NEB 18項目は別尺度であり、登録しない。
- 日本語状況は `unconfirmed`。項目本文は収録しない。開発論文は `usageStudies` に入れない。
- `van-dyne-lepine-voice-6` には Kalenychenko, Mozalov, Petukhova, & Yevchenko（2023）の使用研究を1件だけ追加する。公開PDFで、Van Dyne & LePine（1998）の6項目、自己評定への主語適応、5件法（1＝almost never～5＝almost always）、有効356名を確認した。DOI は `10.33844/ijol.2023.60355`。本文α=.84 と Table 1 対角 .74 は不一致のため両方を残す。Helping、Liang、Farh、OCBI/OCBO は使っていない。開発論文は使用研究にしない。
- `tepper-abusive-supervision-15` には Wu & Cao（2015）の使用研究を1件だけ追加する。DOI `10.4236/jhrss.2015.34023` の論文題は Abusive Supervision and Work-Family Conflict: The Mediating Role of Emotional Exhaustion である。公開PDFで、Tepper（2000）の15項目、5件法（1＝never～5＝very often）、α=.97、有効339名、部下の自己報告を確認した。Mitchell & Ambrose（2007）の5項目短縮は使用していない。開発論文は使用研究にしない。
- CX Scale 18 の第2 usage、Brand Affect 3 と OBE-4 の日本語、Mitchell & Ambrose（2007）の5項目短縮は HOLD のまま。

## 2026-09-27: 虐待的監督は Tepper の15項目、ELS-10 と OCBI/OCBO の使用研究は各1件

- 概念 `abusive-supervision` と尺度 `tepper-abusive-supervision-15` を追加する。原典は Tepper（2000）, Academy of Management Journal, 43(2), 178–190。DOI は `10.2307/1556375`。Crossref は `10.5465/1556375` を別名として返す。
- 登録するのは15項目の原版だけである。Mitchell & Ambrose（2007）の5項目短縮は別尺度であり、今回は登録しない。ELS-10、Liden らの Behaving ethically、LMX、Van Dyne–LePine Voice とも同一視しない。
- 定義は、部下が知覚する持続的な敵意的な言語的・非言語的行動で、身体的接触を含まない。項目数・5件法・時点1の712名は、Tepper ら（2007, DOI `10.5465/amj.2007.20159918`）が2000年調査を再分析した方法記述に依る。α=.91 はその再分析の相関表（n=342）である。原典の表そのものは開いていない。
- 日本語状況は `unconfirmed`。項目本文は収録しない。開発論文は `usageStudies` に入れない。
- `brown-els-10` には Mayer, Kuenzi, & Greenbaum（2010）の使用研究を1件だけ追加する。公開PDF（https://davemayer.me/wp-content/uploads/sites/11/2019/07/Mayer-Kuenzi-Greenbaum-JBE-2010.pdf）で、部下が Brown et al.（2005）の10項目をフル使用し、α=.97、測定モデルの ELS 指標が10であることを確認した。誌面は Journal of Business Ethics, 95(S1), 7–16。DOI は `10.1007/s10551-011-0794-0`。標本は従業員1,525名と監督者の300 work units。Brown et al.（2005）の開発論文は使用研究にしない。日本語状況は `unconfirmed` のまま。
- `williams-anderson-ocbi-ocbo` には Carlson, Kacmar, Grzywacz, Tepper, & Whitten（2013）の使用研究を1件だけ追加する。公開PDFで、Williams & Anderson（1991）の OCBI 7（α=.88）と OCBO 6（α=.79）を監督者が評定したことを確認した。標本は dyad 205。DOI は `10.21818/001c.17924`。誌面は Journal of Behavioral and Applied Management, 14(2), 87–106。IRB は含めない。Lee & Allen、Podsakoff らの24項目、田中の33項目、Ibrahim の OCBO 7 ではない。方法節は頻度の文言を示すが、件数は明示しない。
- CX Scale 18 の第2 usage、Brand Affect 3 と OBE-4 の日本語、Mitchell & Ambrose（2007）の5項目短縮は HOLD。

## 2026-09-26: 従業員の発言行動は Van Dyne–LePine の Voice 6項目、SL-7 の使用研究は Svensson のみ

- 概念 `employee-voice` と尺度 `van-dyne-lepine-voice-6` を追加する。原典は Van Dyne & LePine（1998）, Academy of Management Journal, 41(1), 108–119。DOI は `10.2307/256902`。Crossref は `10.5465/256902` を別名として返す。
- 登録するのは voice の6項目だけである。同一論文の Helping は7項目であり、別尺度としても登録しない。組織市民行動、Liang らの促進的／抑制的発言、Farh らの発言尺度、Williams–Anderson の OCBI/OCBO とも同一視しない。
- 公開抄録で確認できるのは、従業員597名の現場研究で、上司・同僚・本人が役割内と役割外、および helping と voice を区別したことである。voice のα .82～.96 と CFA の識別は、原典を引用する尺度解説の要約であり、原典の表の個別適合度は記さない。
- 日本語状況は `unconfirmed`。項目本文は収録しない。開発論文は `usageStudies` に入れない。
- `liden-sl-7` には Svensson, Jones, & Kang の使用研究を1件だけ追加する。公開PDF（https://jsfd.org/wp-content/uploads/2022/02/svensson.servant.leadership.sfd_.pdf）で、Liden et al.（2015）の SL-7、非管理職100名によるリーダー評定、7件法、α=.89 を確認した。誌面は Journal of Sport for Development, 10(1), November 2021, 17–24。引用年は公開PDFに合わせ 2022 とする。Crossref の DOI は見つからなかった。
- Liden et al.（2015）の開発論文（DOI `10.1016/j.leaqua.2014.12.002`）は使用研究にしない。項目を削った使用（Kumari et al. 2022）と、対応が曖昧な Yuan et al.（2020）は追加しない。Zong et al.（2026）は本PRでは一次資料を再確認していないため追加しない。SL-28 のレコードは変えない。
- Williams–Anderson OCBI/OCBO の usage、CX Scale 18 の第2 usage、Brand Affect 3 と OBE-4 の日本語は HOLD。

## 2026-09-25: 倫理的リーダーシップは Brown らの ELS-10 として登録する

- 概念 `ethical-leadership` と尺度 `brown-els-10` を追加する。原典は Brown, Treviño, & Harrison（2005）, Organizational Behavior and Human Decision Processes, 97(2), 117–134。DOI `10.1016/j.obhdp.2005.03.002`。10項目、単一次元、5件法、部下による直属上司評定。
- 変革型リーダーシップの MLQ（商用）とその理想化影響、Liden らの SL における Behaving ethically 次元、研究内の6項目短縮は別物として注記し、別レコードにはしない。
- 日本語状況は `unconfirmed`。渡辺幹代（2009）の産組心大会「ELS-J」は全文と項目数が未確認のため、`japaneseEvidence` の `context-reference` に留め、`validated` や `translation-study` にはしない。
- 本橋（2020）の6項目と本橋（2021）の8項目和訳（出典表記は Brown and Trevino 2006）、および本橋（2023）『人と組織がいきる倫理マネジメント』はフル ELS-10 ではない。使用研究にも日本語の検証済み版にもしない。
- 開発論文は `usageStudies` に入れない。使用研究は空のままにする。
- Williams–Anderson OCBI/OCBO の usage、CX Scale 18 の第2 usage、Brand Affect 3 と OBE-4 の日本語は HOLD。

## 2026-09-24: サーバント・リーダーシップは Liden の SL-28 と SL-7 として登録する

- 概念 `servant-leadership` に、尺度 `liden-sl-28`（原版、28項目、7次元×4）と `liden-sl-7`（`validated-short-form`、`parentScaleId` は `liden-sl-28`）を追加する。SL-7 は各次元1項目のグローバル短縮であり、任意の7項目抜粋ではない。
- Ehrhart（2004）、van Dierendonck 系の小林ら SLS-J、劉培（2013）神戸大学ワーキングペーパーの24項目は別尺度として注記し、レコードにはしない。
- SLJ-28 の根拠は日本心理学会第84回大会の発表要旨（DOI 10.4992/pacjpa.84.0_pq-018）である。7因子 CFA と増分関連は要旨にあるが、査読誌の検証論文ではない。`liden-sl-28` の日本語状況は `validated` ではなく `translation-study` とする。
- ResearchGate の尺度資料（DOI 10.13140/RG.2.2.33531.59683）は SLJ-28 と SLJ-7 を併記する。要旨が検証対象とするのは SLJ-28 なので、`liden-sl-7` の日本語状況は `related-version` とする。
- 開発論文と日本語版の大会発表は `usageStudies` に入れない。日本語のフル使用が本文で確定できていないため、使用研究は空のままにする。
- Williams–Anderson OCBI/OCBO の usage、CX Scale 18 の第2 usage、Brand Affect 3 と OBE-4 の日本語は HOLD。

## 2026-09-23: OCB は Williams–Anderson の OCBI/OCBO 13項目として登録する

- 概念 `organizational-citizenship-behavior` と尺度 `williams-anderson-ocbi-ocbo` を追加する。項目数は APA PsycTests の最終 Performance Measure 20（OCBI 7＋OCBO 6＋IRB 7）から IRB を除いた 13。二次資料の OCBO 7・計21とは同一視しない。
- IRB は役割内行動であり、今回は別尺度にしない。Organ、Podsakoff らの24項目、環境向け OCB（OCBE）、田中（2002）の日本版33項目・5因子は別物。日本語状況は `unconfirmed` のままにする。
- Ibrahim（2016）は PO-Org-7 の使用研究として登録する（組織対象7項目、アラビア語の翻訳・逆翻訳、有効 N=276、5件法、α=.84）。DOI は未確認のため URL のみ。同論文は OCBO を7項目と書くため、OCB 尺度の使用研究にはしない。開発論文は使用研究に入れない。
- CX Scale 18 の usage、Brand Affect 3、OBE-4 の日本語は HOLD。山本（2023）DOI 10.7222/marketing.2023.032 は概念レビューであり、PO-Org-7 の日本語使用にしない。

## 2026-09-23: Codex とクラウドの非対称レーン

- ローカル Codex は、条件付きで `main` へ commit / push してよい（force-push 禁止。開始時は status / fetch / 差分確認。dirty や履歴分岐時は自動 pull/rebase/merge しない）。
- Grok Bot / Cursor Cloud はブランチ → PR → レビュー → マージ。マージ前にユーザー確認。
- 文書は関係分だけ同じ変更セットで更新する。`.wrangler/` は共有しない。
- 未マージ作業と同じ論理機能・依存ファイルを同時に触らない。`data.js` と `app.js` のスキーマ変更は事前共有。
- 詳細手順はリポジトリ外スキル「Cloud and local git sync」および本リポジトリ `AGENTS.md` を正とする。

## 2026-08-20: HANDOFF と Codex 引き継ぎを分ける

- 既存の `HANDOFF.md` は研究データの詳細、優先ロードマップ、公開手順を正とする。
- `AGENTS.md` は入口と変更時の不変条件、`current-state.md` は現状、`dev/logs/` は個別作業に絞る。
- `README.md` は利用者向けの機能・データ追加手順を正とする。

## 既存機能として維持する判断

- 原版・短縮版・翻訳版・研究内改変版を別レコードまたは別根拠として扱う。
- 日本語版は「検証済み」「言語的妥当性」「使用例」「翻訳研究」「関連版」「未確認」に加え、開発論文そのものの日本サンプルで因子を確認した場合は `validated-in-development-paper`（開発論文内の日本語検証）として分ける。これは独立した後続検証を意味する `validated` ではない。
- 利用研究数はレビュー等が実使用を確認した件数だけを登録し、引用数や検索件数を代用しない。
- 尺度項目本文は公開・転載の根拠が確認できる場合だけ掲載し、利用条件未確認は `unknown` のままにする。
- 研究設計の保存はブラウザ内とし、出力は利用者が明示的に行う。
