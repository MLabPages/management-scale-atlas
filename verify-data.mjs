import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const JAPANESE_STATUSES = new Set([
  "validated",
  "linguistic-validated",
  "usage-example",
  "translation-study",
  "related-version",
  "original-japanese",
  "validated-in-development-paper",
  "unconfirmed",
]);

const JAPANESE_STATUS_LABELS = {
  validated: "検証済み",
  "linguistic-validated": "言語的妥当性確認",
  "usage-example": "日本語使用例",
  "translation-study": "翻訳・因子構造等の検討",
  "related-version": "関連版の日本語根拠",
  "original-japanese": "日本語で独自開発",
  "validated-in-development-paper": "開発論文内の日本語検証",
  unconfirmed: "未確認",
};

const DOI_PATTERN = /^10\.\d{4,9}\/[\w.()/:;<>\-]+$/i;

function lineAndColumn(source, index) {
  const lines = source.slice(0, index).split("\n");
  return { line: lines.length, column: lines.at(-1).length + 1 };
}

function readTokens(source) {
  const tokens = [];
  let index = 0;
  while (index < source.length) {
    const character = source[index];
    const next = source[index + 1];
    if (/\s/.test(character)) {
      index += 1;
      continue;
    }
    if (character === "/" && next === "/") {
      index = source.indexOf("\n", index + 2);
      if (index === -1) break;
      continue;
    }
    if (character === "/" && next === "*") {
      const end = source.indexOf("*/", index + 2);
      index = end === -1 ? source.length : end + 2;
      continue;
    }
    if (character === "'" || character === '"' || character === "`") {
      const quote = character;
      const start = index;
      let value = "";
      index += 1;
      while (index < source.length) {
        if (source[index] === "\\") {
          value += source.slice(index, index + 2);
          index += 2;
        } else if (source[index] === quote) {
          index += 1;
          break;
        } else {
          value += source[index];
          index += 1;
        }
      }
      tokens.push({ type: "string", value, start });
      continue;
    }
    if (/[A-Za-z_$]/.test(character)) {
      const start = index;
      index += 1;
      while (index < source.length && /[A-Za-z0-9_$]/.test(source[index])) index += 1;
      tokens.push({ type: "identifier", value: source.slice(start, index), start });
      continue;
    }
    tokens.push({ type: "punctuator", value: character, start: index });
    index += 1;
  }
  return tokens;
}

function findDuplicateObjectKeys(source, fileLabel = "data.js") {
  const duplicates = [];
  const objectStack = [];
  const tokens = readTokens(source);
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    const currentObject = objectStack.at(-1);
    if (token.value === "{") {
      objectStack.push({ keys: new Map(), expectingKey: true });
      continue;
    }
    if (token.value === "}") {
      objectStack.pop();
      continue;
    }
    if (!currentObject) continue;
    if (token.value === ",") {
      currentObject.expectingKey = true;
      continue;
    }
    const next = tokens[index + 1];
    if (currentObject.expectingKey && (token.type === "identifier" || token.type === "string") && next?.value === ":") {
      if (currentObject.keys.has(token.value)) {
        const first = lineAndColumn(source, currentObject.keys.get(token.value));
        const duplicate = lineAndColumn(source, token.start);
        duplicates.push(`${fileLabel}:${duplicate.line}:${duplicate.column} のキー「${token.value}」は、${first.line}:${first.column}ですでに定義されています。`);
      } else {
        currentObject.keys.set(token.value, token.start);
      }
      currentObject.expectingKey = false;
    }
  }
  return duplicates;
}

function loadAtlas(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const duplicateErrors = findDuplicateObjectKeys(source);
  const context = Object.create(null);
  vm.runInNewContext(`${source}\n;globalThis.__ATLAS_DATA__ = ATLAS_DATA;`, context, { filename: filePath, timeout: 1_000 });
  return { atlas: context.__ATLAS_DATA__, duplicateErrors };
}

function isPositiveInteger(value) {
  return Number.isInteger(value) && value > 0;
}

function isNonEmptyText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isResearchGateUrl(value) {
  if (typeof value !== "string" || !/^https?:\/\//i.test(value.trim())) return false;
  try {
    const host = new URL(value.trim()).hostname.toLowerCase().replace(/\.$/, "");
    return host === "researchgate.net" || host.endsWith(".researchgate.net");
  } catch {
    return false;
  }
}

function addUrlAndDoiErrors(value, fieldPath, errors) {
  if (!value || typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((item, index) => addUrlAndDoiErrors(item, `${fieldPath}[${index}]`, errors));
    return;
  }
  for (const [key, nestedValue] of Object.entries(value)) {
    const nestedPath = `${fieldPath}.${key}`;
    if (key === "doi" && nestedValue !== "" && nestedValue !== undefined) {
      if (!isNonEmptyText(nestedValue) || !DOI_PATTERN.test(nestedValue.trim())) {
        errors.push(`${nestedPath}: DOIは「10.」から始まる形式で指定してください。`);
      }
    }
    if (key === "url" && nestedValue !== "" && nestedValue !== undefined) {
      try {
        const url = new URL(nestedValue);
        if (!["http:", "https:"].includes(url.protocol)) throw new Error("unsupported protocol");
      } catch {
        errors.push(`${nestedPath}: http または https の有効なURLを指定してください。`);
      }
    }
    if (isResearchGateUrl(nestedValue)) {
      errors.push(`${nestedPath}: ResearchGate（researchgate.net）のURLは登録できません。DOIまたは出版社の公式ページを使ってください。`);
    }
    addUrlAndDoiErrors(nestedValue, nestedPath, errors);
  }
}

function validateAtlas(atlas, duplicateErrors = []) {
  const errors = [...duplicateErrors];
  if (!atlas || typeof atlas !== "object") return { errors: ["ATLAS_DATAがオブジェクトとして読み込めません。"], summary: null };
  if (!Array.isArray(atlas.concepts) || !Array.isArray(atlas.scales)) {
    return { errors: ["ATLAS_DATAにはconcepts配列とscales配列が必要です。"], summary: null };
  }

  const conceptIds = new Set();
  const phraseOwners = new Map();
  const warnings = [];
  for (const [index, concept] of atlas.concepts.entries()) {
    const fieldPath = `concepts[${index}]`;
    if (!isNonEmptyText(concept?.id)) {
      errors.push(`${fieldPath}.id: 空でないIDが必要です。`);
    } else if (conceptIds.has(concept.id)) {
      errors.push(`${fieldPath}.id: ID「${concept.id}」が重複しています。`);
    }
    if (isNonEmptyText(concept?.id)) conceptIds.add(concept.id);

    const phrases = concept?.workplacePhrases;
    if (!Array.isArray(phrases) || phrases.length === 0) {
      errors.push(`${fieldPath}.workplacePhrases: 空でない配列が必要です。`);
    } else {
      if (phrases.length < 3) errors.push(`${fieldPath}.workplacePhrases: 3件以上の言い回しが必要です。`);
      const seen = new Set();
      for (const [phraseIndex, phrase] of phrases.entries()) {
        const phrasePath = `${fieldPath}.workplacePhrases[${phraseIndex}]`;
        if (!isNonEmptyText(phrase)) {
          errors.push(`${phrasePath}: 空でない文字列が必要です。`);
          continue;
        }
        if (phrase.length > 40) errors.push(`${phrasePath}: 40文字以内にしてください（現在${phrase.length}文字）。`);
        if (seen.has(phrase)) errors.push(`${phrasePath}: 同一概念内で言い回しが重複しています。`);
        seen.add(phrase);
        if (!phraseOwners.has(phrase)) phraseOwners.set(phrase, []);
        phraseOwners.get(phrase).push(concept?.id || fieldPath);
      }
    }
  }
  for (const [phrase, owners] of phraseOwners.entries()) {
    if (owners.length > 3) {
      warnings.push(`workplacePhrases「${phrase}」が${owners.length}概念で重複しています（上限の目安は3概念）: ${owners.join(", ")}`);
    }
  }

  const scaleIds = new Set();
  for (const [index, scale] of atlas.scales.entries()) {
    const fieldPath = `scales[${index}]`;
    if (!isNonEmptyText(scale?.id)) {
      errors.push(`${fieldPath}.id: 空でないIDが必要です。`);
    } else if (scaleIds.has(scale.id)) {
      errors.push(`${fieldPath}.id: ID「${scale.id}」が重複しています。`);
    }
    if (isNonEmptyText(scale?.id)) scaleIds.add(scale.id);
  }

  for (const [index, scale] of atlas.scales.entries()) {
    const fieldPath = `scales[${index}]`;
    if (!conceptIds.has(scale.conceptId)) errors.push(`${fieldPath}.conceptId: 概念ID「${scale.conceptId}」が存在しません。`);
    if (scale.parentScaleId && !scaleIds.has(scale.parentScaleId)) errors.push(`${fieldPath}.parentScaleId: 親尺度ID「${scale.parentScaleId}」が存在しません。`);
    if (scale.parentScaleId === scale.id) errors.push(`${fieldPath}.parentScaleId: 自分自身を親尺度には指定できません。`);
    if (!isPositiveInteger(scale.itemCount)) errors.push(`${fieldPath}.itemCount: 正の整数が必要です。`);
    if (!JAPANESE_STATUSES.has(scale.japaneseVersionStatus)) errors.push(`${fieldPath}.japaneseVersionStatus: 許容されない値「${scale.japaneseVersionStatus}」です。`);
    if (scale.usageStudies !== undefined && !Array.isArray(scale.usageStudies)) {
      errors.push(`${fieldPath}.usageStudies: 配列で指定してください。`);
      continue;
    }
    const titles = new Set();
    const dois = new Set();
    for (const [studyIndex, study] of (scale.usageStudies ?? []).entries()) {
      const studyPath = `${fieldPath}.usageStudies[${studyIndex}]`;
      for (const field of ["title", "context", "sample", "responseFormat", "language", "adaptation", "url"]) {
        if (!isNonEmptyText(study?.[field])) errors.push(`${studyPath}.${field}: 空でない値が必要です。`);
      }
      if (!isNonEmptyText(study?.doi) && !isNonEmptyText(study?.url)) errors.push(`${studyPath}: DOIまたはURLの少なくとも一方が必要です。`);
      if (!Number.isInteger(study?.year) || study.year < 1900) errors.push(`${studyPath}.year: 西暦の整数が必要です。`);
      if (!isPositiveInteger(study?.itemCount)) errors.push(`${studyPath}.itemCount: 正の整数が必要です。`);
      const normalizedTitle = typeof study?.title === "string" ? study.title.trim().toLowerCase() : "";
      const normalizedDoi = typeof study?.doi === "string" ? study.doi.trim().toLowerCase() : "";
      if (normalizedTitle && titles.has(normalizedTitle)) errors.push(`${studyPath}.title: 同一尺度内で研究タイトルが重複しています。`);
      if (normalizedDoi && dois.has(normalizedDoi)) errors.push(`${studyPath}.doi: 同一尺度内でDOIが重複しています。`);
      if (normalizedTitle) titles.add(normalizedTitle);
      if (normalizedDoi) dois.add(normalizedDoi);
    }
  }

  for (const [index, concept] of atlas.concepts.entries()) {
    const guide = concept?.decisionGuide;
    if (guide === undefined) continue;
    const guidePath = `concepts[${index}].decisionGuide`;
    if (!guide || typeof guide !== "object" || Array.isArray(guide)) {
      errors.push(`${guidePath}: オブジェクトで指定してください。`);
      continue;
    }
    if (!isNonEmptyText(guide.question)) errors.push(`${guidePath}.question: 空でない質問文が必要です。`);
    if (!isNonEmptyText(guide.caution)) errors.push(`${guidePath}.caution: 空でない注意文が必要です。`);
    if (!Array.isArray(guide.choices) || guide.choices.length === 0) {
      errors.push(`${guidePath}.choices: 1件以上の選択肢が必要です。`);
      continue;
    }
    const choiceScaleIds = new Set();
    for (const [choiceIndex, choice] of guide.choices.entries()) {
      const choicePath = `${guidePath}.choices[${choiceIndex}]`;
      for (const field of ["label", "scaleId", "recommendation", "reason"]) {
        if (!isNonEmptyText(choice?.[field])) errors.push(`${choicePath}.${field}: 空でない値が必要です。`);
      }
      if (isNonEmptyText(choice?.scaleId) && !scaleIds.has(choice.scaleId)) errors.push(`${choicePath}.scaleId: 尺度ID「${choice.scaleId}」が存在しません。`);
      const targetScale = atlas.scales.find((scale) => scale.id === choice?.scaleId);
      if (targetScale && targetScale.conceptId !== concept.id) errors.push(`${choicePath}.scaleId: 尺度「${choice.scaleId}」は概念「${concept.id}」に属していません。`);
      if (choiceScaleIds.has(choice?.scaleId)) errors.push(`${choicePath}.scaleId: 同じ判断ガイド内で尺度IDが重複しています。`);
      if (isNonEmptyText(choice?.scaleId)) choiceScaleIds.add(choice.scaleId);
    }
  }

  const relationIds = new Set();
  if (atlas.relations !== undefined && !Array.isArray(atlas.relations)) errors.push("relations: 配列が必要です。");
  for (const [index, relation] of (Array.isArray(atlas.relations) ? atlas.relations : []).entries()) {
    const fieldPath = `relations[${index}]`;
    if (!relation || typeof relation !== "object") { errors.push(`${fieldPath}: オブジェクトが必要です。`); continue; }
    if (!isNonEmptyText(relation?.id) || relationIds.has(relation.id)) errors.push(`${fieldPath}.id: 空でない一意の関係IDが必要です。`);
    relationIds.add(relation?.id);
    if (!Array.isArray(relation.conceptIds) || relation.conceptIds.length !== 2 || relation.conceptIds.some((id) => !conceptIds.has(id))) errors.push(`${fieldPath}.conceptIds: 存在する概念IDを2つ指定してください。`);
    if (!["association", "discriminant", "convergent", "comparison"].includes(relation.kind)) errors.push(`${fieldPath}.kind: 許容されない検証種類です。`);
    if (!["concept", "scale"].includes(relation.level)) errors.push(`${fieldPath}.level: conceptまたはscaleが必要です。`);
    if (!Array.isArray(relation.scaleIds) || relation.scaleIds.some((id) => !scaleIds.has(id))) errors.push(`${fieldPath}.scaleIds: 存在する尺度IDの配列が必要です。`);
    if (relation.level === "scale") {
      const scales = (Array.isArray(relation.scaleIds) ? relation.scaleIds : []).map((id) => atlas.scales.find((s) => s.id === id));
      const expected = (Array.isArray(relation.conceptIds) ? [...relation.conceptIds] : []).sort().join("|");
      if (scales.length !== 2 || new Set(relation.scaleIds).size !== 2 || scales.map((s) => s?.conceptId).sort().join("|") !== expected) errors.push(`${fieldPath}.scaleIds: 尺度版の検証は対応する別々の2尺度が必要です。`);
    }
    for (const field of ["summary", "caveat", "assembledAt"]) if (!isNonEmptyText(relation[field])) errors.push(`${fieldPath}.${field}: 空でない値が必要です。`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(relation.assembledAt || "")) errors.push(`${fieldPath}.assembledAt: 整理日が必要です。`);
    if (!Array.isArray(relation.sources) || !relation.sources.length) errors.push(`${fieldPath}.sources: 登録済みの根拠への参照が必要です。`);
    const sourceKeys = new Set();
    for (const [sourceIndex, pointer] of (Array.isArray(relation.sources) ? relation.sources : []).entries()) {
      const sourcePath = `${fieldPath}.sources[${sourceIndex}]`;
      if (!pointer || typeof pointer !== "object") { errors.push(`${sourcePath}: オブジェクトが必要です。`); continue; }
      const scale = atlas.scales.find((s) => s.id === pointer.scaleId);
      if (!["usageStudies", "psychometricEvidence", "applicationEvidence"].includes(pointer.collection)) errors.push(`${sourcePath}.collection: 許容されない記録種別です。`);
      const found = scale?.[pointer.collection]?.filter((e) => e.url === pointer.sourceUrl && (!pointer.sourceLabel || (e.label || e.title) === pointer.sourceLabel)) || [];
      if (!isNonEmptyText(pointer.sourceUrl) || found.length !== 1) errors.push(`${sourcePath}: 一意に特定できる登録済み根拠が存在しません。`);
      if (!relation.scaleIds?.includes(pointer.scaleId)) errors.push(`${sourcePath}.scaleId: 関係の対応尺度に含まれていません。`);
      const key = `${pointer.scaleId}|${pointer.collection}|${pointer.sourceUrl}|${pointer.sourceLabel || ""}`;
      if (sourceKeys.has(key)) errors.push(`${sourcePath}: 同じ根拠参照が重複しています。`);
      sourceKeys.add(key);
    }
  }

  addUrlAndDoiErrors(atlas, "ATLAS_DATA", errors);
  const statusCounts = Object.fromEntries([...JAPANESE_STATUSES].map((status) => [JAPANESE_STATUS_LABELS[status], atlas.scales.filter((scale) => scale.japaneseVersionStatus === status).length]));
  const workplacePhraseCount = atlas.concepts.reduce((sum, concept) => sum + (Array.isArray(concept.workplacePhrases) ? concept.workplacePhrases.length : 0), 0);
  return {
    errors,
    warnings,
    summary: {
      conceptCount: atlas.concepts.length,
      workplacePhraseCount,
      conceptsWithWorkplacePhrases: atlas.concepts.filter((concept) => Array.isArray(concept.workplacePhrases) && concept.workplacePhrases.length > 0).length,
      scaleCount: atlas.scales.length,
      usageStudyCount: atlas.scales.reduce((count, scale) => count + (scale.usageStudies?.length ?? 0), 0),
      registeredShortScaleCount: atlas.scales.filter((scale) => [3, 4].includes(scale.itemCount)).length,
      usageShortScaleCount: atlas.scales.filter((scale) => scale.usageStudies?.some((study) => [3, 4].includes(study.itemCount))).length,
      decisionGuideCount: atlas.concepts.filter((concept) => concept.decisionGuide).length,
      relationCount: atlas.relations?.length || 0,
      statusCounts,
    },
  };
}

function loadItems(filePath) {
  if (!fs.existsSync(filePath)) return { items: null, duplicateErrors: [], missing: true };
  const source = fs.readFileSync(filePath, "utf8");
  const duplicateErrors = findDuplicateObjectKeys(source, "items.js");
  const context = { window: {} };
  vm.runInNewContext(source, context, { filename: filePath, timeout: 1_000 });
  return { items: context.window?.ATLAS_ITEMS, duplicateErrors, missing: false };
}

function isHttpUrl(value) {
  if (!isNonEmptyText(value)) return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function validateItems(items, atlas) {
  const errors = [];
  if (items == null) return errors;
  if (!items || typeof items !== "object" || Array.isArray(items)) {
    errors.push("items.js: ATLAS_ITEMS は尺度IDをキーとするオブジェクトが必要です。");
    return errors;
  }
  const scales = new Map((atlas?.scales || []).filter((scale) => isNonEmptyText(scale?.id)).map((scale) => [scale.id, scale]));
  for (const [id, record] of Object.entries(items)) {
    const fieldPath = `ATLAS_ITEMS.${id}`;
    if (!scales.has(id)) errors.push(`${fieldPath}: 尺度ID「${id}」が data.js に存在しません。`);
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      errors.push(`${fieldPath}: オブジェクトが必要です。`);
      continue;
    }
    if (!isNonEmptyText(record.license)) errors.push(`${fieldPath}.license: ライセンスの記載が必要です。`);
    if (!isHttpUrl(record.licenseUrl)) errors.push(`${fieldPath}.licenseUrl: http または https のライセンスURLが必要です。`);
    if (record.published !== true) {
      if (record.items?.length || record.stem || record.anchors?.instructions) {
        errors.push(`${fieldPath}: 非掲載の項目本文や教示を公開ファイルに含めないでください。`);
      }
      continue;
    }
    if (!isNonEmptyText(record.sourceCitation)) errors.push(`${fieldPath}.sourceCitation: 出典の記載が必要です。`);
    if (!isHttpUrl(record.sourceUrl)) errors.push(`${fieldPath}.sourceUrl: http または https の出典URLが必要です。`);
    if (!Array.isArray(record.items) || record.items.length === 0) {
      errors.push(`${fieldPath}.items: published の尺度には項目配列が必要です。`);
      continue;
    }
    const expected = scales.get(id)?.itemCount;
    if (expected !== record.items.length) {
      errors.push(`${fieldPath}.items: 項目数 ${record.items.length} が data.js の itemCount ${expected ?? "不明"} と一致しません。`);
    }
    record.items.forEach((item, index) => {
      const itemPath = `${fieldPath}.items[${index}]`;
      if (!item || typeof item !== "object" || !isNonEmptyText(item.text)) errors.push(`${itemPath}.text: 空でない項目本文が必要です。`);
      if (typeof item.reverse !== "boolean") errors.push(`${itemPath}.reverse: true または false が必要です。`);
      if (item.dimension != null && !isNonEmptyText(item.dimension)) errors.push(`${itemPath}.dimension: 空でない文字列が必要です。`);
    });
  }
  addUrlAndDoiErrors(items, "ATLAS_ITEMS", errors);
  return errors;
}

function runSelfTest() {
  const duplicateErrors = findDuplicateObjectKeys("const ATLAS_DATA = { meta: {}, meta: {}, concepts: [], scales: [] };");
  if (duplicateErrors.length !== 1) throw new Error("自己テスト失敗: 重複キーを検出できません。");
  const nestedDuplicateErrors = findDuplicateObjectKeys(`
    const ATLAS_DATA = {
      scales: [
        { details: { id: "first", id: "duplicate" }, note: "id: 文字列内" },
        { details: { id: "別オブジェクトでは同名キーを許可" } },
      ],
      // id: コメント内
    };
  `);
  if (nestedDuplicateErrors.length !== 1 || !nestedDuplicateErrors[0].includes("id")) {
    throw new Error("自己テスト失敗: ネストした重複キーを正しく検出できません。");
  }
  const invalidAtlas = {
    concepts: [
      {
        id: "duplicate",
        workplacePhrases: ["短すぎ", "短すぎ", "一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十一二三四五六七八九十超"],
        decisionGuide: { question: "", caution: "", choices: [{ label: "", scaleId: "missing-guide-scale", recommendation: "", reason: "" }] },
      },
      { id: "duplicate", workplacePhrases: [] },
    ],
    scales: [{
      id: "duplicate-scale", conceptId: "missing-concept", parentScaleId: "missing-scale", itemCount: 0, japaneseVersionStatus: "invalid-status",
      usageStudies: [
        { title: "Duplicate study", authors: "Tester", year: 2026, context: "test", sample: "test", itemCount: 0, responseFormat: "test", language: "test", adaptation: "test", result: "test", doi: "bad-doi", url: "ftp://invalid.example" },
        { title: "Duplicate study", authors: "Tester", year: 2026, context: "test", sample: "test", itemCount: 1, responseFormat: "test", language: "test", adaptation: "test", result: "test", doi: "bad-doi", url: "https://example.com" },
      ],
    }],
  };
  const errors = validateAtlas(invalidAtlas).errors;
  for (const expected of ["重複", "存在しません", "正の整数", "許容されない", "DOI", "有効なURL", "decisionGuide", "質問文", "workplacePhrases", "40文字"]) {
    if (!errors.some((error) => error.includes(expected))) throw new Error(`自己テスト失敗: 「${expected}」に関するエラーを検出できません。`);
  }
  const phraseWarningAtlas = {
    concepts: [
      { id: "c1", workplacePhrases: ["共有言い回し", "概念1の別言い回しA", "概念1の別言い回しB"] },
      { id: "c2", workplacePhrases: ["共有言い回し", "概念2の別言い回しA", "概念2の別言い回しB"] },
      { id: "c3", workplacePhrases: ["共有言い回し", "概念3の別言い回しA", "概念3の別言い回しB"] },
      { id: "c4", workplacePhrases: ["共有言い回し", "概念4の別言い回しA", "概念4の別言い回しB"] },
    ],
    scales: [],
  };
  const phraseWarnings = validateAtlas(phraseWarningAtlas).warnings || [];
  if (!phraseWarnings.some((warning) => warning.includes("共有言い回し") && warning.includes("4概念"))) {
    throw new Error("自己テスト失敗: workplacePhrases の過剰共有警告を検出できません。");
  }
  const invalidRelationAtlas = { concepts: [{ id: "a" }, { id: "b" }], scales: [
    { id: "sa", conceptId: "a", itemCount: 1, japaneseVersionStatus: "unconfirmed" },
    { id: "sb", conceptId: "b", itemCount: 1, japaneseVersionStatus: "unconfirmed" },
  ], relations: [{ id: "r", conceptIds: ["a", "missing"], kind: "bad", level: "scale", scaleIds: ["sa", "sa"], summary: "", caveat: "", assembledAt: "bad", sources: [{ scaleId: "sa", collection: "usageStudies", sourceUrl: "https://example.com" }] }] };
  const relationErrors = validateAtlas(invalidRelationAtlas).errors;
  for (const expected of ["conceptIds", "kind", "scaleIds", "summary", "caveat", "assembledAt", "根拠が存在しません"]) {
    if (!relationErrors.some((error) => error.includes(expected))) throw new Error(`関係の自己テスト失敗: ${expected}`);
  }
  const mirrorAtlas = {
    concepts: [{ id: "a" }],
    scales: [{
      id: "sa", conceptId: "a", itemCount: 1, japaneseVersionStatus: "unconfirmed",
      sourceUrl: "https://doi.org/10.1000/example",
      psychometricEvidence: [{ url: "https://doi.org/10.1000/example", fullTextUrl: "https://www.researchgate.net/publication/1" }],
      usageStudies: [
        { title: "Mirror", authors: "Tester", year: 2026, context: "test", sample: "test", itemCount: 1, responseFormat: "test", language: "test", adaptation: "test", result: "test", url: "https://researchgate.net/publication/2" },
      ],
    }],
  };
  const mirrorErrors = validateAtlas(mirrorAtlas).errors;
  if (!mirrorErrors.some((error) => error.includes("usageStudies[0].url") && error.includes("researchgate.net"))) {
    throw new Error("自己テスト失敗: 使用研究の ResearchGate URL を検出できません。");
  }
  if (!mirrorErrors.some((error) => error.includes("fullTextUrl") && error.includes("researchgate.net"))) {
    throw new Error("自己テスト失敗: fullTextUrl の ResearchGate URL を検出できません。");
  }
  const itemAtlas = { scales: [{ id: "sa", itemCount: 2 }] };
  const invalidItems = validateItems({
    "missing-scale": { published: true, license: "", licenseUrl: "notaurl", items: [{ text: "", reverse: "no" }] },
    sa: { published: true, license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceCitation: "", sourceUrl: "https://www.researchgate.net/publication/1", items: [{ text: "only", reverse: false }] },
  }, itemAtlas);
  for (const expected of ["存在しません", "ライセンス", "licenseUrl", "sourceCitation", "項目数", "text", "reverse", "researchgate.net"]) {
    if (!invalidItems.some((error) => error.includes(expected))) throw new Error(`項目本文の自己テスト失敗: 「${expected}」を検出できません。`);
  }
  const validItems = validateItems({
    sa: {
      published: true,
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceCitation: "Author (2020).",
      sourceUrl: "https://doi.org/10.1000/example",
      items: [{ text: "one", reverse: false }, { text: "two", reverse: true, dimension: "A" }],
    },
  }, itemAtlas);
  if (validItems.length) throw new Error(`項目本文の自己テスト失敗: 妥当な項目を拒否しました。${validItems.join(" / ")}`);
  const unpublished = validateItems({
    sa: { published: false, license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", items: [{ text: "only", reverse: false }] },
  }, itemAtlas);
  if (!unpublished.some((error) => error.includes("非掲載の項目本文"))) {
    throw new Error("項目本文の自己テスト失敗: 非掲載の項目本文が公開ファイルに残っていました。");
  }
  console.log("自己テスト: ルート・ネストした重複キー、ID・参照・形式エラー、ResearchGate の URL、項目本文のID・件数・ライセンス、workplacePhrases を検出できました。");
}

function printSummary(summary) {
  console.log(`概念数: ${summary.conceptCount}`);
  console.log(`尺度数: ${summary.scaleCount}`);
  console.log(`個別の尺度使用研究数: ${summary.usageStudyCount}`);
  console.log(`登録版そのものが3・4項目: ${summary.registeredShortScaleCount}`);
  console.log(`個別使用研究で3・4項目版を確認済み: ${summary.usageShortScaleCount}`);
  console.log(`目的別の尺度選択ガイド: ${summary.decisionGuideCount}概念`);
  console.log(`根拠つき関係: ${summary.relationCount}件`);
  if (summary.conceptsWithWorkplacePhrases != null) {
    console.log(`問い→概念の言い回し: ${summary.conceptsWithWorkplacePhrases}/${summary.conceptCount}概念・${summary.workplacePhraseCount}件`);
  }
  console.log("日本語情報:");
  for (const [label, count] of Object.entries(summary.statusCounts)) console.log(`  ${label}: ${count}`);
}

const argument = process.argv[2];
if (argument !== undefined && argument !== "--self-test") {
  console.error("検証対象はこのリポジトリのdata.jsに固定されています。指定できる引数は --self-test だけです。");
  process.exitCode = 1;
} else if (argument === "--self-test") {
  runSelfTest();
  process.exit(0);
} else {
  try {
    const { atlas, duplicateErrors } = loadAtlas(path.resolve("data.js"));
    const itemsFile = path.resolve("items.js");
    const loadedItems = loadItems(itemsFile);
    const itemErrors = loadedItems.missing ? [] : [...loadedItems.duplicateErrors, ...validateItems(loadedItems.items, atlas)];
    if (!loadedItems.missing && (loadedItems.items == null || typeof loadedItems.items !== "object" || Array.isArray(loadedItems.items))) {
      itemErrors.push("items.js: window.ATLAS_ITEMS が読み込めません。");
    }
    const { errors, warnings = [], summary } = validateAtlas(atlas, duplicateErrors);
    errors.push(...itemErrors);
    if (loadedItems.missing) console.log("items.js はありません。項目本文の検査はスキップしました。");
    if (errors.length > 0) {
      console.error(`データ検証に失敗しました（${errors.length}件）。`);
      for (const error of errors) console.error(`- ${error}`);
      process.exitCode = 1;
    } else {
      console.log("データ検証に成功しました。");
      printSummary(summary);
      if (!loadedItems.missing && loadedItems.items && typeof loadedItems.items === "object") {
        const published = Object.values(loadedItems.items).filter((record) => record?.published === true);
        const itemCount = published.reduce((count, record) => count + (record.items?.length || 0), 0);
        console.log(`掲載する項目本文: ${published.length}尺度・${itemCount}項目`);
      }
      if (warnings.length) {
        console.log(`警告 ${warnings.length}件:`);
        for (const warning of warnings) console.log(`- ${warning}`);
      }
    }
  } catch (error) {
    console.error(`データ検証に失敗しました: ${error.message}`);
    process.exitCode = 1;
  }
}
