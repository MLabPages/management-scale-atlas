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

const EXPECTED = [
  { query: "若手がすぐ辞める", top: ["turnover-intention"] },
  { query: "会議で誰も意見を言わない", top: ["psychological-safety"] },
  { query: "リピートが増えない", top: ["repurchase-intention"] },
  { query: "口コミで広がらない", top: ["positive-word-of-mouth"] },
  { query: "やる気が下がっている", top: ["work-engagement"] },
  { query: "上司の威圧をなくしたい", top: ["abusive-supervision"] },
  { query: "ブランドへの愛着が薄い", top: ["brand-attachment"] },
];

const atlas = loadAtlas();
let failed = 0;
const report = [];

for (const caseRow of EXPECTED) {
  const matches = QuestionMatch.matchConceptsByQuestion(atlas.concepts, caseRow.query, { limit: 8 });
  const topIds = matches.slice(0, 3).map((row) => row.concept.id);
  const ok = caseRow.top.every((id) => topIds.includes(id) || matches[0]?.concept.id === id);
  const firstOk = caseRow.top.includes(topIds[0]);
  if (!firstOk) failed += 1;
  report.push({
    query: caseRow.query,
    expectedTop: caseRow.top[0],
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

// Normalization smoke checks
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

console.log("");
console.log("Matcher examples (top 3):");
for (const row of report) {
  console.log(`- ${row.query}`);
  for (const [index, hit] of row.top3.entries()) {
    console.log(`  ${index + 1}. ${hit.nameJa} (${hit.id}) score=${hit.score} matched=${hit.matched.join(" / ")}`);
  }
}

if (failed) {
  console.error(`問い→概念マッチャー検証に失敗しました（${failed}件）。`);
  process.exitCode = 1;
} else {
  console.log("問い→概念マッチャー検証に成功しました。");
}
