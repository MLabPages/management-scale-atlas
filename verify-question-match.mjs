#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const QuestionMatch = require("./question-match.js");

function loadAtlas() {
  const source = fs.readFileSync(path.resolve("data.js"), "utf8");
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(`${source}\nglobalThis.ATLAS_DATA = ATLAS_DATA;`, sandbox);
  return sandbox.ATLAS_DATA;
}

function questionSuggestionsFor(atlas, concept) {
  const byId = new Map();
  const conceptIds = new Set(atlas.concepts.map((c) => c.id));
  const add = (id, direction) => {
    if (!id || id === concept.id || !conceptIds.has(id)) return;
    const rank = { cause: 3, outcome: 3, related: 1 };
    const prev = byId.get(id);
    if (prev && rank[prev] >= rank[direction]) return;
    byId.set(id, direction);
  };
  for (const id of concept.typicalAntecedents || []) add(id, "cause");
  for (const id of concept.typicalOutcomes || []) add(id, "outcome");
  for (const other of atlas.concepts) {
    if ((other.typicalOutcomes || []).includes(concept.id)) add(other.id, "cause");
    if ((other.typicalAntecedents || []).includes(concept.id)) add(other.id, "outcome");
  }
  for (const relation of atlas.relations || []) {
    if (!(relation.conceptIds || []).includes(concept.id)) continue;
    add(relation.conceptIds.find((id) => id !== concept.id), "related");
  }
  for (const id of concept.relatedConcepts || []) add(id, "related");
  return [...byId.entries()].map(([id, direction]) => ({ id, direction }));
}

const EXPECTED = [
  { query: "若手がすぐ辞める", top: ["turnover-intention"] },
  { query: "会議で誰も意見を言わない", top: ["psychological-safety"] },
  { query: "やる気が下がっている", top: ["work-engagement"] },
  { query: "リピートが増えない", top: ["repurchase-intention"] },
  { query: "口コミで広がらない", top: ["positive-word-of-mouth"] },
  { query: "値上げしたら客が離れた", top: ["price-fairness", "switching-intention", "willingness-to-pay-premium"] },
  { query: "広告を見てもらえていない", top: ["attitude-toward-the-ad"] },
  { query: "ブランドに愛着を持ってほしい", top: ["brand-attachment"] },
  { query: "選択肢が多すぎて売れない", top: ["choice-overload"] },
  { query: "上司の威圧をなくしたい", top: ["abusive-supervision"] },
];

const atlas = loadAtlas();
let failed = 0;
const report = [];

for (const caseRow of EXPECTED) {
  const matches = QuestionMatch.matchConceptsByQuestion(atlas.concepts, caseRow.query, { limit: 8 });
  const topIds = matches.slice(0, 3).map((row) => row.concept.id);
  const firstOk = caseRow.top.includes(topIds[0]);
  if (!firstOk) failed += 1;
  report.push({
    query: caseRow.query,
    expectedTop: caseRow.top,
    top3: matches.slice(0, 3).map((row) => ({
      id: row.concept.id,
      nameJa: row.concept.nameJa,
      score: Number(row.score.toFixed(3)),
      matched: row.matchedPhrases,
    })),
    pass: firstOk,
  });
  const mark = firstOk ? "OK" : "NG";
  console.log(`[${mark}] 「${caseRow.query}」 → ${topIds.join(", ") || "(なし)"}`);
}

const normCases = [
  ["会議で　誰も意見を言わない！", "会議で誰も意見を言わない"],
  ["リピートが増えない。", "リピートが増えない"],
  ["やる気が下がっている", "やる気が下がっている"],
];
for (const [input, phrase] of normCases) {
  const a = QuestionMatch.normalizeMatchText(input);
  const b = QuestionMatch.normalizeMatchText(phrase);
  if (!(a.includes(b) || b.includes(a) || a === b)) {
    failed += 1;
    console.error(`正規化失敗: ${input} / ${phrase} => ${a} / ${b}`);
  }
}

let withDirectional = 0;
let withAny = 0;
let withNone = 0;
for (const concept of atlas.concepts) {
  const suggestions = questionSuggestionsFor(atlas, concept);
  const directional = suggestions.some((row) => row.direction === "cause" || row.direction === "outcome");
  if (directional) withDirectional += 1;
  if (suggestions.length) withAny += 1;
  else withNone += 1;
}

console.log("");
console.log("Matcher examples (top 3):");
for (const row of report) {
  console.log(`- ${row.query}`);
  for (const [index, hit] of row.top3.entries()) {
    console.log(`  ${index + 1}. ${hit.nameJa} (${hit.id}) score=${hit.score} matched=${hit.matched.join(" / ")}`);
  }
}

console.log("");
console.log(`Suggestion coverage: directional=${withDirectional}, any=${withAny}, none=${withNone}, total=${atlas.concepts.length}`);

if (failed) {
  console.error(`問い→概念マッチャー検証に失敗しました（${failed}件）。`);
  process.exitCode = 1;
} else {
  console.log("問い→概念マッチャー検証に成功しました。");
}
