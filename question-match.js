// Client-side 「問い→概念」 matcher. No AI / no server.
// Shared by the browser app and Node self-tests (plain script, not ESM).

(function (root) {
  const KATA_TO_HIRA_OFFSET = 0x60;
  const PUNCT_RE = /[\s\u3000\u00A0!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~、。．，・「」『』（）〔〕［］【】〈〉《》！？：；〜～…‥ーｰ]+/g;
  const VERB_ENDINGS = [
    "しています", "していません", "してしまう", "してほしい", "して欲しい",
    "したい", "しない", "させる", "される", "できる", "できない",
    "ている", "てない", "でした", "ます", "ません", "だった", "である",
    "です", "だ", "する", "した", "して", "ない", "たい", "れる", "られる",
  ].sort((a, b) => b.length - a.length);

  function toHiragana(text) {
    return String(text).replace(/[\u30A1-\u30F6]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - KATA_TO_HIRA_OFFSET)
    );
  }

  function stripVerbEndings(text) {
    let out = text;
    let changed = true;
    while (changed && out.length > 2) {
      changed = false;
      for (const ending of VERB_ENDINGS) {
        if (out.endsWith(ending) && out.length - ending.length >= 2) {
          out = out.slice(0, -ending.length);
          changed = true;
          break;
        }
      }
    }
    return out;
  }

  function normalizeMatchText(text) {
    if (text == null) return "";
    let s = String(text).normalize("NFKC").toLowerCase();
    s = toHiragana(s);
    s = s.replace(PUNCT_RE, "");
    s = stripVerbEndings(s);
    return s;
  }

  function characterBigrams(text) {
    const chars = Array.from(text);
    const grams = new Set();
    if (chars.length === 1) grams.add(chars[0]);
    for (let i = 0; i < chars.length - 1; i += 1) grams.add(chars[i] + chars[i + 1]);
    return grams;
  }

  function bigramOverlapScore(a, b) {
    if (!a || !b) return 0;
    const A = characterBigrams(a);
    const B = characterBigrams(b);
    if (!A.size || !B.size) return 0;
    let hit = 0;
    for (const g of A) if (B.has(g)) hit += 1;
    const denom = Math.min(A.size, B.size);
    return denom ? hit / denom : 0;
  }

  function phraseMatchScore(queryNorm, phraseNorm) {
    if (!queryNorm || !phraseNorm) return { score: 0, kind: null };
    if (queryNorm === phraseNorm) return { score: 1, kind: "exact" };
    if (queryNorm.includes(phraseNorm) || phraseNorm.includes(queryNorm)) {
      const coverage = Math.min(queryNorm.length, phraseNorm.length) / Math.max(queryNorm.length, phraseNorm.length);
      return { score: 0.72 + 0.28 * coverage, kind: "containment" };
    }
    const overlap = bigramOverlapScore(queryNorm, phraseNorm);
    if (overlap >= 0.45) return { score: 0.25 + 0.45 * overlap, kind: "bigram" };
    return { score: 0, kind: null };
  }

  function textFieldScore(queryNorm, fieldText) {
    const fieldNorm = normalizeMatchText(fieldText);
    if (!queryNorm || !fieldNorm) return 0;
    if (queryNorm === fieldNorm || fieldNorm.includes(queryNorm) || queryNorm.includes(fieldNorm)) {
      return 0.55;
    }
    const overlap = bigramOverlapScore(queryNorm, fieldNorm);
    return overlap >= 0.5 ? 0.18 * overlap : 0;
  }

  /**
   * @param {object} concept
   * @param {string} query
   * @returns {{ score: number, matchedPhrases: string[], reasons: string[] } | null}
   */
  function scoreConceptQuery(concept, query) {
    const queryNorm = normalizeMatchText(query);
    if (queryNorm.length < 2) return null;

    const phrases = Array.isArray(concept.workplacePhrases) ? concept.workplacePhrases : [];
    const matched = [];
    let phraseScore = 0;
    for (const phrase of phrases) {
      const phraseNorm = normalizeMatchText(phrase);
      const { score, kind } = phraseMatchScore(queryNorm, phraseNorm);
      if (score > 0 && kind) {
        matched.push({ phrase, score, kind });
        phraseScore = Math.max(phraseScore, score);
      }
    }
    matched.sort((a, b) => b.score - a.score);

    const nameScore = Math.max(
      textFieldScore(queryNorm, concept.nameJa),
      textFieldScore(queryNorm, concept.nameEn)
    ) * 0.35;
    const aliasScore = (Array.isArray(concept.aliases) ? concept.aliases : [])
      .map((alias) => textFieldScore(queryNorm, alias))
      .reduce((max, value) => Math.max(max, value), 0) * 0.3;
    const definitionScore = textFieldScore(queryNorm, concept.definitionJa) * 0.22;

    const bonus = matched.length > 1 ? Math.min(0.12, (matched.length - 1) * 0.04) : 0;
    const score = phraseScore + nameScore + aliasScore + definitionScore + bonus;
    if (score < 0.22) return null;

    return {
      score,
      matchedPhrases: matched.slice(0, 3).map((row) => row.phrase),
      reasons: matched.slice(0, 3).map((row) => row.phrase),
    };
  }

  /**
   * @param {object[]} concepts
   * @param {string} query
   * @param {{ limit?: number }} [options]
   */
  function matchConceptsByQuestion(concepts, query, options = {}) {
    const limit = options.limit ?? 8;
    const ranked = [];
    for (const concept of concepts) {
      const result = scoreConceptQuery(concept, query);
      if (result) ranked.push({ concept, ...result });
    }
    ranked.sort((a, b) => b.score - a.score || a.concept.nameJa.localeCompare(b.concept.nameJa, "ja"));
    return ranked.slice(0, limit);
  }

  const api = {
    normalizeMatchText,
    matchConceptsByQuestion,
    scoreConceptQuery,
    EXAMPLE_QUERIES: [
      "若手がすぐ辞める",
      "会議で誰も意見を言わない",
      "やる気が下がっている",
      "リピートが増えない",
      "口コミで広がらない",
      "値上げしたら客が離れた",
      "広告を見てもらえていない",
      "ブランドに愛着を持ってほしい",
      "選択肢が多すぎて売れない",
    ],
  };

  root.QuestionMatch = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
