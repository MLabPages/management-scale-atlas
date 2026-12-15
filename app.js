const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const concepts = new Map(ATLAS_DATA.concepts.map((c) => [c.id, c]));
const labels = {
  validated: "検証済み日本語版",
  "linguistic-validated": "言語的妥当性を確認済み",
  "usage-example": "日本語での使用・翻訳例あり",
  "translation-study": "日本語版の検討あり",
  "related-version": "関連版の日本語版あり",
  "original-japanese": "日本語で開発された尺度",
  "validated-in-development-paper": "開発論文内で日本語版を検証",
  unconfirmed: "日本語版・使用例を未確認",
  open: "掲載・利用可", research: "研究利用可", unknown: "利用条件未確認",
  commercial: "商用ライセンス",
  permission: "申請が必要", "research-use": "研究利用可",
  "permission-required": "申請が必要", original: "原版", short: "短縮版", translated: "翻訳版", subscale: "公式下位尺度",
  "short-form": "短縮版", "original-multidimensional": "多次元原版", "applied-short": "後続短縮適用",
  "short-application": "後続短縮適用", "validated-short-form": "検証済み短縮版", "respecified-short-form": "再指定短縮版",
};
const recordStatusLabels = {
  "verified-metadata": "書誌・基本情報確認済み",
};
const evidenceKinds = {
  "psychometric-validation": "信頼性・妥当性の検証",
  "linguistic-validation": "言語的妥当性の確認",
  "usage-example": "日本語での使用例",
  "translation-study": "日本語版の検討",
  "related-version": "関連版の根拠",
  "original-japanese": "日本語での開発・検証",
  "validated-in-development-paper": "開発論文内の日本語検証",
  "context-reference": "関連する日本語文献",
};
const verifiedJapaneseStatuses = new Set(["validated", "linguistic-validated", "original-japanese", "validated-in-development-paper"]);
const MAX_COMPARE = 8;
const DESIGN_STORAGE_KEY = "management-scale-atlas-design-v1";
const roleLabels = {
  unset: "未設定",
  predictor: "説明変数",
  mediator: "媒介変数",
  moderator: "調整変数",
  outcome: "目的変数",
  control: "統制変数",
  other: "その他",
};

function loadDesignState() {
  try {
    const saved = JSON.parse(localStorage.getItem(DESIGN_STORAGE_KEY) || "{}");
    const validIds = new Set(ATLAS_DATA.scales.map((s) => s.id));
    const scaleIds = Array.isArray(saved.scaleIds) ? saved.scaleIds.filter((id) => validIds.has(id)).slice(0, MAX_COMPARE) : [];
    return { scaleIds, roles: saved.roles || {}, notes: saved.notes || {}, studyChoices: saved.studyChoices || {} };
  } catch {
    return { scaleIds: [], roles: {}, notes: {}, studyChoices: {} };
  }
}

const savedDesign = loadDesignState();
const state = {
  compare: new Set(savedDesign.scaleIds),
  roles: savedDesign.roles,
  notes: savedDesign.notes,
  studyChoices: savedDesign.studyChoices,
  plannerConcepts: new Set(),
  conceptRoles: {},
  selectedQuestionConceptId: null,
};
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const scholarUrl = (s) => `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${s.name}" ${s.authors.join(" ")} ${s.year}`)}`;
const doiUrl = (s) => (s.doi ? `https://doi.org/${encodeURIComponent(s.doi.trim())}` : "");

function usageSummary(s) {
  const evidence = (s.usageEvidence || []).find((e) => e.kind === "systematic-review-count");
  return evidence ? `レビュー内 ${evidence.count}研究` : "";
}

function observedItemCounts(s) {
  return [...new Set([...(s.applicationEvidence || []).flatMap((e) => e.itemCounts || []), ...(s.usageStudies || []).map((e) => e.itemCount).filter(Boolean)])].sort((a, b) => a - b);
}

function measurementStyle(s) {
  const dimensions = (s.dimensions || []).length;
  if (dimensions <= 1 && s.itemCount <= 4) return "総合評価・低負担";
  if (dimensions > 1 && s.itemCount <= 12) return "多次元・低負担";
  if (dimensions > 1) return "多次元・詳細診断";
  return "単一次元";
}

function measurementStyleKey(s) {
  return {
    "総合評価・低負担": "global-low",
    "多次元・低負担": "multidimensional-low",
    "多次元・詳細診断": "multidimensional-deep",
    "単一次元": "unidimensional",
  }[measurementStyle(s)];
}

function shortFormProfile(s) {
  const isThreeOrFour = (count) => count === 3 || count === 4;
  const usageCounts = [...new Set([
    ...(s.usageStudies || []).map((e) => e.itemCount),
    ...(s.applicationEvidence || []).filter((e) => e.evidenceType === "usage-study").flatMap((e) => e.itemCounts || []),
  ].filter(isThreeOrFour))].sort((a, b) => a - b);
  const evidenceCounts = [...new Set((s.applicationEvidence || []).flatMap((e) => e.itemCounts || []).filter(isThreeOrFour))].sort((a, b) => a - b);
  return { registered: isThreeOrFour(s.itemCount), usageCounts, evidenceCounts };
}

function shortFormLabel(s) {
  const profile = shortFormProfile(s);
  if (profile.registered && profile.usageCounts.length) return `登録尺度が${s.itemCount}項目・使用研究あり`;
  if (profile.registered) return `登録尺度が${s.itemCount}項目`;
  if (profile.usageCounts.length) return `使用研究で${profile.usageCounts.join("・")}項目版あり`;
  if (profile.evidenceCounts.length) return `関連版・比較で${profile.evidenceCounts.join("・")}項目の根拠あり`;
  return "";
}

function shortFormScore(s) {
  const profile = shortFormProfile(s);
  return (profile.registered ? 10000 : 0) + profile.usageCounts.length * 1000 + profile.evidenceCounts.length * 100 + (s.usageStudies || []).length;
}

function practiceSummary(s) {
  const counts = observedItemCounts(s);
  if ((s.usageEvidence || []).length) return `${usageSummary(s)}・実使用数の根拠あり`;
  if ((s.usageStudies || []).length) return `使用先行研究 ${s.usageStudies.length}件を登録${counts.length ? `（${counts.join("・")}項目）` : ""}`;
  if ((s.applicationEvidence || []).some((e) => ["systematic-review", "systematic-review-count", "meta-analysis", "comparative-validation"].includes(e.evidenceType))) return `複数研究・版の比較根拠あり${counts.length ? `（${counts.join("・")}項目）` : ""}`;
  if ((s.applicationEvidence || []).length) return `実研究での使用版あり${counts.length ? `（${counts.join("・")}項目）` : ""}`;
  if ((s.psychometricEvidence || []).length > 1 || s.japaneseVersionStatus === "validated") return "複数環境・日本語での検証根拠あり";
  if ((s.psychometricEvidence || []).length) return "開発・検証根拠あり／実使用版は未整理";
  return "実使用・反復検証情報を調査中";
}

function practiceScore(s) {
  const directCount = (s.usageEvidence || [])[0]?.count || 0;
  const reviewEvidence = new Set((s.applicationEvidence || []).filter((e) => e.evidenceType?.includes("review") || ["meta-analysis", "comparative-validation"].includes(e.evidenceType)).map((e) => e.doi || e.url)).size;
  return (directCount ? 100000 + directCount : 0) + reviewEvidence * 10000 + (s.usageStudies || []).length * 2000 + (s.applicationEvidence || []).length * 1000 + (s.psychometricEvidence || []).length * 100 + (s.japaneseVersionStatus === "validated" ? 10 : 0);
}

function japaneseEvidenceScore(s) {
  const statusScore = {
    validated: 7,
    "linguistic-validated": 6,
    "original-japanese": 6,
    "validated-in-development-paper": 5,
    "usage-example": 4,
    "translation-study": 3,
    "related-version": 2,
    unconfirmed: 0,
  }[s.japaneseVersionStatus] || 0;
  return statusScore * 100 + (s.japaneseEvidence || []).length * 10;
}

function plannerScaleScore(s, priority) {
  const evidence = Math.min(30, (s.usageStudies || []).length * 6 + (s.psychometricEvidence || []).length * 4 + (s.applicationEvidence || []).length * 2);
  const burden = Math.max(0, 30 - s.itemCount);
  const japanese = Math.min(30, japaneseEvidenceScore(s) / 25);
  if (priority === "burden") return burden * 3 + evidence + japanese * .5;
  if (priority === "japanese") return japanese * 3 + evidence + burden * .5;
  if (priority === "practice") return evidence * 3 + burden + japanese;
  return evidence * 2 + burden * 1.5 + japanese * 1.5;
}

function versionTypeLabel(s) {
  return labels[s.versionType] || s.versionType || "版区分未登録";
}

const SHORT_OR_RESPECIFIED_TYPES = new Set([
  "short", "short-form", "applied-short", "short-application",
  "validated-short-form", "respecified-short-form",
]);
const APPLIED_SHORT_TYPES = new Set(["applied-short", "short-application"]);
const RELATIONSHIP_DIM_MAX = 48;

function relatedScaleName(s) {
  return s.abbreviation || s.name;
}

function parentScaleRecord(s) {
  return s.parentScaleId ? ATLAS_DATA.scales.find((x) => x.id === s.parentScaleId) || null : null;
}

function childScaleRecords(s) {
  return ATLAS_DATA.scales.filter((x) => x.parentScaleId === s.id);
}

function parentScaleCompareLabel(s) {
  const parent = parentScaleRecord(s);
  return parent ? `${relatedScaleName(parent)}（${parent.itemCount}項目）` : "なし";
}

function dimensionsSummary(s, maxLen = RELATIONSHIP_DIM_MAX) {
  const dims = s.dimensions || [];
  if (!dims.length) return "0（未登録）";
  const joined = dims.join("、");
  if (joined.length <= maxLen) return `${dims.length}（${joined}）`;
  return `${dims.length}（${joined.slice(0, maxLen).replace(/[、,]*$/, "")}…）`;
}

function parentDiffLine(s, parent) {
  const delta = s.itemCount - parent.itemCount;
  const itemPart = delta === 0
    ? `項目数は親と同じ${s.itemCount}項目`
    : delta < 0
      ? `項目数は親より${Math.abs(delta)}項目少ない（${parent.itemCount}→${s.itemCount}）`
      : `項目数は親より${delta}項目多い（${parent.itemCount}→${s.itemCount}）`;
  return `親尺度（${relatedScaleName(parent)}）との差：${itemPart}。版区分は${versionTypeLabel(s)}（親は${versionTypeLabel(parent)}）。`;
}

function plannerWarnings(s) {
  const warnings = [];
  if (s.japaneseVersionStatus === "unconfirmed") warnings.push("日本語版・日本語使用例は未確認");
  if (!(s.usageStudies || []).length) warnings.push("個別の使用先行研究は未登録");
  if (s.usagePermission === "unknown") warnings.push("利用条件は未確認");
  if (s.itemCount > 12) warnings.push("複数概念調査では回答負担に注意");
  return warnings;
}

function plannerRecommendation(conceptId, priority) {
  return ATLAS_DATA.scales
    .filter((s) => s.conceptId === conceptId)
    .sort((a, b) => plannerScaleScore(b, priority) - plannerScaleScore(a, priority) || a.itemCount - b.itemCount)[0];
}

function sourceLinks(s) {
  const originalLink = s.sourceUrl ? `<a href="${esc(s.sourceUrl)}" target="_blank" rel="noopener noreferrer">原文・公式資料 ↗</a>` : "";
  return `<div class="source-links"><a href="${scholarUrl(s)}" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a>${s.doi ? `<a href="${doiUrl(s)}" target="_blank" rel="noopener noreferrer">DOI ↗</a>` : "<span>DOI未登録</span>"}${originalLink}</div>`;
}

function atlasItemsTable() {
  if (typeof ATLAS_ITEMS === "undefined" || !ATLAS_ITEMS || typeof ATLAS_ITEMS !== "object") return null;
  return ATLAS_ITEMS;
}

function publishedItemRecord(scaleId) {
  const record = atlasItemsTable()?.[scaleId];
  if (!record || record.published !== true || !Array.isArray(record.items) || !record.items.length) return null;
  return record;
}

function scaleHasPublishedItemText(s) {
  if (publishedItemRecord(s.id)) return true;
  return (s.items || []).length > 0 && s.itemPublicationStatus !== "not-published";
}

function linkifyEscaped(text) {
  return esc(text).replace(/https?:\/\/[^\s<]+/g, (url) => {
    const trimmed = url.replace(/[)）.,。]+$/g, "");
    const rest = url.slice(trimmed.length);
    return `<a href="${trimmed}" target="_blank" rel="noopener noreferrer">${trimmed}</a>${rest}`;
  });
}

function omitNonpublicationClaim(text) {
  if (!text || !/転載しな|転載せず|収録しない/.test(text)) return text || "";
  const sentences = String(text).split("。").map((sentence) => sentence
    .replace(/本サイトには項目本文を転載せず、?/g, "")
    .replace(/(?:が、|だが、|、)?(?:本サイト|アトラス)には転載しない/g, "")
    .replace(/(?:だが|が)転載しない/g, "")
    .replace(/項目本文は(?:アトラスに)?転載しない/g, "")
    .replace(/項目本文は収録しない/g, "")
    .replace(/^[、,\s]+|[、,\s]+$/g, "")
    .trim()).filter((sentence) => sentence);
  const joined = sentences.join("。").trim();
  if (!joined) return "";
  return joined.endsWith("。") ? joined : `${joined}。`;
}

function publishedText(scale, text) {
  return publishedItemRecord(scale?.id) ? omitNonpublicationClaim(text) : (text || "");
}

function notesBesidePublishedItems(notes) {
  const text = omitNonpublicationClaim(notes);
  return text ? `<p class="sub">${esc(text)}</p>` : "";
}

function anchorHtml(anchors) {
  if (!anchors || typeof anchors !== "object") return "";
  const labels = anchors.labels && typeof anchors.labels === "object" ? anchors.labels : null;
  const points = labels
    ? Object.keys(labels)
      .filter((key) => labels[key] != null && String(labels[key]).trim())
      .sort((a, b) => Number(a) - Number(b))
      .map((key) => `${esc(key)}＝${esc(String(labels[key]))}`)
    : [];
  const parts = [];
  if (anchors.instructions) parts.push(`<p>${esc(anchors.instructions)}</p>`);
  if (points.length) parts.push(`<p><strong>回答アンカー：</strong>${points.join("、")}</p>`);
  else if (anchors.min != null && anchors.max != null) parts.push(`<p><strong>回答アンカー：</strong>${esc(String(anchors.min))}–${esc(String(anchors.max))}</p>`);
  for (const note of Array.isArray(anchors.notes) ? anchors.notes : []) {
    if (note) parts.push(`<p class="sub">${linkifyEscaped(String(note))}</p>`);
  }
  return parts.join("");
}

function itemLicenseHtml(record) {
  const license = String(record.license || "");
  const licenseLink = record.licenseUrl
    ? `<a href="${esc(record.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(license)}</a>`
    : esc(license);
  const lead = /^CC BY \d+(?:\.\d+)?$/.test(license)
    ? `${licenseLink} の下で原典から転載。`
    : `転載条件：${licenseLink}。項目本文は原典から転載。`;
  const source = record.sourceUrl
    ? `<a href="${esc(record.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(record.sourceCitation || "")}</a>`
    : esc(record.sourceCitation || "");
  const extra = record.additionalCitation ? `<br><span class="sub">短縮版の論文：${esc(record.additionalCitation)}</span>` : "";
  const unmodified = record.unmodifiedRequired ? `<p><span class="badge warn">改変不可・引用必須</span></p>` : "";
  const questionnaire = record.questionnaireUrl ? `<p class="sub"><a href="${esc(record.questionnaireUrl)}" target="_blank" rel="noopener noreferrer">公式質問票 ↗</a></p>` : "";
  const terms = record.officialTermsUrl ? `<p class="sub"><a href="${esc(record.officialTermsUrl)}" target="_blank" rel="noopener noreferrer">公式の利用条件 ↗</a></p>` : "";
  const notice = record.licenseNotice ? `<p class="sub">${linkifyEscaped(String(record.licenseNotice))}</p>` : "";
  const location = record.sourceLocation ? `<p class="sub">${esc(record.sourceLocation)}</p>` : "";
  return `<p>${lead}${source}${extra}</p>${unmodified}${questionnaire}${terms}${notice}${location}`;
}

function publishedItemsHtml(s, record) {
  const list = record.items.map((item) => {
    const dimension = item.dimension ? `<span class="evidence-kind">${esc(item.dimension)}</span>` : "";
    const reverse = item.reverse === true ? `<span class="badge warn">逆転</span>` : "";
    const english = item.textOriginal ? `<br><span class="sub">英語（原表の併記）：${esc(item.textOriginal)}</span>` : "";
    return `<li>${dimension}${reverse}${esc(item.text)}${english}</li>`;
  }).join("");
  const stem = record.stem ? `<p>${esc(record.stem)}</p>` : "";
  return `<div class="detail-section item-reprint"><h3>尺度項目 <span class="badge">${record.items.length}項目</span></h3>${stem}<ol class="evidence-list">${list}</ol>${anchorHtml(record.anchors)}${itemLicenseHtml(record)}${notesBesidePublishedItems(s.notes)}</div>`;
}

function scaleItemsHtml(s) {
  const published = publishedItemRecord(s.id);
  if (published) return publishedItemsHtml(s, published);
  const items = s.items || [];
  if (items.length) {
    return `<div class="detail-section"><h3>尺度項目 <span class="badge">${items.length}項目</span></h3><ol class="evidence-list">${items.map((item) => {
      const text = typeof item === "string" ? item : item.text;
      const dimension = typeof item === "object" ? item.dimension : "";
      return `<li>${dimension ? `<span class="evidence-kind">${esc(dimension)}</span>` : ""}${esc(text)}</li>`;
    }).join("")}</ol>${s.notes ? `<p class="sub">${esc(s.notes)}</p>` : ""}</div>`;
  }
  if (s.itemPublicationStatus === "source-open") {
    const url = s.sourceUrl || (s.doi ? doiUrl(s) : scholarUrl(s));
    return `<div class="detail-section"><h3>尺度項目</h3><p><span class="badge">原著で公開</span></p><p>項目本文は原著・公式資料から確認できます。本サイトに翻訳版を掲載していない場合、独自翻訳を検証済み日本語版として扱わないでください。</p><p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">項目が掲載された原文を開く ↗</a></p>${s.notes ? `<p class="sub">${esc(s.notes)}</p>` : ""}</div>`;
  }
  return `<div class="detail-section"><h3>尺度項目</h3><p>掲載していません。利用条件と原典を確認してください。</p>${s.notes ? `<p class="sub">${esc(s.notes)}</p>` : ""}</div>`;
}

function japaneseEvidenceHtml(s) {
  const entries = s.japaneseEvidence || [];
  const status = labels[s.japaneseVersionStatus] || "未分類";
  const links = entries.length
    ? `<ul class="evidence-list">${entries.map((e) => `<li><span class="evidence-kind">${esc(evidenceKinds[e.kind] || "根拠文献")}</span><strong>${esc(e.label || e.title)}</strong><br><span class="sub">${esc([e.authors, e.year].filter(Boolean).join("（") + (e.authors && e.year ? "）" : ""))}</span>${e.url ? ` <a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">文献を開く ↗</a>` : ""}</li>`).join("")}</ul>`
    : "<p class=\"sub\">この尺度そのものについて、今回の確認範囲では日本語版・使用例の根拠文献を登録していません。</p>";
  return `<div class="detail-section japanese-evidence"><h3>日本語での利用・翻訳の状況</h3><p><span class="badge">${esc(status)}</span></p><p>${esc(s.japaneseStatusNote || "根拠の確認中です。")}</p>${links}</div>`;
}

function reviewUsageNoteHtml(s) {
  const entries = s.usageEvidence || [];
  if (!entries.length) return "";
  return `<div class="review-usage-note"><strong>参考：レビューでの使用数</strong><ul>${entries.map((e) => `<li>${esc(e.label)}${e.denominator ? `（対象${esc(e.denominator)}研究）` : ""}。${esc(e.title)}（${esc(e.year)}） <a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">根拠文献 ↗</a></li>`).join("")}</ul><p class="sub">そのレビューの対象期間・分野内の件数で、文献全体での使用回数ではありません。</p></div>`;
}


function psychometricEvidenceHtml(s) {
  const entries = s.psychometricEvidence || [];
  if (!entries.length) return `<div class="detail-section psychometric-evidence"><h3>信頼性・妥当性</h3><p class="sub">標本・信頼性・妥当性の詳細情報は未登録です。原典を確認してください。</p></div>`;
  return `<div class="detail-section psychometric-evidence"><h3>信頼性・妥当性</h3><ul class="evidence-list">${entries.map((e) => `<li><span class="evidence-kind">${esc(publishedText(s, e.label))}</span><strong>${esc(publishedText(s, e.result))}</strong><br><span class="sub">標本：${esc(publishedText(s, e.sample))}<br>検討：${esc(publishedText(s, e.methods))}</span>${e.url ? ` <a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">根拠を開く ↗</a>` : ""}</li>`).join("")}</ul></div>`;
}

function applicationEvidenceHtml(s) {
  const entries = s.applicationEvidence || [];
  const counts = observedItemCounts(s);
  if (!entries.length) return `<div class="detail-section application-evidence"><h3>実際の研究での使われ方</h3><p><span class="badge neutral">調査中</span></p><p>原版以外の項目数、反復利用、複数研究での再検証はまだ整理できていません。これは利用例がないという意味ではありません。</p></div>`;
  return `<div class="detail-section application-evidence"><h3>実際の研究での使われ方</h3><p><strong>確認できた項目数：</strong>${esc(counts.join("・"))}項目</p><p class="sub">原版、公式短縮版、翻訳版、研究ごとの抜粋・改変版を含みます。項目数が同じでも内容が同一とは限りません。</p><ul class="evidence-list">${entries.map((e) => `<li><span class="evidence-kind">実使用・版の根拠</span><strong>${esc(publishedText(s, e.label))}</strong><br>${esc(publishedText(s, e.summary))}<br><span class="sub">${esc(e.title)}${e.year ? `（${esc(e.year)}）` : ""}</span>${e.url ? ` <a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">根拠を開く ↗</a>` : ""}</li>`).join("")}</ul></div>`;
}

function usageStudiesHtml(s) {
  const entries = s.usageStudies || [];
  if (!entries.length) return `<div class="detail-section usage-studies"><h3>この尺度を使った先行研究</h3><p><span class="badge neutral">登録準備中</span></p><p class="sub">個別の使用研究はまだ登録していません。利用研究がないという意味ではありません。</p>${reviewUsageNoteHtml(s)}</div>`;
  const itemCounts = [...new Set(entries.map((e) => e.itemCount).filter(Boolean))].sort((a, b) => a - b);
  const languages = [...new Set(entries.map((e) => e.language).filter(Boolean))].sort();
  const years = [...new Set(entries.map((e) => e.year).filter(Boolean))].sort((a, b) => b - a);
  const controls = entries.length > 1 ? `<div class="study-filters"><label>対象・文脈<input type="search" data-study-query placeholder="例：観光、従業員、日本"></label><label>項目数<select data-study-items><option value="">すべて</option>${itemCounts.map((x) => `<option value="${x}">${x}項目</option>`).join("")}</select></label><label>言語<select data-study-language><option value="">すべて</option>${languages.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label><label>年代<select data-study-year><option value="">すべて</option>${years.map((x) => `<option value="${x}">${x}年以降</option>`).join("")}</select></label><button type="button" class="text-button" data-study-clear>条件をクリア</button></div><p class="study-filter-count"><strong data-study-visible>${entries.length}</strong>／${entries.length}件を表示</p>` : "";
  return `<div class="detail-section usage-studies"><h3>この尺度を使った先行研究 <span class="badge">${entries.length}件</span></h3>${reviewUsageNoteHtml(s)}<p class="sub">尺度開発論文の引用ではなく、本文・表・付録などで使用方法を確認できた研究です。研究文脈により項目表現や回答件法が異なる場合があります。</p>${controls}<div class="study-list">${entries.map((e) => `<article class="study-card" data-study-card data-study-items="${esc(e.itemCount || "")}" data-study-language="${esc(e.language || "")}" data-study-year="${esc(e.year || "")}" data-study-search="${esc([e.title, e.authors, e.context, e.sample, e.adaptation].filter(Boolean).join(" ").toLowerCase())}"><div class="study-card-head"><span class="evidence-kind">${esc(e.context || "利用研究")}</span><span class="badge">${esc(e.itemCount)}項目</span></div><h4>${esc(e.title)}</h4><p class="sub">${esc([e.authors, e.year].filter(Boolean).join("（") + (e.authors && e.year ? "）" : ""))}</p><dl><div><dt>対象・標本</dt><dd>${esc(e.sample || "本文を確認")}</dd></div><div><dt>回答・言語</dt><dd>${esc([e.responseFormat, e.language].filter(Boolean).join("・") || "本文を確認")}</dd></div><div><dt>使い方</dt><dd>${esc(e.adaptation || "原典に基づき使用")}</dd></div>${e.result ? `<div><dt>報告された測定情報</dt><dd>${esc(e.result)}</dd></div>` : ""}</dl>${e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">先行研究を開く ↗</a>` : ""}</article>`).join("")}</div><p class="empty-state study-filter-empty" data-study-empty hidden>条件に合う使用研究がありません。</p></div>`;
}

function bindUsageStudyFilters() {
  const section = $(".usage-studies");
  if (!section?.querySelector("[data-study-query]")) return;
  const controls = ["[data-study-query]", "[data-study-items]", "[data-study-language]", "[data-study-year]"].map((selector) => section.querySelector(selector));
  const apply = () => {
    const [queryInput, itemsInput, languageInput, yearInput] = controls;
    const query = queryInput.value.trim().toLowerCase();
    let visible = 0;
    section.querySelectorAll("[data-study-card]").forEach((card) => {
      const match = (!query || card.dataset.studySearch.includes(query))
        && (!itemsInput.value || card.dataset.studyItems === itemsInput.value)
        && (!languageInput.value || card.dataset.studyLanguage === languageInput.value)
        && (!yearInput.value || Number(card.dataset.studyYear) >= Number(yearInput.value));
      card.hidden = !match;
      if (match) visible += 1;
    });
    section.querySelector("[data-study-visible]").textContent = visible;
    section.querySelector("[data-study-empty]").hidden = visible !== 0;
  };
  controls.forEach((control) => control.addEventListener(control.matches("input") ? "input" : "change", apply));
  section.querySelector("[data-study-clear]").onclick = () => { controls.forEach((control) => (control.value = "")); apply(); };
}

function relationshipMemberFields(s) {
  return {
    name: relatedScaleName(s),
    versionType: versionTypeLabel(s),
    itemCount: `${s.itemCount}項目`,
    dimensions: dimensionsSummary(s),
    japanese: labels[s.japaneseVersionStatus] || s.japaneseVersionStatus || "未分類",
    studies: `${(s.usageStudies || []).length}件`,
  };
}

function relationshipMemberMarkup(s, role, currentId, extra = "") {
  const fields = relationshipMemberFields(s);
  const isCurrent = s.id === currentId;
  const title = isCurrent
    ? `<strong>${esc(fields.name)}</strong>`
    : `<button type="button" class="text-button" data-related-scale="${esc(s.id)}">${esc(fields.name)}</button>${extra}`;
  const row = `<tr class="${isCurrent ? "is-current" : ""}"><th>${esc(role)}</th><td>${title}</td><td>${esc(fields.versionType)}</td><td>${esc(fields.itemCount)}</td><td>${esc(fields.dimensions)}</td><td>${esc(fields.japanese)}</td><td>${esc(fields.studies)}</td></tr>`;
  const card = `<article class="relationship-card${isCurrent ? " is-current" : ""}"><div class="relationship-card-head"><span class="evidence-kind">${esc(role)}</span>${title}</div><dl><div><dt>版区分</dt><dd>${esc(fields.versionType)}</dd></div><div><dt>項目数</dt><dd>${esc(fields.itemCount)}</dd></div><div><dt>下位次元</dt><dd>${esc(fields.dimensions)}</dd></div><div><dt>日本語</dt><dd>${esc(fields.japanese)}</dd></div><div><dt>使用先行研究</dt><dd>${esc(fields.studies)}</dd></div></dl></article>`;
  return { row, card };
}

function memberComparisonHtml(members) {
  return `<div class="table-wrap relationship-table-wrap"><table class="relationship-table"><thead><tr><th>位置</th><th>尺度</th><th>版区分</th><th>項目数</th><th>下位次元</th><th>日本語</th><th>使用先行研究</th></tr></thead><tbody>${members.map((m) => m.row).join("")}</tbody></table></div><div class="relationship-cards">${members.map((m) => m.card).join("")}</div>`;
}

function scaleRelationshipHtml(s) {
  const parent = parentScaleRecord(s);
  const children = childScaleRecords(s);
  if (!parent && !children.length) return "";
  const members = [
    parent ? relationshipMemberMarkup(parent, "親尺度", s.id) : null,
    relationshipMemberMarkup(s, "この版", s.id),
    ...children.map((child) => relationshipMemberMarkup(child, "派生版", s.id)),
  ].filter(Boolean);
  const diff = parent ? `<p class="relationship-diff">${esc(parentDiffLine(s, parent))}</p>` : "";
  return `<div class="detail-section scale-relationship" id="scale-relationship"><h3>版・派生関係</h3>${diff}<p class="sub">親尺度・この版・派生版を並べています。尺度名を押すと詳細を開けます。</p>${memberComparisonHtml(members)}</div>`;
}

function alternativeScalesHtml(s) {
  const c = concepts.get(s.conceptId);
  const related = new Set([parentScaleRecord(s)?.id, ...childScaleRecords(s).map((x) => x.id)].filter(Boolean));
  const all = ATLAS_DATA.scales
    .filter((x) => x.conceptId === s.conceptId && x.id !== s.id && !related.has(x.id))
    .sort((a, b) => a.itemCount - b.itemCount || a.year - b.year);
  if (!all.length) return "";
  const shown = all.slice(0, 8);
  const compareButton = (x) => `<button type="button" class="text-button compare-mini" data-decision-compare="${esc(x.id)}">${state.compare.has(x.id) ? "比較から外す" : "比較に追加"}</button>`;
  const members = [relationshipMemberMarkup(s, "この尺度", s.id), ...shown.map((x) => relationshipMemberMarkup(x, "別候補", s.id, compareButton(x)))];
  const more = all.length > shown.length ? `<p class="sub">ほか${all.length - shown.length}件は<button type="button" class="text-button" data-detail-concept="${esc(c.id)}">概念詳細</button>で確認できます。</p>` : "";
  const relatedNote = related.size ? "版・派生関係にある尺度は上の表にあります。" : "";
  return `<div class="detail-section scale-alternatives" id="detail-alternatives"><h3>同じ概念の別候補 <span class="badge">${all.length}件</span></h3><p class="sub">${esc(c.nameJa)}を測る登録尺度を、項目数の少ない順に並べています。${relatedNote}</p>${memberComparisonHtml(members)}${more}</div>`;
}

function responseFormatParts(text) {
  const value = String(text || "未登録");
  const index = value.search(/[（(]/);
  return index > 0 ? [value.slice(0, index), value.slice(index)] : [value, ""];
}

function scaleOverviewHtml(s) {
  const dims = s.dimensions || [];
  const [responseMain, responseNote] = responseFormatParts(s.responseFormat);
  const otherCounts = observedItemCounts(s).filter((n) => n !== s.itemCount);
  const dimensionLabel = dims.length > 1 ? `${dims.length}次元` : "単一次元";
  const chips = dims.length
    ? `<ul class="dimension-chips">${dims.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>`
    : `<p class="sub">下位次元は未登録です。</p>`;
  const studies = (s.usageStudies || []).length;
  return `<div class="detail-section scale-overview" id="detail-overview"><h3>尺度の概要</h3><div class="overview-stats"><div><span>項目数</span><strong>${s.itemCount}<small>項目</small></strong><em>${otherCounts.length ? `研究では${esc(otherCounts.join("・"))}項目版も使用` : "登録版の項目数"}</em></div><div><span>下位次元</span><strong class="is-text">${esc(dimensionLabel)}</strong><em>${esc(measurementStyle(s))}</em></div><div><span>回答形式</span><strong class="is-text">${esc(responseMain)}</strong><em>${esc(responseNote)}</em></div><div><span>版区分</span><strong class="is-text">${esc(versionTypeLabel(s))}</strong><em>${esc(s.abbreviation)}・${esc(s.year)}年</em></div></div><div class="overview-dimensions"><span class="overview-label">${dims.length > 1 ? "下位次元の内訳" : "測定内容"}</span>${chips}</div><dl class="overview-meta"><div><dt>対象者</dt><dd>${esc((s.targetPopulation || []).join("、") || "未登録")}</dd></div><div><dt>日本語</dt><dd>${esc(labels[s.japaneseVersionStatus])}</dd></div><div><dt>利用条件</dt><dd>${esc(labels[s.usagePermission])}${usagePermissionNoteHtml(s)}</dd></div><div><dt>使用先行研究</dt><dd>${studies ? `${studies}件を登録` : "未登録"}</dd></div></dl></div>`;
}

function adoptionCautions(s) {
  const profile = shortFormProfile(s);
  const parent = parentScaleRecord(s);
  const cautions = [];
  if (APPLIED_SHORT_TYPES.has(s.versionType)) {
    cautions.push("後続研究内での短縮適用の可能性があります。検証済みの正式短縮版ではなく、研究内での項目削除・抜粋である場合があるため、採用根拠論文の項目構成を確認してください。");
  }
  if (parent && SHORT_OR_RESPECIFIED_TYPES.has(s.versionType)) {
    cautions.push("短縮・適用・再指定された版のため、親尺度より内容範囲や因子構造が狭い可能性があります。測りたい構成概念の幅が親尺度と同じか確認してください。");
  }
  if (s.itemCount > 12) cautions.push("登録版は項目数が多いため、複数概念調査では総項目数を確認してください。");
  if (profile.usageCounts.length && !profile.registered) cautions.push("3・4項目の使用例は原版そのものではありません。採用研究の項目選択と妥当性を確認してください。");
  if (s.japaneseVersionStatus === "related-version") {
    cautions.push("日本語の根拠は関連版に対するものです。この尺度そのものの検証済み日本語版としては扱わないでください。");
  } else if (s.japaneseVersionStatus === "usage-example") {
    cautions.push("日本語での使用・翻訳例はありますが、心理測定学的な検証済み日本語版ではありません。翻訳手続と対象への適合を確認してください。");
  } else if (s.japaneseVersionStatus === "translation-study") {
    cautions.push("日本語版の翻訳・因子構造等の検討はありますが、検証済み日本語版とは区別してください。");
  } else if (s.japaneseVersionStatus === "validated-in-development-paper") {
    cautions.push("日本語の根拠は開発論文そのものの日本サンプルです。後続の独立した標準日本語版の検証論文としては扱わないでください。");
  }
  if (!(s.usageStudies || []).length) cautions.push("このデータベースには個別の使用先行研究がまだ登録されていません。");
  if (s.japaneseVersionStatus === "unconfirmed") cautions.push("標準化された日本語版・日本語使用例は今回の確認範囲では未確認です。");
  if (s.usagePermission === "commercial") cautions.push("商用ライセンスが必要です。ライセンスなしの項目転載はできません。研究と実務で許諾の種類が分かれる場合があります。");
  if (["unknown", "permission-required"].includes(s.usagePermission)) cautions.push(s.usagePermission === "unknown" ? "利用・転載条件を原典または権利者に確認してください。" : "利用・転載前に申請要否と条件を確認してください。");
  return cautions.length ? cautions : ["登録情報だけで採用を確定せず、対象文脈・因子構造・原典の項目内容を確認してください。"];
}

function adoptionCautionsHtml(s) {
  const cautions = adoptionCautions(s);
  return `<details class="detail-section adoption-cautions" id="detail-cautions"><summary>採用前に確認すること <span class="badge">${cautions.length}件</span></summary><ul>${cautions.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>`;
}

function addDetailJumpNav() {
  const body = $("#detail-body");
  const tag = (selector, id) => { const el = body.querySelector(selector); if (el && !el.id) el.id = id; };
  tag(".usage-studies", "detail-usage");
  tag(".psychometric-evidence", "detail-psychometric");
  tag(".japanese-evidence", "detail-japanese");
  const items = [...body.querySelectorAll(".detail-section > h3")].find((h) => h.textContent.startsWith("尺度項目"))?.parentElement;
  if (items && !items.id) items.id = "detail-items";
  const targets = [
    ["detail-overview", "概要"],
    ["scale-relationship", "版・派生"],
    ["detail-alternatives", "別候補"],
    ["detail-usage", "使用研究"],
    ["detail-psychometric", "信頼性・妥当性"],
    ["detail-japanese", "日本語"],
    ["detail-items", "尺度項目"],
  ].filter(([id]) => body.querySelector("#" + id));
  body.querySelector(".detail-concept-line").insertAdjacentHTML("afterend", `<nav class="detail-jump" aria-label="詳細内の移動">${targets.map(([id, label]) => `<button type="button" data-detail-jump="${id}">${esc(label)}</button>`).join("")}</nav>`);
  body.querySelectorAll("[data-detail-jump]").forEach((button) => (button.onclick = () => body.querySelector("#" + button.dataset.detailJump)?.scrollIntoView({ block: "start", behavior: "smooth" })));
}


function applyResearchPreset(name) {
  $("#query").value = "";
  $$(".filters select").forEach((x) => (x.value = ""));
  const presets = {
    "low-burden": { "short-form-filter": "evidence", "usage-sort": "short" },
    japanese: { "japanese-filter": "available", "usage-sort": "practice" },
    practice: { "practice-filter": "usage-studies", "usage-sort": "practice" },
    diagnostic: { "measurement-style-filter": "multidimensional-deep", "usage-sort": "practice" },
  };
  Object.entries(presets[name] || {}).forEach(([id, value]) => ($(`#${id}`).value = value));
  renderScales();
  $("#result-count").scrollIntoView({ behavior: "smooth", block: "center" });
}

function relatedConceptLinks(concept, limit = 2) {
  return (concept.relatedConcepts || [])
    .map((id) => concepts.get(id))
    .filter(Boolean)
    .slice(0, limit);
}

function preferredScaleForConcept(conceptId) {
  return plannerRecommendation(conceptId, document.querySelector('[name="planner-priority"]:checked')?.value || "balanced");
}

function ensurePlannerConcept(conceptId) {
  if (!concepts.has(conceptId)) return false;
  if (!state.plannerConcepts.has(conceptId) && state.plannerConcepts.size >= MAX_COMPARE) {
    alert(`選べる概念は最大${MAX_COMPARE}件です。`);
    return false;
  }
  state.plannerConcepts.add(conceptId);
  return true;
}

function addConceptToPlannerWithRole(conceptId, role) {
  if (!ensurePlannerConcept(conceptId)) return false;
  if (role && role !== "unset") state.conceptRoles[conceptId] = role;
  const scale = preferredScaleForConcept(conceptId);
  if (scale) {
    if (!state.compare.has(scale.id) && state.compare.size >= MAX_COMPARE) {
      alert(`研究設計へ追加できる尺度は最大${MAX_COMPARE}件です。`);
    } else {
      state.compare.add(scale.id);
      if (role && role !== "unset") state.roles[scale.id] = role;
      else state.roles[scale.id] ||= state.conceptRoles[conceptId] || "unset";
      state.studyChoices[scale.id] ||= "original";
      saveDesignState();
      renderScales();
      renderCompare();
    }
  }
  renderPlannerConceptOptions();
  renderPlannerSelected();
  return true;
}

function addConceptToPlanner(conceptId) {
  if (!addConceptToPlannerWithRole(conceptId, state.conceptRoles[conceptId] || "unset")) return;
  showView("planner");
  $("#view-planner").scrollIntoView({ behavior: "smooth", block: "start" });
}

function openConceptGuide(conceptId) {
  openConcept(conceptId);
  requestAnimationFrame(() => {
    const guide = $("#detail-body .concept-decision-guide");
    if (guide) guide.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function questionSuggestionsFor(concept) {
  const byId = new Map();
  const add = (id, direction, sourceLabel, preferredRole) => {
    if (!id || id === concept.id || !concepts.has(id)) return;
    const rank = { cause: 3, outcome: 3, related: 1 };
    const prev = byId.get(id);
    if (prev && rank[prev.direction] >= rank[direction]) return;
    byId.set(id, {
      concept: concepts.get(id),
      direction,
      sourceLabel,
      preferredRole: preferredRole || null,
    });
  };
  for (const id of concept.typicalAntecedents || []) add(id, "cause", "概念レコードの典型的先行要因", "predictor");
  for (const id of concept.typicalOutcomes || []) add(id, "outcome", "概念レコードの典型的結果", "outcome");
  for (const other of ATLAS_DATA.concepts) {
    if ((other.typicalOutcomes || []).includes(concept.id)) add(other.id, "cause", "他概念の典型的結果から", "predictor");
    if ((other.typicalAntecedents || []).includes(concept.id)) add(other.id, "outcome", "他概念の典型的先行要因から", "outcome");
  }
  for (const relation of ATLAS_DATA.relations || []) {
    if (!(relation.conceptIds || []).includes(concept.id)) continue;
    const otherId = relation.conceptIds.find((id) => id !== concept.id);
    add(otherId, "related", "関係データより", null);
  }
  for (const id of concept.relatedConcepts || []) add(id, "related", "関連概念", null);
  return [...byId.values()];
}

function suggestionDirectionLabel(direction) {
  if (direction === "cause") return "原因側";
  if (direction === "outcome") return "結果側";
  return "関連する概念";
}

function selectQuestionConcept(conceptId) {
  state.selectedQuestionConceptId = conceptId;
  renderQuestionMatches();
  requestAnimationFrame(() => {
    const panel = $("#question-steps");
    if (panel) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function renderQuestionExamples() {
  const examples = (globalThis.QuestionMatch && QuestionMatch.EXAMPLE_QUERIES) || [
    "若手がすぐ辞める",
    "リピートが増えない",
    "口コミで広がらない",
  ];
  $("#question-examples").innerHTML = examples.map((text) =>
    `<button type="button" class="question-example" data-question-example="${esc(text)}">${esc(text)}</button>`
  ).join("");
  $$("[data-question-example]").forEach((button) => {
    button.onclick = () => {
      state.selectedQuestionConceptId = null;
      $("#question-query").value = button.dataset.questionExample;
      renderQuestionMatches();
      $("#question-query").focus();
    };
  });
}

function bindQuestionEmptyActions(panel) {
  $$("[data-question-retry]").forEach((button) => {
    button.onclick = () => {
      state.selectedQuestionConceptId = null;
      $("#question-query").value = button.dataset.questionRetry;
      renderQuestionMatches();
    };
  });
  const keyword = panel.querySelector("[data-focus-keyword]");
  if (keyword) keyword.onclick = () => { $("#query").focus(); $("#query").scrollIntoView({ behavior: "smooth", block: "center" }); };
  panel.querySelectorAll("[data-guide-view]").forEach((button) => {
    button.onclick = () => {
      showView(button.dataset.guideView);
      $(`#view-${button.dataset.guideView}`).scrollIntoView({ behavior: "smooth", block: "start" });
    };
  });
}

function renderQuestionSteps(concept) {
  const suggestions = questionSuggestionsFor(concept);
  const causes = suggestions.filter((row) => row.direction === "cause").slice(0, 4);
  const relatedOnly = suggestions.filter((row) => row.direction === "related").slice(0, 4);
  const causePool = causes.length ? causes : relatedOnly;
  const hasDirectional = suggestions.some((row) => row.direction === "cause" || row.direction === "outcome");
  const outcomeRole = state.conceptRoles[concept.id] === "outcome" || [...state.compare].some((scaleId) => {
    const scale = ATLAS_DATA.scales.find((s) => s.id === scaleId);
    return scale?.conceptId === concept.id && state.roles[scaleId] === "outcome";
  });

  const causeCards = causePool.length
    ? causePool.map((row) => {
      const role = row.preferredRole || "predictor";
      const roleLabel = roleLabels[role] || roleLabels.predictor;
      return `<li class="question-cause-item">
        <div>
          <strong>${esc(row.concept.nameJa)}</strong>
          <span class="question-cause-meta">${esc(suggestionDirectionLabel(row.direction))}・${esc(row.sourceLabel)}</span>
        </div>
        <div class="question-cause-actions">
          <button type="button" class="secondary-action" data-step-add-cause="${esc(row.concept.id)}" data-step-role="${esc(role)}">${esc(roleLabel)}として追加</button>
        </div>
      </li>`;
    }).join("")
    : `<li class="question-cause-empty">この概念の関係データはまだ拡充中です。下の検索から関連しそうな概念を自分で選び、説明変数などとして追加してください。</li>`;

  return `<section id="question-steps" class="question-steps" aria-label="この問いを研究にする手順">
    <div class="question-steps-head">
      <strong>この問いを研究にする手順</strong>
      <span>選んだ概念：${esc(concept.nameJa)}</span>
    </div>
    <ol class="question-step-list">
      <li>
        <div class="question-step-title"><span>①</span><strong>問いにいちばん近い概念を「結果（目的変数）」にする</strong></div>
        <p>${esc(concept.nameJa)} を目的変数の候補にします。</p>
        <button type="button" class="primary-action" data-step-outcome="${esc(concept.id)}">${outcomeRole ? "目的変数として追加済み" : "目的変数として研究設計へ追加"}</button>
      </li>
      <li>
        <div class="question-step-title"><span>②</span><strong>原因になりそうな概念を1〜2個足す</strong></div>
        <p>登録済みのデータからの候補です。因果を断定するものではありません。</p>
        ${!hasDirectional && causePool.length ? `<p class="question-step-note">方向が記録されていないため「関連する概念」として示しています。</p>` : ""}
        <ul class="question-cause-list">${causeCards}</ul>
        <label class="search-box question-manual-cause"><span>自分で原因概念を探す</span>
          <input id="question-cause-query" type="search" placeholder="例：ブランド信頼、心理的安全性" autocomplete="off">
        </label>
        <div id="question-cause-options" class="question-cause-options" aria-live="polite"></div>
      </li>
      <li>
        <div class="question-step-title"><span>③</span><strong>研究設計で尺度を選び、項目数と回答時間を確かめる</strong></div>
        <p>設計アシスタントで候補尺度を比較し、合計項目数の目安を確認します。</p>
        <button type="button" class="secondary-action" data-step-open-planner>設計アシスタントを開く</button>
      </li>
      <li>
        <div class="question-step-title"><span>④</span><strong>設計を書き出して指導者に仮説を見てもらい、調査を実施する</strong></div>
        <p>研究設計画面の選択内容をCSV/JSONで出力できます。</p>
        <div class="question-step-export">
          <button type="button" class="secondary-action" data-step-export="csv">設計をCSV出力</button>
          <button type="button" class="secondary-action" data-step-export="json">設計をJSON出力</button>
          <button type="button" class="text-button" data-step-open-compare>研究設計画面を開く</button>
        </div>
      </li>
    </ol>
  </section>`;
}

function renderManualCauseOptions(focusConceptId) {
  const box = $("#question-cause-options");
  const input = $("#question-cause-query");
  if (!box || !input) return;
  const query = input.value.trim().toLowerCase();
  if (!query) {
    box.innerHTML = "";
    return;
  }
  const rows = ATLAS_DATA.concepts.filter((c) => {
    if (c.id === focusConceptId) return false;
    const haystack = [c.nameJa, c.nameEn, c.definitionJa, c.domain].join(" ").toLowerCase();
    return haystack.includes(query);
  }).slice(0, 8);
  box.innerHTML = rows.map((c) =>
    `<button type="button" data-manual-cause="${esc(c.id)}"><strong>${esc(c.nameJa)}</strong><span>${esc(c.domain)}・説明変数として追加</span></button>`
  ).join("") || `<p class="sub">一致する概念がありません。</p>`;
  $$("[data-manual-cause]").forEach((button) => {
    button.onclick = () => {
      addConceptToPlannerWithRole(button.dataset.manualCause, "predictor");
      renderQuestionMatches();
    };
  });
}

function bindQuestionStepActions(concept) {
  const outcome = document.querySelector("[data-step-outcome]");
  if (outcome) {
    outcome.onclick = () => {
      addConceptToPlannerWithRole(concept.id, "outcome");
      renderQuestionMatches();
    };
  }
  $$("[data-step-add-cause]").forEach((button) => {
    button.onclick = () => {
      addConceptToPlannerWithRole(button.dataset.stepAddCause, button.dataset.stepRole || "predictor");
      renderQuestionMatches();
    };
  });
  const openPlanner = document.querySelector("[data-step-open-planner]");
  if (openPlanner) {
    openPlanner.onclick = () => {
      ensurePlannerConcept(concept.id);
      renderPlannerConceptOptions();
      renderPlannerSelected();
      showView("planner");
      $("#view-planner").scrollIntoView({ behavior: "smooth", block: "start" });
    };
  }
  const openCompare = document.querySelector("[data-step-open-compare]");
  if (openCompare) openCompare.onclick = () => {
    showView("compare");
    $("#view-compare").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  $$("[data-step-export]").forEach((button) => {
    button.onclick = () => {
      const scales = [...state.compare].map((id) => ATLAS_DATA.scales.find((s) => s.id === id)).filter(Boolean);
      if (!scales.length) {
        alert("先に概念を研究設計へ追加してください。");
        return;
      }
      showView("compare");
      exportResearchDesign(scales, button.dataset.stepExport);
    };
  });
  const causeInput = $("#question-cause-query");
  if (causeInput) {
    causeInput.oninput = () => renderManualCauseOptions(concept.id);
  }
}

function renderQuestionMatches() {
  const panel = $("#question-results");
  if (!panel || !globalThis.QuestionMatch) return;
  const query = $("#question-query").value.trim();
  if (!query) {
    state.selectedQuestionConceptId = null;
    panel.innerHTML = "";
    return;
  }
  const matches = QuestionMatch.matchConceptsByQuestion(ATLAS_DATA.concepts, query, { limit: 8 });
  if (!matches.length) {
    state.selectedQuestionConceptId = null;
    panel.innerHTML = `<div class="question-empty empty-state compact" role="status">
      <strong>近い概念が見つかりませんでした。</strong>
      <span>別の言い方で試し、キーワード検索や概念一覧も併用してください。</span>
      <div class="question-empty-actions">
        <button type="button" class="text-button" data-question-retry="若手がすぐ辞める">例：若手がすぐ辞める</button>
        <button type="button" class="text-button" data-question-retry="リピートが増えない">例：リピートが増えない</button>
        <button type="button" class="text-button" data-question-retry="広告を見てもらえていない">例：広告を見てもらえていない</button>
        <button type="button" class="text-button" data-focus-keyword>キーワード検索へ</button>
        <button type="button" class="text-button" data-guide-view="concepts">概念一覧を見る</button>
      </div>
    </div>`;
    bindQuestionEmptyActions(panel);
    return;
  }
  if (state.selectedQuestionConceptId && !matches.some((row) => row.concept.id === state.selectedQuestionConceptId)) {
    state.selectedQuestionConceptId = null;
  }
  const selected = concepts.get(state.selectedQuestionConceptId);
  panel.innerHTML = `<p class="question-result-count"><strong>${matches.length}件</strong>の候補概念${selected ? ` ／ 選択中：${esc(selected.nameJa)}` : " ／ 候補を選ぶと下に手順が出ます"}</p>
    <div class="question-result-list">${matches.map(({ concept, matchedPhrases }) => {
      const related = relatedConceptLinks(concept, 2);
      const isSelected = state.selectedQuestionConceptId === concept.id;
      return `<article class="question-result-card${isSelected ? " selected" : ""}">
        <div class="question-result-head">
          <span class="badge">${esc(concept.domain)}</span>
          <h3>${esc(concept.nameJa)}</h3>
          <p class="sub">${esc(concept.nameEn)}</p>
        </div>
        <p class="question-hit-label">当たった言い方</p>
        <ul class="question-hit-phrases">${matchedPhrases.map((phrase) => `<li><mark>${esc(phrase)}</mark></li>`).join("") || "<li>名称・定義との部分一致</li>"}</ul>
        ${related.length ? `<p class="question-related"><span>関連</span>${related.map((item) => `<button type="button" class="text-button" data-question-related="${esc(item.id)}">${esc(item.nameJa)}</button>`).join("")}</p>` : ""}
        <div class="question-result-actions">
          <button type="button" class="primary-action" data-question-select="${esc(concept.id)}">${isSelected ? "この概念で手順を表示中" : "この概念で進める"}</button>
          <button type="button" class="secondary-action" data-question-concept="${esc(concept.id)}">概念を見る</button>
          ${concept.decisionGuide ? `<button type="button" class="secondary-action" data-question-guide="${esc(concept.id)}">選択ガイド</button>` : ""}
        </div>
      </article>`;
    }).join("")}</div>
    ${selected ? renderQuestionSteps(selected) : ""}`;
  $$("[data-question-select]").forEach((button) => (button.onclick = () => selectQuestionConcept(button.dataset.questionSelect)));
  $$("[data-question-concept]").forEach((button) => (button.onclick = () => openConcept(button.dataset.questionConcept)));
  $$("[data-question-guide]").forEach((button) => (button.onclick = () => openConceptGuide(button.dataset.questionGuide)));
  $$("[data-question-related]").forEach((button) => (button.onclick = () => openConcept(button.dataset.questionRelated)));
  if (selected) bindQuestionStepActions(selected);
}

function init() {
  const usageStudyCount = ATLAS_DATA.scales.reduce((total, scale) => total + (scale.usageStudies || []).length, 0);
  $("#atlas-version").textContent = `v${ATLAS_DATA.meta.version} 実データ版`;
  $("#atlas-counts").textContent = `${ATLAS_DATA.concepts.length}概念・${ATLAS_DATA.scales.length}尺度・個別使用研究${usageStudyCount}件`;
  $("#footer-version").textContent = `v${ATLAS_DATA.meta.version}`;
  const domains = [...new Set(ATLAS_DATA.concepts.map((c) => c.domain))];
  domains.forEach((d) => {
    $("#domain-filter").insertAdjacentHTML("beforeend", `<option>${esc(d)}</option>`);
    $("#coverage-domain").insertAdjacentHTML("beforeend", `<option>${esc(d)}</option>`);
    $("#concept-domain").insertAdjacentHTML("beforeend", `<option>${esc(d)}</option>`);
  });
  ["query", "domain-filter", "japanese-filter", "practice-filter", "short-form-filter", "measurement-style-filter", "permission-filter", "items-filter", "usage-sort"].forEach((id) => $("#" + id).addEventListener(id === "query" ? "input" : "change", renderScales));
  $("#clear-filters").onclick = () => { $("#query").value = ""; $$(".filters select").forEach((x) => (x.value = "")); renderScales(); };
  $$('[data-preset]').forEach((button) => (button.onclick = () => applyResearchPreset(button.dataset.preset)));
  $$('[data-guide-view]').forEach((button) => (button.onclick = () => {
    const view = button.dataset.guideView;
    showView(view);
    $(`#view-${view}`).scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  const filterDisclosure = document.querySelector(".filter-disclosure");
  if (filterDisclosure) {
    const compact = matchMedia("(max-width: 640px)");
    const collapseIfCompact = () => { if (compact.matches) filterDisclosure.open = false; };
    collapseIfCompact();
    compact.addEventListener("change", collapseIfCompact);
  }
  $("#export-csv").onclick = exportCsv;
  $("#export-json").onclick = exportJson;
  $("#coverage-domain").onchange = renderCoverage;
  $("#coverage-gap").onchange = renderCoverage;
  $("#concept-query").oninput = renderConcepts;
  $("#concept-domain").onchange = renderConcepts;
  $("#concept-guide-filter").onchange = renderConcepts;
  $("#planner-concept-query").oninput = renderPlannerConceptOptions;
  $("#planner-form").onsubmit = (event) => { event.preventDefault(); renderPlannerResults(); };
  $("#planner-clear").onclick = clearPlanner;
  renderQuestionExamples();
  const questionInput = $("#question-query");
  if (questionInput) {
    questionInput.addEventListener("input", renderQuestionMatches);
    questionInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        renderQuestionMatches();
      }
    });
  }
  $$(".tab").forEach((b) => (b.onclick = () => showView(b.dataset.view)));
  $(".dialog-close").onclick = () => $("#detail-dialog").close();
  $("#detail-dialog").onclick = (e) => { if (e.target === $("#detail-dialog")) $("#detail-dialog").close(); };
  renderScales(); renderConcepts(); renderCoverage(); renderCompare(); renderPlannerConceptOptions(); renderPlannerSelected();
}

function downloadFile(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

function saveDesignState() {
  try {
    localStorage.setItem(DESIGN_STORAGE_KEY, JSON.stringify({
      scaleIds: [...state.compare],
      roles: state.roles,
      notes: state.notes,
      studyChoices: state.studyChoices,
      savedAt: new Date().toISOString(),
    }));
  } catch {
    // 保存容量やブラウザ設定で失敗しても、画面上の比較は継続する。
  }
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function exportRows() {
  return filtered().map((s) => {
    const c = concepts.get(s.conceptId);
    return {
      id: s.id,
      concept_ja: c.nameJa,
      concept_en: c.nameEn,
      domain: c.domain,
      scale_name: s.name,
      abbreviation: s.abbreviation,
      authors: s.authors.join("; "),
      year: s.year,
      item_count: s.itemCount,
      dimensions: s.dimensions.join("; "),
      response_format: s.responseFormat,
      observed_item_counts: observedItemCounts(s).join("; "),
      practice_summary: practiceSummary(s),
      application_evidence_count: (s.applicationEvidence || []).length,
      individual_usage_studies_count: (s.usageStudies || []).length,
      individual_usage_study_titles: (s.usageStudies || []).map((e) => e.title).join("; "),
      japanese_status: labels[s.japaneseVersionStatus] || s.japaneseVersionStatus,
      usage_study_count: (s.usageEvidence || [])[0]?.count ?? "",
      source_title: s.sourceTitle,
      journal: s.journal,
      doi: s.doi,
      google_scholar_url: scholarUrl(s),
      record_status: s.recordStatus,
      verified_at: s.verifiedAt || ATLAS_DATA.meta.updated,
    };
  });
}

function exportCsv() {
  const rows = exportRows();
  if (!rows.length) return alert("出力できる検索結果がありません。");
  const headers = Object.keys(rows[0]);
  const csv = [headers.map(csvCell).join(","), ...rows.map((row) => headers.map((key) => csvCell(row[key])).join(","))].join("\r\n");
  downloadFile(`management-scale-atlas-${new Date().toISOString().slice(0, 10)}.csv`, `\uFEFF${csv}`, "text/csv;charset=utf-8");
}

function exportJson() {
  const scales = filtered();
  if (!scales.length) return alert("出力できる検索結果がありません。");
  const conceptIds = new Set(scales.map((s) => s.conceptId));
  const data = {
    meta: { ...ATLAS_DATA.meta, exportedAt: new Date().toISOString(), exportScope: "current-filtered-results" },
    concepts: ATLAS_DATA.concepts.filter((c) => conceptIds.has(c.id)),
    scales,
  };
  downloadFile(`management-scale-atlas-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data, null, 2), "application/json;charset=utf-8");
}

function showView(name) {
  $$(".tab").forEach((x) => {
    const on = x.dataset.view === name;
    x.classList.toggle("active", on);
    if (on) x.setAttribute("aria-current", "page");
    else x.removeAttribute("aria-current");
  });
  $$(".view").forEach((x) => x.classList.toggle("active", x.id === `view-${name}`));
}

function filtered() {
  const q = $("#query").value.trim().toLowerCase();
  const domain = $("#domain-filter").value;
  const jp = $("#japanese-filter").value;
  const practice = $("#practice-filter").value;
  const permission = $("#permission-filter").value;
  const shortForm = $("#short-form-filter").value;
  const style = $("#measurement-style-filter").value;
  const max = Number($("#items-filter").value || Infinity);
  const scales = ATLAS_DATA.scales.filter((s) => {
    const c = concepts.get(s.conceptId);
    const evidenceText = [...(s.japaneseEvidence || []), ...(s.applicationEvidence || []), ...(s.usageStudies || [])].map((e) => [e.label, e.title, e.authors, e.summary, e.context, e.sample].join(" ")).join(" ");
    const hay = [s.name, s.abbreviation, ...s.authors, ...s.targetPopulation, c.nameJa, c.nameEn, s.japaneseStatusNote, evidenceText].join(" ").toLowerCase();
    const japaneseMatch = !jp || (jp === "available" ? s.japaneseVersionStatus !== "unconfirmed" : jp === "verified" ? verifiedJapaneseStatuses.has(s.japaneseVersionStatus) : s.japaneseVersionStatus === jp);
    const permissionMatch = !permission || (permission === "research" ? s.usagePermission === "research-use" : permission === "permission" ? s.usagePermission === "permission-required" : s.usagePermission === permission);
    const practiceMatch = !practice || (practice === "documented" ? (s.applicationEvidence || []).length || (s.usageEvidence || []).length || (s.usageStudies || []).length : practice === "usage-studies" ? (s.usageStudies || []).length : practice === "review" ? (s.usageEvidence || []).length || (s.applicationEvidence || []).some((e) => e.evidenceType?.includes("review") || ["meta-analysis", "comparative-validation"].includes(e.evidenceType)) : practice === "jp-validated" ? s.japaneseVersionStatus === "validated" : true);
    const shortProfile = shortFormProfile(s);
    const shortFormMatch = !shortForm || (shortForm === "registered" ? shortProfile.registered : shortForm === "usage" ? shortProfile.usageCounts.length : shortProfile.registered || shortProfile.usageCounts.length || shortProfile.evidenceCounts.length);
    return (!q || hay.includes(q)) && (!domain || c.domain === domain) && (!style || measurementStyleKey(s) === style) && japaneseMatch && practiceMatch && permissionMatch && shortFormMatch && s.itemCount <= max;
  });
  if ($("#usage-sort").value === "usage") scales.sort((a, b) => (b.usageStudies || []).length - (a.usageStudies || []).length);
  if ($("#usage-sort").value === "year-new") scales.sort((a, b) => b.year - a.year);
  if ($("#usage-sort").value === "year-old") scales.sort((a, b) => a.year - b.year);
  if ($("#usage-sort").value === "practice") scales.sort((a, b) => practiceScore(b) - practiceScore(a));
  if ($("#usage-sort").value === "short") scales.sort((a, b) => shortFormScore(b) - shortFormScore(a));
  return scales;
}

function scaleCard(s) {
  const c = concepts.get(s.conceptId);
  const selected = state.compare.has(s.id);
  const evidenceCount = (s.japaneseEvidence || []).length;
  const psychometricCount = (s.psychometricEvidence || []).length;
  const shortLabel = shortFormLabel(s);
  return `<article class="scale-card"><p class="card-kicker">${esc(c.nameJa)} / ${esc(c.nameEn)}</p><h3>${esc(s.name)}</h3><p class="sub">${esc(s.abbreviation)} ・ ${s.year}年 ・ 書誌確認済み</p><div class="badges"><span class="badge">登録版 ${s.itemCount}項目</span><span class="badge">${esc(measurementStyle(s))}</span><span class="badge">${esc(versionTypeLabel(s))}</span><span class="badge">${esc(labels[s.japaneseVersionStatus])}</span><span class="badge warn">${esc(labels[s.usagePermission])}</span>${shortLabel ? `<span class="badge short-form-badge">${esc(shortLabel)}</span>` : ""}${(s.usageStudies || []).length ? `<span class="badge study-badge">使用先行研究 ${s.usageStudies.length}件</span>` : ""}</div><div class="card-meta"><p class="practice-summary">${esc(practiceSummary(s))}</p><p class="jp-summary">日本語情報：${esc(labels[s.japaneseVersionStatus])}${evidenceCount ? `（根拠${evidenceCount}件）` : ""}${psychometricCount ? ` ／ 測定情報${psychometricCount}件` : ""}</p></div>${sourceLinks(s)}<div class="card-actions"><button class="detail-button" type="button" data-scale="${s.id}">詳細を見る</button><button class="compare-button ${selected ? "selected" : ""}" type="button" data-compare="${s.id}">${selected ? "比較から外す" : "比較に追加"}</button></div></article>`;
}

function bindCards() {
  $$("[data-scale]").forEach((b) => (b.onclick = () => openScale(b.dataset.scale)));
  $$("[data-compare]").forEach((b) => (b.onclick = () => toggleCompare(b.dataset.compare)));
}

function renderScales() {
  const scales = filtered();
  $("#result-count").textContent = `${scales.length}件（全${ATLAS_DATA.scales.length}件）`;
  $("#scale-list").innerHTML = scales.map(scaleCard).join("") || '<div class="empty-state"><strong>条件に合う尺度がありません。</strong><span>キーワードや絞り込みを変えると、候補が表示されます。</span></div>';
  bindCards();
}

function renderConcepts() {
  const query = $("#concept-query").value.trim().toLowerCase();
  const domain = $("#concept-domain").value;
  const guideFilter = $("#concept-guide-filter").value;
  const rows = ATLAS_DATA.concepts.filter((c) => {
    const scaleCount = ATLAS_DATA.scales.filter((s) => s.conceptId === c.id).length;
    const haystack = [c.nameJa, c.nameEn, c.definitionJa, c.domain].join(" ").toLowerCase();
    return (!query || haystack.includes(query)) && (!domain || c.domain === domain) && (!guideFilter || (guideFilter === "available" ? c.decisionGuide : scaleCount > 1));
  });
  $("#concept-result-count").textContent = `${rows.length}概念（全${ATLAS_DATA.concepts.length}概念）`;
  $("#concept-list").innerHTML = rows.map((c) => { const scaleCount = ATLAS_DATA.scales.filter((s) => s.conceptId === c.id).length; return `<article class="concept-card" data-concept="${c.id}" role="button" tabindex="0"><div class="concept-card-head"><span class="badge">${esc(c.domain)}</span>${c.decisionGuide ? '<span class="badge guide-badge">目的別ガイドあり</span>' : ""}</div><h3>${esc(c.nameJa)}</h3><p class="sub">${esc(c.nameEn)}</p><p>${esc(c.definitionJa)}</p><p><strong>${scaleCount}尺度</strong>${scaleCount > 1 ? "から比較可能" : "を登録"}</p></article>`; }).join("") || '<div class="empty-state"><strong>条件に合う概念がありません。</strong><span>検索語や領域の条件を変えてみてください。</span></div>';
  $$("[data-concept]").forEach((x) => {
    x.onclick = () => openConcept(x.dataset.concept);
    x.onkeydown = (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openConcept(x.dataset.concept);
      }
    };
  });
}

function renderPlannerConceptOptions() {
  const query = $("#planner-concept-query").value.trim().toLowerCase();
  const rows = ATLAS_DATA.concepts.filter((c) => {
    const haystack = [c.nameJa, c.nameEn, c.definitionJa, c.domain].join(" ").toLowerCase();
    return !query || haystack.includes(query);
  }).slice(0, query ? 18 : 12);
  $("#planner-concept-options").innerHTML = rows.map((c) => `<button type="button" data-planner-concept="${c.id}" class="${state.plannerConcepts.has(c.id) ? "selected" : ""}"><strong>${esc(c.nameJa)}</strong><span>${esc(c.domain)}・${ATLAS_DATA.scales.filter((s) => s.conceptId === c.id).length}尺度</span></button>`).join("");
  $$("[data-planner-concept]").forEach((button) => (button.onclick = () => togglePlannerConcept(button.dataset.plannerConcept)));
}

function renderPlannerSelected() {
  const selected = [...state.plannerConcepts].map((id) => concepts.get(id)).filter(Boolean);
  $("#planner-selected-concepts").innerHTML = selected.length ? `<strong>選択中 ${selected.length}概念</strong><div>${selected.map((c) => `<button type="button" data-planner-remove="${c.id}">${esc(c.nameJa)} <span aria-hidden="true">×</span></button>`).join("")}</div>` : '<span class="sub">まだ概念を選択していません。</span>';
  $$("[data-planner-remove]").forEach((button) => (button.onclick = () => togglePlannerConcept(button.dataset.plannerRemove)));
}

function togglePlannerConcept(id) {
  if (state.plannerConcepts.has(id)) state.plannerConcepts.delete(id);
  else if (state.plannerConcepts.size < MAX_COMPARE) state.plannerConcepts.add(id);
  else return alert(`選べる概念は最大${MAX_COMPARE}件です。`);
  renderPlannerConceptOptions();
  renderPlannerSelected();
}

function clearPlanner() {
  state.plannerConcepts.clear();
  state.conceptRoles = {};
  $("#planner-concept-query").value = "";
  $("#planner-results").hidden = true;
  $("#planner-empty").hidden = false;
  renderPlannerConceptOptions();
  renderPlannerSelected();
}

function renderPlannerResults() {
  const priority = document.querySelector('[name="planner-priority"]:checked')?.value || "balanced";
  const limit = Number($("#planner-item-limit").value);
  const recommendations = [...state.plannerConcepts].map((id) => ({ concept: concepts.get(id), scale: plannerRecommendation(id, priority) })).filter((row) => row.concept && row.scale);
  if (!recommendations.length) return alert("測りたい概念を1つ以上選んでください。");
  const totalItems = recommendations.reduce((sum, row) => sum + row.scale.itemCount, 0);
  const over = totalItems > limit;
  $("#planner-empty").hidden = true;
  $("#planner-results").hidden = false;
  $("#planner-results").innerHTML = `<div class="planner-summary ${over ? "over" : "within"}"><div><span>自動候補</span><strong>${recommendations.length}尺度</strong></div><div><span>合計項目数</span><strong>${totalItems}項目</strong></div><div><span>目安上限</span><strong>${limit}項目</strong></div><p>${over ? `目安を${totalItems - limit}項目超えています。各候補の「別候補」で短い尺度を比較してください。` : `目安内です。残り${limit - totalItems}項目分を属性項目・操作チェック等に使えます。`}</p></div><div class="planner-result-list">${recommendations.map(({ concept, scale }) => { const alternatives = ATLAS_DATA.scales.filter((s) => s.conceptId === concept.id && s.id !== scale.id).sort((a, b) => plannerScaleScore(b, priority) - plannerScaleScore(a, priority)).slice(0, 3); const warnings = plannerWarnings(scale); return `<article><div class="planner-result-head"><div><span class="badge">${esc(concept.nameJa)}</span><h3>${esc(scale.name)}</h3><p>${esc(scale.abbreviation)}・${scale.itemCount}項目・${esc(labels[scale.japaneseVersionStatus])}</p></div><button type="button" class="compare-button ${state.compare.has(scale.id) ? "selected" : ""}" data-planner-add="${scale.id}">${state.compare.has(scale.id) ? "研究設計に追加済み" : "研究設計に追加"}</button></div><p class="practice-summary">${esc(practiceSummary(scale))}</p>${warnings.length ? `<ul class="planner-warnings">${warnings.map((warning) => `<li>${esc(warning)}</li>`).join("")}</ul>` : '<p class="planner-ready">主要な根拠項目が登録済みです。</p>'}${alternatives.length ? `<details><summary>同じ概念の別候補</summary>${alternatives.map((alternative) => `<button type="button" class="text-button" data-planner-detail="${alternative.id}">${esc(alternative.abbreviation)}（${alternative.itemCount}項目）</button>`).join("")}</details>` : ""}<button type="button" class="text-button" data-planner-detail="${scale.id}">根拠と注意点を確認 →</button></article>`; }).join("")}</div><div class="planner-finish"><button type="button" id="planner-add-all" class="primary-action">候補をまとめて研究設計へ追加</button><button type="button" data-guide-view="compare" class="secondary-action">研究設計を確認</button></div>`;
  $$('[data-planner-add]').forEach((button) => (button.onclick = () => { toggleCompare(button.dataset.plannerAdd); renderPlannerResults(); }));
  $$('[data-planner-detail]').forEach((button) => (button.onclick = () => openScale(button.dataset.plannerDetail)));
  $("#planner-add-all").onclick = () => addPlannerRecommendations(recommendations.map((row) => row.scale.id));
  $("#planner-results [data-guide-view]").onclick = () => showView("compare");
}

function addPlannerRecommendations(ids) {
  const missing = ids.filter((id) => !state.compare.has(id));
  if (state.compare.size + missing.length > MAX_COMPARE) return alert(`研究設計へ追加できる尺度は最大${MAX_COMPARE}件です。現在の選択を減らしてください。`);
  missing.forEach((id) => {
    state.compare.add(id);
    const scale = ATLAS_DATA.scales.find((s) => s.id === id);
    const preset = scale ? state.conceptRoles[scale.conceptId] : null;
    state.roles[id] ||= preset || "unset";
    state.studyChoices[id] ||= "original";
  });
  saveDesignState();
  renderScales();
  renderCompare();
  renderPlannerResults();
}

function coverageRecord(c) {
  const scales = ATLAS_DATA.scales.filter((s) => s.conceptId === c.id);
  const short = scales.filter((s) => {
    const profile = shortFormProfile(s);
    return profile.registered || profile.usageCounts.length || profile.evidenceCounts.length;
  }).length;
  const usageScales = scales.filter((s) => (s.usageStudies || []).length).length;
  const usageStudies = scales.reduce((sum, s) => sum + (s.usageStudies || []).length, 0);
  const japanese = scales.filter((s) => s.japaneseVersionStatus !== "unconfirmed").length;
  const psychometric = scales.filter((s) => (s.psychometricEvidence || []).length).length;
  const permission = scales.filter((s) => s.usagePermission !== "unknown").length;
  const publishedItems = scales.filter((s) => scaleHasPublishedItemText(s)).length;
  return { concept: c, scales, short, usageScales, usageStudies, japanese, psychometric, permission, publishedItems };
}

function coverageCell(count, total, detail = "") {
  const className = total === 0 || count === 0 ? "gap" : count === total ? "ready" : "partial";
  return `<span class="coverage-cell ${className}"><strong>${count}／${total}尺度</strong>${detail ? `<small>${esc(detail)}</small>` : ""}</span>`;
}

function renderCoverage() {
  const allScales = ATLAS_DATA.scales;
  const withShort = allScales.filter((s) => { const p = shortFormProfile(s); return p.registered || p.usageCounts.length || p.evidenceCounts.length; }).length;
  const withUsage = allScales.filter((s) => (s.usageStudies || []).length).length;
  const withJapanese = allScales.filter((s) => s.japaneseVersionStatus !== "unconfirmed").length;
  const withPsychometric = allScales.filter((s) => (s.psychometricEvidence || []).length).length;
  const knownPermission = allScales.filter((s) => s.usagePermission !== "unknown").length;
  const withItems = allScales.filter((s) => scaleHasPublishedItemText(s)).length;
  $("#coverage-summary").innerHTML = [
    ["3・4項目候補の根拠", withShort], ["個別使用研究あり", withUsage], ["日本語情報あり", withJapanese],
    ["測定検証情報あり", withPsychometric], ["利用条件を登録", knownPermission], ["項目本文を掲載", withItems],
  ].map(([label, count]) => `<div><span>${label}</span><strong>${count}<small>／${allScales.length}尺度</small></strong></div>`).join("");
  const domain = $("#coverage-domain").value;
  const gap = $("#coverage-gap").value;
  const rows = ATLAS_DATA.concepts.map(coverageRecord).filter((row) => {
    if (domain && row.concept.domain !== domain) return false;
    if (gap === "usage" && row.usageScales !== 0) return false;
    if (gap === "japanese" && row.japanese !== 0) return false;
    if (gap === "psychometric" && row.psychometric !== 0) return false;
    if (gap === "permission" && row.permission === row.scales.length) return false;
    if (gap === "items" && row.publishedItems === row.scales.length) return false;
    return true;
  });
  $("#coverage-table").innerHTML = `<thead><tr><th>概念</th><th>尺度数</th><th>3・4項目候補</th><th>個別使用研究</th><th>日本語情報</th><th>測定検証</th><th>利用条件</th><th>項目本文</th></tr></thead><tbody>${rows.map((row) => `<tr><th><span class="coverage-domain">${esc(row.concept.domain)}</span><button type="button" class="text-button coverage-concept" data-coverage-concept="${esc(row.concept.id)}">${esc(row.concept.nameJa)}</button></th><td><strong>${row.scales.length}</strong>尺度</td><td>${coverageCell(row.short, row.scales.length)}</td><td>${coverageCell(row.usageScales, row.scales.length, `${row.usageStudies}研究`)}</td><td>${coverageCell(row.japanese, row.scales.length)}</td><td>${coverageCell(row.psychometric, row.scales.length)}</td><td>${coverageCell(row.permission, row.scales.length)}</td><td>${coverageCell(row.publishedItems, row.scales.length)}</td></tr>`).join("") || `<tr><td colspan="8">条件に合う概念がありません。</td></tr>`}</tbody>`;
  $$('[data-coverage-concept]').forEach((button) => (button.onclick = () => {
    const c = concepts.get(button.dataset.coverageConcept);
    $("#query").value = c.nameJa;
    $$(".filters select").forEach((x) => (x.value = ""));
    renderScales();
    showView("search");
    $("#result-count").scrollIntoView({ behavior: "smooth", block: "center" });
  }));
}

function usagePermissionNoteHtml(scale) {
  const note = ["license", "usageNote", "permissionNote", "usagePermissionNote"]
    .map((key) => scale?.[key])
    .find((value) => typeof value === "string" && value.trim());
  if (!note) return "";
  const html = esc(note.trim()).replace(/https?:\/\/[^\s<]+/g, (url) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
  return `<p class="sub">${html}</p>`;
}

function openScale(id) {
  const s = ATLAS_DATA.scales.find((x) => x.id === id);
  const c = concepts.get(s.conceptId);
  $("#detail-body").innerHTML = `<p class="sub">尺度詳細・${esc(recordStatusLabels[s.recordStatus] || s.recordStatus)}</p><h2 class="detail-title">${esc(s.name)}</h2><p class="detail-concept-line">${esc(c.nameJa)} / ${esc(c.nameEn)}</p><div class="detail-section source-summary"><h3>原典・文献情報</h3><p><strong>${esc(s.sourceTitle || "原典タイトル未登録")}</strong><br><span class="sub">${esc(s.authors.join("、"))}（${s.year}）${s.journal ? `・${esc(s.journal)}` : ""}</span></p>${sourceLinks(s)}</div>${scaleOverviewHtml(s)}${scaleRelationshipHtml(s)}${alternativeScalesHtml(s)}${adoptionCautionsHtml(s)}<div class="sample-notice detail-scope-note"><strong>確認範囲：</strong>原典、DOI、登録版の項目数、下位次元を確認しています。実使用版、日本語情報、使用先行研究、心理測定情報は根拠の強さを区別します。<br><span class="sub">最終確認日：${esc(s.verifiedAt || ATLAS_DATA.meta.updated)}</span></div>${usageStudiesHtml(s)}${applicationEvidenceHtml(s)}${psychometricEvidenceHtml(s)}${japaneseEvidenceHtml(s)}${scaleItemsHtml(s)}`;
  addDetailJumpNav();
  $("#detail-dialog").showModal();
  $("#detail-dialog").scrollTop = 0;
  bindUsageStudyFilters();
  $$('[data-related-scale]').forEach((b) => (b.onclick = () => openScale(b.dataset.relatedScale)));
  $$('[data-detail-concept]').forEach((b) => (b.onclick = () => openConcept(b.dataset.detailConcept)));
  $$('[data-decision-compare]').forEach((b) => (b.onclick = () => { toggleCompare(b.dataset.decisionCompare); openScale(id); }));
}


function openConcept(id) {
  const c = concepts.get(id);
  const related = c.relatedConcepts.map((x) => concepts.get(x)?.nameJa).filter(Boolean);
  const guide = c.decisionGuide ? `<div class="detail-section concept-decision-guide"><h3>${esc(c.decisionGuide.question)}</h3><p class="sub">目的と測定場面から候補を選び、尺度詳細で使用研究・日本語情報・利用条件を確認します。</p><div class="concept-decision-list">${c.decisionGuide.choices.map((choice) => { const s = ATLAS_DATA.scales.find((x) => x.id === choice.scaleId); return s ? `<article><span class="badge">${esc(choice.recommendation)}</span><strong>${esc(choice.label)}</strong><p>${esc(choice.reason)}</p><button class="text-button" data-modal-scale="${s.id}">${esc(s.name)}（${s.itemCount}項目）を確認 →</button></article>` : ""; }).join("")}</div><div class="decision-cautions"><strong>使い分けの注意</strong><p>${esc(c.decisionGuide.caution)}</p></div></div>` : "";
  $("#detail-body").innerHTML = `<p class="sub">概念詳細・書誌確認済み</p><h2 class="detail-title">${esc(c.nameJa)}</h2><p class="sub">${esc(c.nameEn)}</p><div class="detail-section"><h3>定義</h3><p>${esc(c.definitionJa)}</p></div>${guide}<div class="detail-section"><h3>関連概念</h3><p>${esc(related.join("、") || "未登録")}</p></div><div class="detail-section"><h3>関連尺度</h3>${ATLAS_DATA.scales.filter((s) => s.conceptId === id).map((s) => `<p><button class="text-button" data-modal-scale="${s.id}">${esc(s.name)}（${s.itemCount}項目）</button></p>`).join("")}</div>`;
  $("#detail-dialog").showModal();
  $("#detail-dialog").scrollTop = 0;
  $$("[data-modal-scale]").forEach((b) => (b.onclick = () => openScale(b.dataset.modalScale)));
}

function toggleCompare(id) {
  if (state.compare.has(id)) {
    state.compare.delete(id);
    delete state.roles[id];
    delete state.notes[id];
    delete state.studyChoices[id];
  } else if (state.compare.size < MAX_COMPARE) {
    state.compare.add(id);
    state.roles[id] ||= "unset";
    state.studyChoices[id] ||= "original";
  } else return alert(`比較できる尺度は最大${MAX_COMPARE}件です。`);
  saveDesignState();
  renderScales(); renderCompare();
  if ($("#view-planner").classList.contains("active")) {
    const results = $("#planner-results");
    if (results && !results.hidden && state.plannerConcepts.size) renderPlannerResults();
  }
}

function burdenGuide(scales) {
  const items = scales.reduce((sum, s) => sum + s.itemCount, 0);
  const conceptsCount = new Set(scales.map((s) => s.conceptId)).size;
  const minutesMin = Math.max(1, Math.ceil(items * 10 / 60));
  const minutesMax = Math.max(1, Math.ceil(items * 20 / 60));
  const burden = items <= 20
    ? { label: "比較的軽い", className: "light" }
    : items <= 40
      ? { label: "中程度", className: "medium" }
      : items <= 60
        ? { label: "やや大きい", className: "high" }
        : { label: "大きい", className: "high" };
  return { items, conceptsCount, minutesMin, minutesMax, ...burden };
}

function renderShortOptions(scales) {
  const selectedIds = new Set(scales.map((s) => s.id));
  const selectedConceptIds = new Set(scales.map((s) => s.conceptId));
  const alternatives = ATLAS_DATA.scales.filter((s) => selectedConceptIds.has(s.conceptId) && [3, 4].includes(s.itemCount) && !selectedIds.has(s.id));
  const evidenceHints = scales.map((s) => {
    const counts = observedItemCounts(s).filter((count) => [3, 4].includes(count) && count !== s.itemCount);
    return counts.length ? { scale: s, counts } : null;
  }).filter(Boolean);
  const panel = $("#short-option-panel");
  panel.hidden = !alternatives.length && !evidenceHints.length;
  if (panel.hidden) return;
  const alternativeHtml = alternatives.length
    ? `<div><strong>同じ概念に登録済みの3・4項目尺度</strong><div class="short-option-list">${alternatives.map((s) => `<button data-add-alternative="${s.id}">${esc(concepts.get(s.conceptId).nameJa)}：${esc(s.abbreviation)}（${s.itemCount}項目）を追加</button>`).join("")}</div></div>`
    : "";
  const evidenceHtml = evidenceHints.length
    ? `<div><strong>短い使用版の根拠がある尺度</strong><ul>${evidenceHints.map(({ scale, counts }) => `<li>${esc(scale.abbreviation)}：${counts.join("・")}項目版の根拠あり — ${esc(shortFormLabel(scale))}（尺度詳細で確認）</li>`).join("")}</ul></div>`
    : "";
  panel.innerHTML = `<h3>短縮候補</h3><p>同じ概念でも測定範囲や下位次元が異なるため、項目数だけで置き換えず詳細を確認してください。</p>${alternativeHtml}${evidenceHtml}`;
  $$('[data-add-alternative]').forEach((b) => (b.onclick = () => toggleCompare(b.dataset.addAlternative)));
}

function selectedBasis(s) {
  const savedChoice = state.studyChoices[s.id];
  const choice = typeof savedChoice === "string" ? savedChoice : "original";
  if (choice.startsWith("study-")) {
    const index = Number(choice.slice(6));
    const study = (s.usageStudies || [])[index];
    if (study) return { type: "usage-study", ...study };
  }
  return {
    type: "original",
    title: s.sourceTitle,
    authors: s.authors.join("; "),
    year: s.year,
    journal: s.journal,
    itemCount: s.itemCount,
    responseFormat: s.responseFormat,
    language: s.language,
    doi: s.doi,
    url: doiUrl(s),
  };
}

function basisDetailHtml(s) {
  const basis = selectedBasis(s);
  const sourceUrl = basis.url || (basis.doi ? `https://doi.org/${basis.doi}` : "");
  const scholar = `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${basis.title}" ${basis.authors || ""}`)}`;
  const meta = [basis.year ? `${basis.year}年` : "", basis.itemCount ? `${basis.itemCount}項目` : "", basis.responseFormat || "", basis.language || ""].filter(Boolean).join(" ・ ");
  const context = [basis.context, basis.sample].filter(Boolean).join(" ／ ");
  return `<div class="design-basis-detail">
    <div><span class="basis-kind">${basis.type === "usage-study" ? "実使用研究" : "原典"}</span><strong>${esc(basis.title)}</strong></div>
    <p class="basis-meta">${esc(meta)}</p>
    ${context ? `<p>${esc(context)}</p>` : ""}
    ${basis.adaptation ? `<p><b>調整：</b>${esc(basis.adaptation)}</p>` : ""}
    ${basis.result ? `<p><b>測定結果：</b>${esc(basis.result)}</p>` : ""}
    <div class="basis-links">${sourceUrl ? `<a href="${esc(sourceUrl)}" target="_blank" rel="noopener noreferrer">${basis.doi ? `DOI ${esc(basis.doi)}` : "論文を開く"}</a>` : ""}<a href="${esc(scholar)}" target="_blank" rel="noopener noreferrer">Google Scholar</a></div>
  </div>`;
}

function designExportRows(scales) {
  return scales.map((s) => {
    const basis = selectedBasis(s);
    return {
      role: roleLabels[state.roles[s.id] || "unset"],
      concept_ja: concepts.get(s.conceptId).nameJa,
      concept_en: concepts.get(s.conceptId).nameEn,
      scale_name: s.name,
      abbreviation: s.abbreviation,
      registered_item_count: s.itemCount,
      observed_item_counts: observedItemCounts(s).join("・"),
      registered_usage_studies: (s.usageStudies || []).length,
      usage_count_evidence: usageSummary(s),
      japanese_status: labels[s.japaneseVersionStatus],
      usage_permission: labels[s.usagePermission],
      note: state.notes[s.id] || "",
      selected_basis_type: basis.type,
      selected_basis_title: basis.title || "",
      selected_basis_authors: basis.authors || "",
      selected_basis_year: basis.year || "",
      selected_basis_item_count: basis.itemCount || "",
      selected_basis_response_format: basis.responseFormat || "",
      selected_basis_language: basis.language || "",
      selected_basis_doi: basis.doi || "",
      selected_basis_url: basis.url || "",
      doi: s.doi || "",
      google_scholar: scholarUrl(s),
    };
  });
}

function evidenceExportRows(scales) {
  return scales.flatMap((s) => {
    const selectedChoice = state.studyChoices[s.id] || "original";
    const common = { concept_ja: concepts.get(s.conceptId).nameJa, scale_name: s.name, abbreviation: s.abbreviation };
    const original = {
      ...common,
      selected: selectedChoice === "original" ? "yes" : "",
      evidence_type: "original",
      title: s.sourceTitle,
      authors: s.authors.join("; "),
      year: s.year,
      context: "尺度開発・原典",
      sample: "",
      item_count: s.itemCount,
      response_format: s.responseFormat,
      language: s.language,
      adaptation: "原典",
      result: "",
      doi: s.doi || "",
      url: doiUrl(s),
    };
    const studies = (s.usageStudies || []).map((study, index) => ({
      ...common,
      selected: selectedChoice === `study-${index}` ? "yes" : "",
      evidence_type: "usage-study",
      title: study.title || "",
      authors: study.authors || "",
      year: study.year || "",
      context: study.context || "",
      sample: study.sample || "",
      item_count: study.itemCount || "",
      response_format: study.responseFormat || "",
      language: study.language || "",
      adaptation: study.adaptation || "",
      result: study.result || "",
      doi: study.doi || "",
      url: study.url || "",
    }));
    return [original, ...studies];
  });
}

function exportEvidencePack(scales) {
  const rows = evidenceExportRows(scales);
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [headers, ...rows.map((row) => headers.map((key) => row[key]))]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n");
  downloadFile("research-design-evidence.csv", `\uFEFF${csv}`, "text/csv;charset=utf-8");
}

function citationAuthors(value) {
  return String(value || "").replace(/\s*&\s*/g, " and ").replace(/;\s*/g, " and ");
}

function bibValue(value) {
  return String(value).replace(/[{}]/g, "").replace(/([&%#])/g, "\\$1");
}

function citationKey(basis, index) {
  const firstAuthor = String(basis.authors || "source").split(/;|&| and /i)[0].trim().split(/\s+/).pop() || "source";
  return `${firstAuthor}${basis.year || "nd"}${index + 1}`.replace(/[^a-z0-9]/gi, "");
}

function selectedCitations(scales) {
  const seen = new Set();
  return scales.map(selectedBasis).filter((basis) => {
    const key = String(basis.doi || basis.title || "").toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function exportCitations(scales, format) {
  const citations = selectedCitations(scales);
  if (!citations.length) return;
  if (format === "bib") {
    const bib = citations.map((basis, index) => {
      const fields = [
        ["title", basis.title], ["author", citationAuthors(basis.authors)], ["year", basis.year],
        ["journal", basis.journal], ["doi", basis.doi], ["url", basis.url || (basis.doi ? `https://doi.org/${basis.doi}` : "")],
      ].filter(([, value]) => value).map(([key, value]) => `  ${key} = {${bibValue(value)}}`).join(",\n");
      return `@article{${citationKey(basis, index)},\n${fields}\n}`;
    }).join("\n\n");
    downloadFile("selected-scale-evidence.bib", bib, "application/x-bibtex;charset=utf-8");
    return;
  }
  const ris = citations.map((basis) => {
    const authors = citationAuthors(basis.authors).split(/\s+and\s+/).filter(Boolean).map((author) => `AU  - ${author}`);
    return ["TY  - JOUR", `TI  - ${basis.title || ""}`, ...authors, basis.year ? `PY  - ${basis.year}` : "", basis.journal ? `JO  - ${basis.journal}` : "", basis.doi ? `DO  - ${basis.doi}` : "", basis.url || basis.doi ? `UR  - ${basis.url || `https://doi.org/${basis.doi}`}` : "", "ER  -"].filter(Boolean).join("\r\n");
  }).join("\r\n\r\n");
  downloadFile("selected-scale-evidence.ris", ris, "application/x-research-info-systems;charset=utf-8");
}

function exportResearchDesign(scales, format) {
  const rows = designExportRows(scales);
  const guide = burdenGuide(scales);
  if (format === "json") {
    downloadFile("research-design.json", JSON.stringify({
      exportedAt: new Date().toISOString(),
      summary: {
        scales: scales.length,
        concepts: guide.conceptsCount,
        totalItems: guide.items,
        estimatedMinutes: `${guide.minutesMin}-${guide.minutesMax}`,
      },
      scales: rows,
      evidenceStudies: evidenceExportRows(scales),
    }, null, 2), "application/json");
    return;
  }
  const headers = Object.keys(rows[0]);
  const csv = [headers, ...rows.map((row) => headers.map((key) => row[key]))]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n");
  downloadFile("research-design.csv", `\uFEFF${csv}`, "text/csv;charset=utf-8");
}

function renderDesignBuilder(scales) {
  const builder = $("#design-builder");
  builder.hidden = false;
  builder.innerHTML = `
    <div class="design-toolbar">
      <div><h3>研究モデルを組み立てる</h3><p>各尺度の役割と採用理由を整理できます。入力内容はこのブラウザ内だけに自動保存されます。</p></div>
      <div class="design-actions">
        <button type="button" data-export-design="csv">設計をCSV出力</button>
        <button type="button" data-export-design="json">設計をJSON出力</button>
        <button type="button" data-export-evidence>先行研究一覧CSV</button>
        <button type="button" data-export-citations="bib">選択文献をBibTeX出力</button>
        <button type="button" data-export-citations="ris">選択文献をRIS出力</button>
        <button type="button" class="subtle-button" data-clear-design>設計をクリア</button>
      </div>
    </div>
    <div class="design-card-list">${scales.map((s) => `
      <article class="design-card">
        <div class="design-card-head">
          <div><span>${esc(concepts.get(s.conceptId).nameJa)}</span><strong>${esc(s.abbreviation)}（${s.itemCount}項目）</strong></div>
          <button type="button" class="text-button" data-design-detail="${s.id}">尺度詳細</button>
        </div>
        <div class="design-fields">
          <label>研究モデル上の役割
            <select data-design-role="${s.id}">${Object.entries(roleLabels).map(([value, label]) => `<option value="${value}"${(state.roles[s.id] || "unset") === value ? " selected" : ""}>${label}</option>`).join("")}</select>
          </label>
          <label>採用理由・注意点
            <textarea data-design-note="${s.id}" rows="2" placeholder="例：回答負荷を抑えるため3項目版を候補にする">${esc(state.notes[s.id] || "")}</textarea>
          </label>
        </div>
        <label class="design-basis">採用根拠にする文献
          <select data-design-study="${s.id}">
            <option value="original"${(state.studyChoices[s.id] || "original") === "original" ? " selected" : ""}>原典：${esc(s.sourceTitle)}（${s.itemCount}項目）</option>
            ${(s.usageStudies || []).map((study, index) => `<option value="study-${index}"${state.studyChoices[s.id] === `study-${index}` ? " selected" : ""}>使用研究：${esc(study.title)}（${study.itemCount}項目・${study.year}年）</option>`).join("")}
          </select>
          <span>${(s.usageStudies || []).length ? "実際の使用文脈・項目数を確認したうえで、最も近い研究を選んでください。" : "個別の使用研究は登録準備中です。原典を基準にします。"}</span>
        </label>
        ${basisDetailHtml(s)}
        <p class="design-evidence">${shortFormLabel(s) ? `${esc(shortFormLabel(s))}／` : ""}使用先行研究 ${(s.usageStudies || []).length}件登録／確認できた使用項目数 ${esc(observedItemCounts(s).join("・") || "未整理")}／${esc(labels[s.japaneseVersionStatus])}</p>
      </article>`).join("")}</div>`;
  $$('[data-design-role]').forEach((select) => (select.onchange = () => {
    state.roles[select.dataset.designRole] = select.value;
    saveDesignState();
    renderCompareTable(scales);
  }));
  $$('[data-design-note]').forEach((textarea) => (textarea.oninput = () => {
    state.notes[textarea.dataset.designNote] = textarea.value;
    saveDesignState();
  }));
  $$('[data-design-study]').forEach((select) => (select.onchange = () => {
    state.studyChoices[select.dataset.designStudy] = select.value;
    saveDesignState();
    renderDesignBuilder(scales);
    renderCompareTable(scales);
  }));
  $$('[data-design-detail]').forEach((button) => (button.onclick = () => openScale(button.dataset.designDetail)));
  $$('[data-export-design]').forEach((button) => (button.onclick = () => exportResearchDesign(scales, button.dataset.exportDesign)));
  $('[data-export-evidence]').onclick = () => exportEvidencePack(scales);
  $$('[data-export-citations]').forEach((button) => (button.onclick = () => exportCitations(scales, button.dataset.exportCitations)));
  $('[data-clear-design]').onclick = () => {
    if (!confirm("選択した尺度、役割、メモをすべて消しますか？")) return;
    state.compare.clear();
    state.roles = {};
    state.notes = {};
    state.studyChoices = {};
    saveDesignState();
    renderScales();
    renderCompare();
  };
}

function renderCompareTable(scales) {
  const rows = [
    ["研究モデル上の役割", (s) => roleLabels[state.roles[s.id] || "unset"]],
    ["採用根拠にする文献", (s) => `${selectedBasis(s).title}（${selectedBasis(s).itemCount}項目）`],
    ["概念", (s) => concepts.get(s.conceptId).nameJa],
    ["測定スタイル", (s) => measurementStyle(s)],
    ["版区分", (s) => versionTypeLabel(s)],
    ["親尺度", (s) => parentScaleCompareLabel(s)],
    ["実使用・検証", (s) => practiceSummary(s)],
    ["使用先行研究件数", (s) => `${(s.usageStudies || []).length}件`],
    ["登録版項目数", (s) => s.itemCount],
    ["確認できた使用項目数", (s) => observedItemCounts(s).join("・") || "未整理"],
    ["下位次元", (s) => s.dimensions.join("、")],
    ["回答件法", (s) => s.responseFormat],
    ["対象者", (s) => s.targetPopulation.join("、")],
    ["心理測定情報", (s) => (s.psychometricEvidence || []).length ? "根拠登録あり" : "詳細未登録"],
    ["日本語の状況", (s) => labels[s.japaneseVersionStatus]],
    ["利用条件", (s) => labels[s.usagePermission]],
    ["最終確認日", (s) => s.verifiedAt || ATLAS_DATA.meta.updated],
  ];
  $("#compare-table").innerHTML = `<thead><tr><th>比較項目</th>${scales.map((s) => `<th>${esc(s.name)}<br><button class="text-button" data-remove="${s.id}">外す</button></th>`).join("")}</tr></thead><tbody>${rows.map(([label, value]) => `<tr><th>${label}</th>${scales.map((s) => `<td>${esc(value(s))}</td>`).join("")}</tr>`).join("")}</tbody>`;
  $$('[data-remove]').forEach((b) => (b.onclick = () => toggleCompare(b.dataset.remove)));
}

function renderCompare() {
  const scales = [...state.compare].map((id) => ATLAS_DATA.scales.find((s) => s.id === id));
  $("#compare-count").textContent = scales.length;
  $("#compare-empty").hidden = !!scales.length;
  $("#compare-table-wrap").hidden = !scales.length;
  $("#compare-summary").hidden = !scales.length;
  if (!scales.length) {
    $("#short-option-panel").hidden = true;
    $("#design-builder").hidden = true;
    return;
  }
  const guide = burdenGuide(scales);
  $("#compare-summary").innerHTML = `<div class="burden-metric"><span>選択尺度</span><strong>${scales.length}</strong></div><div class="burden-metric"><span>概念数</span><strong>${guide.conceptsCount}</strong></div><div class="burden-metric"><span>合計項目数</span><strong>${guide.items}</strong></div><div class="burden-metric"><span>概算回答時間</span><strong>${guide.minutesMin}～${guide.minutesMax}分</strong></div><div class="burden-level ${guide.className}"><span>項目数からみた負荷</span><strong>${guide.label}</strong></div><p>回答時間は1項目10～20秒とした単純目安です。教示、属性項目、自由記述、画面操作、対象者や設問の難しさは含みません。</p>`;
  renderShortOptions(scales);
  renderDesignBuilder(scales);
  renderCompareTable(scales);
}

init();
