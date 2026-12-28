// Editorial ratings for the legacy bank, keyed by stable source IDs.
const ratings = new Map();
function rate(prefix, width, easy, hard) {
  for (const [level, ids] of Object.entries({ easy, hard })) {
    for (const id of ids) ratings.set(prefix + String(id).padStart(width, '0'), level);
  }
}
rate('', 0, [1, 2, 4, 16, 21, 24, 26, 27, 28, 30, 32, 34], [3, 9, 13, 15, 18, 19, 25, 33, 41, 43, 44]);
rate('idx_', 0, [1, 16, 17, 18, 19, 20, 21, 27, 33, 35, 36, 38], [10, 12, 13, 42, 43]);
rate('pt3_d01_', 3, [4], [3, 12, 13]);
rate(
  'pt3_d02_',
  3,
  [3, 4, 5, 7, 9, 10, 12, 13, 14, 16, 23, 26, 49, 51, 54, 55, 57, 59, 63, 78, 84, 98, 101, 108, 117],
  [11, 15, 17, 19, 24, 25, 29, 32, 33, 36, 39, 40, 43, 44, 45, 48, 56, 60, 65, 75, 80, 85, 89, 90, 92, 93, 94, 96, 97, 102, 103, 104, 105, 109, 113]
);

export const DIFFICULTY_ORDER = ['easy', 'medium', 'hard'];
export const DIFFICULTY_VI_LABELS = {
  easy: 'Dễ',
  medium: 'Trung bình',
  hard: 'Khó'
};
const LEVEL_INDEX = { easy: 0, medium: 1, hard: 2 };

export function resolveDifficulty(q) {
  const d = q?.difficulty;
  if (d === 'easy' || d === 'medium' || d === 'hard') return d;
  return ratings.get(String(q?.id)) || 'medium';
}

export function ratePT3(q) {
  return { ...q, difficulty: resolveDifficulty(q) };
}

/**
 * Largest Remainder Method (Hamilton) for exact 30 / 40 / 30 difficulty quotas.
 * Tie-break favors easier difficulty: easy (0) < medium (1) < hard (2).
 */
export function computeDifficultyQuotas(count = 0) {
  const n = Math.max(0, Math.floor(Number(count) || 0));
  if (n === 0) return { easy: 0, medium: 0, hard: 0 };
  const raw = [n * 30, n * 40, n * 30];
  const base = raw.map(v => Math.floor(v / 100));
  const rem = raw.map(v => v % 100);
  const leftover = n - (base[0] + base[1] + base[2]);
  const order = [0, 1, 2].sort((a, b) => (rem[b] - rem[a]) || (a - b));
  for (let i = 0; i < leftover; i += 1) {
    base[order[i]] += 1;
  }
  return { easy: base[0], medium: base[1], hard: base[2] };
}

/**
 * Single source of truth for BOTH the live preview and gradedSample().
 * Redistributes shortages proportionally to remaining capacity per tier
 * using exact integer Largest Remainder (tie-break favors easier).
 */
export function computeGradedPlan(pool = [], count = 0) {
  const availArr = [0, 0, 0];
  for (const q of pool || []) {
    const idx = LEVEL_INDEX[resolveDifficulty(q)] ?? 1;
    availArr[idx] += 1;
  }
  const totalAvailable = availArr[0] + availArr[1] + availArr[2];
  const requestedCount = Math.max(0, Math.floor(Number(count) || 0));
  const actualCount = Math.min(requestedCount, totalAvailable);

  const targetObj = computeDifficultyQuotas(actualCount);
  const targetArr = [targetObj.easy, targetObj.medium, targetObj.hard];
  const assigned = [
    Math.min(targetArr[0], availArr[0]),
    Math.min(targetArr[1], availArr[1]),
    Math.min(targetArr[2], availArr[2])
  ];

  const deficit = actualCount - (assigned[0] + assigned[1] + assigned[2]);
  if (deficit > 0) {
    const cap = [
      availArr[0] - assigned[0],
      availArr[1] - assigned[1],
      availArr[2] - assigned[2]
    ];
    const totalCap = cap[0] + cap[1] + cap[2];
    if (deficit >= totalCap) {
      assigned[0] += cap[0];
      assigned[1] += cap[1];
      assigned[2] += cap[2];
    } else {
      const rawAdd = cap.map(c => deficit * c);
      const addBase = rawAdd.map(v => Math.floor(v / totalCap));
      const addRem = rawAdd.map(v => v % totalCap);
      const remLeft = deficit - (addBase[0] + addBase[1] + addBase[2]);
      const rank = [0, 1, 2]
        .filter(i => cap[i] - addBase[i] > 0)
        .sort((a, b) => (addRem[b] - addRem[a]) || (a - b));
      for (let i = 0; i < remLeft; i += 1) {
        addBase[rank[i]] += 1;
      }
      assigned[0] += addBase[0];
      assigned[1] += addBase[1];
      assigned[2] += addBase[2];
    }
  }

  const shortages = [];
  for (let i = 0; i < 3; i += 1) {
    if (targetArr[i] > availArr[i]) {
      const level = DIFFICULTY_ORDER[i];
      shortages.push({
        level,
        label: DIFFICULTY_VI_LABELS[level],
        wanted: targetArr[i],
        available: availArr[i],
        deficit: targetArr[i] - availArr[i]
      });
    }
  }

  return {
    requestedCount,
    actualCount,
    totalAvailable,
    targetQuota: targetObj,
    available: { easy: availArr[0], medium: availArr[1], hard: availArr[2] },
    planned: { easy: assigned[0], medium: assigned[1], hard: assigned[2] },
    shortages,
    hasShortage: shortages.length > 0
  };
}

const FILLER_STOP_WORDS = new Set([
  'find', 'determine', 'what', 'which', 'how', 'many', 'compute', 'evaluate',
  'following', 'given', 'consider', 'suppose', 'let', 'choose', 'select',
  'the', 'is', 'are', 'was', 'were', 'of', 'in', 'to', 'for', 'from', 'with',
  'and', 'or', 'on', 'at', 'by', 'as', 'an', 'a', 'that', 'this', 'these',
  'there', 'does', 'have', 'has', 'be', 'can', 'if', 'then', 'when', 'where',
  'number', 'value', 'result', 'answer', 'correct', 'using', 'use', 'show'
]);

const SKILL_RULES = [
  // Chapter 1: Logic
  [/contrapositive|converse|inverse/i, 'conditional_forms'],
  [/truth[\s-]?table/i, 'truth_table'],
  [/tautolog|contradict|contingenc/i, 'tautology_class'],
  [/de\s*morgan|equivalent|simplify|reduce/i, 'logical_equiv'],
  [/negat/i, 'negation'],
  [/nested|∀.*∃|∃.*∀|forall.*exists|exists.*forall/i, 'nested_quantifiers'],
  [/modus|syllogism|inference|premise|fallacy/i, 'rules_of_inference'],
  [/bit[\s-]?string|bitwise|xor|⊕/i, 'bitwise_logic'],
  // Chapter 2: Sets & Functions
  [/power[\s-]?set|subsets?|cardinality/i, 'set_cardinality_power'],
  [/symmetric[\s-]?diff|complement|union|intersection|set[\s-]?op/i, 'set_operations'],
  [/injective|one-to-one|surjective|onto|biject/i, 'function_classification'],
  [/composit|∘/i, 'function_composition'],
  [/floor|ceiling|⌊|⌈/i, 'floor_ceiling'],
  [/summation|geometric|arithmetic|∑|\\sum/i, 'summations'],
  // Chapter 3: Algorithms & Complexity
  [/binary[\s-]?search/i, 'binary_search'],
  [/linear[\s-]?search/i, 'linear_search'],
  [/insertion[\s-]?sort|bubble[\s-]?sort|selection[\s-]?sort/i, 'sorting'],
  [/greedy|change[\s-]?making|coins?|cents/i, 'greedy_change'],
  [/big[\s-]?o|omega|theta|asymptotic|growth|\bO\(|\bΘ\(|\bΩ\(/i, 'asymptotic_growth'],
  [/comparisons|iterations|prints|nested\s+loop|loop/i, 'loop_complexity'],
  // Chapter 4: Number Theory
  [/congruen|modulo|\bmod\b|\bdiv\b|remainder|residue/i, 'modular_arith'],
  [/binary|hexadecimal|octal|base\s+\d|decimal/i, 'base_conversion'],
  [/gcd|lcm|euclid|coprime|relatively[\s-]?prime|trial\s+division/i, 'gcd_primes'],
  [/hash|pseudorandom|linear\s+congruential/i, 'hash_prng'],
  // Chapter 5: Induction & Recursion
  [/strong\s+induction|mathematical\s+induction|base\s+case|inductive|induction/i, 'induction'],
  [/structural\s+induction|recursively\s+defined|recursive\s+def/i, 'recursive_def'],
  [/recursive\s+alg|calls|stack/i, 'recursive_calls'],
  // Chapter 6: Counting
  [/pigeonhole/i, 'pigeonhole'],
  [/product\s+rule|sum\s+rule|inclusion/i, 'counting_rules'],
  [/permut|combinat|committee|tournament|unordered/i, 'perm_comb'],
  // Chapter 8: Recurrence & Master Theorem
  [/avoid|consecutive|without\s+00|without\s+11|binary\s+string/i, 'bitstring_recurrence'],
  [/master\s+theorem|divide[\s-]?and[\s-]?conquer|T\(n\)|T\(/i, 'master_dnc'],
  // Chapter 10: Graphs
  [/dijkstra|shortest[\s-]?path/i, 'dijkstra'],
  [/degree[\s-]?sequence|in-?degree|out-?degree|sum\s+of.*degree|handshak/i, 'degree_sequence'],
  [/bipartite/i, 'bipartite'],
  [/hypercube|\bQ_?\d|\bQ_\{?n/i, 'hypercube'],
  [/wheel|\bW_?\d|\bW_\{?n/i, 'wheel'],
  [/adjacency[\s-]?matrix/i, 'adjacency_matrix'],
  [/incidence[\s-]?matrix/i, 'incidence_matrix'],
  [/isomorph/i, 'isomorphism'],
  [/strongly[\s-]?connected|\bscc\b/i, 'scc'],
  [/cut[\s-]?vert|articulation/i, 'cut_vertex'],
  [/cut[\s-]?edge|bridge/i, 'bridge'],
  [/walk|paths?\s+of\s+length|A\^\d/i, 'walks_matrix'],
  [/euler/i, 'euler'],
  [/hamilton/i, 'hamilton'],
  [/planar|regions/i, 'planar'],
  [/chromatic|coloring|schedule/i, 'coloring'],
  // Chapter 11: Trees
  [/huffman|average\s+number\s+of\s+bits/i, 'huffman'],
  [/prefix[\s-]?code|decode|coding\s+scheme/i, 'prefix_code'],
  [/counterfeit|conterfeit|weighing|coins/i, 'decision_tree_coins'],
  [/binary[\s-]?search[\s-]?tree|\bbst\b/i, 'bst'],
  [/preorder/i, 'preorder'],
  [/inorder/i, 'inorder'],
  [/postorder/i, 'postorder'],
  [/prefix[\s-]?notation|polish\s+notation/i, 'prefix_notation'],
  [/postfix|reverse[\s-]?polish/i, 'postfix_notation'],
  [/depth[\s-]?first|\bdfs\b/i, 'dfs'],
  [/breadth[\s-]?first|\bbfs\b/i, 'bfs'],
  [/prim\b/i, 'prim'],
  [/kruskal/i, 'kruskal'],
  [/minimum[\s-]?spanning|\bmst\b/i, 'mst'],
  [/spanning[\s-]?tree/i, 'spanning_tree'],
  [/full\s+(?:\$?m\$?|\d+)-?ary|internal\s+vert|leaves/i, 'm_ary_tree'],
  [/ancestors?|descendants?|siblings?|parent|rooted\s+tree/i, 'tree_terminology']
];

function extractTopicCode(topic = '') {
  const m = String(topic).match(/^(\d+\.\d+(?:[–-]\d+\.\d+)?)/);
  return m ? m[1] : String(topic).slice(0, 12).toLowerCase().trim() || 'gen';
}

function normalizeStemForFamily(raw = '') {
  return String(raw)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\\(?:text|textbf|operatorname|mathbf|mathbb|mathcal|frac|left|right|quad|qquad|begin|end)\b/g, ' ')
    .replace(/[$_{}\[\]().,;:?!'"`~+=*/\\|<>^−–—]/g, ' ')
    .replace(/\b\d+\b/g, ' ')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Skill-based question family identifier.
 * Preserves explicit q.family verbatim (contract for drills/notebook/v55).
 * For questions without q.family, classifies by (topicCode, skillPattern)
 * so numeric/phrasing variants collapse to the same family.
 */
export function getQuestionFamily(q) {
  if (q?.family) return String(q.family);
  const topicCode = extractTopicCode(q?.topic);
  const text = String(q?.question || '').replace(/<[^>]*>/g, ' ');
  for (const [pattern, label] of SKILL_RULES) {
    if (pattern.test(text)) {
      return `${topicCode}::${label}`;
    }
  }
  const tokens = normalizeStemForFamily(text)
    .split(' ')
    .filter(t => t.length > 2 && !FILLER_STOP_WORDS.has(t));
  return `${topicCode}::${tokens.slice(0, 5).join('_') || 'misc'}`;
}

/**
 * Collect IDs from the most recent `windowSize` draws/sessions in the current scope.
 * Weight: most recent = windowSize, 2nd = windowSize - 1, ..., oldest = 1.
 */
export function getRecentDrawIds(progress, windowSize = 3, familyLookup = null) {
  const idPenalty = new Map();
  const familyRecency = new Map();
  if (!progress || windowSize <= 0) return { idPenalty, familyRecency };

  const entries = [];
  const pushSession = (rec, tsField) => {
    if (!rec) return;
    const rawIds = Array.isArray(rec.questionIds) && rec.questionIds.length > 0
      ? rec.questionIds
      : Array.isArray(rec.details)
        ? rec.details.map(d => d?.questionId).filter(x => x !== null && x !== undefined)
        : [];
    if (rawIds.length === 0) return;
    const ts = Number(rec[tsField]) || 0;
    const ids = rawIds.map(String);
    const sig = rec.attemptId ? `att:${rec.attemptId}` : `ts:${ts}:${ids.slice(0, 5).join(',')}:${ids.length}`;
    entries.push({ sig, ts, ids });
  };

  for (const d of progress.recentDraws || []) pushSession(d, 'createdAt');
  for (const e of progress.examHistory || []) pushSession(e, 'submittedAt');
  for (const p of progress.practiceSessions || []) pushSession(p, 'submittedAt');

  const seenSig = new Set();
  const seenIdSet = new Set();
  const unique = entries
    .sort((a, b) => b.ts - a.ts)
    .filter(item => {
      const idSig = [...item.ids].sort().join(',');
      if (seenSig.has(item.sig) || seenIdSet.has(idSig)) return false;
      seenSig.add(item.sig);
      seenIdSet.add(idSig);
      return true;
    })
    .slice(0, windowSize);

  unique.forEach((entry, idx) => {
    const weight = windowSize - idx;
    const seenInDraw = new Set();
    for (const idStr of entry.ids) {
      if (seenInDraw.has(idStr)) continue;
      seenInDraw.add(idStr);
      idPenalty.set(idStr, (idPenalty.get(idStr) || 0) + weight);
      if (familyLookup) {
        const fam = typeof familyLookup === 'function' ? familyLookup(idStr) : familyLookup.get(idStr);
        if (fam) familyRecency.set(fam, (familyRecency.get(fam) || 0) + weight);
      }
    }
  });

  return { idPenalty, familyRecency };
}

function getLastSeenAt(progress, idStr) {
  if (!progress) return 0;
  return Math.max(
    progress.practiceLatest?.[idStr]?.updatedAt || 0,
    progress.examLatest?.[idStr]?.updatedAt || 0
  );
}

function isQuestionSeen(progress, idStr) {
  if (!progress) return false;
  if (progress.practiceLatest?.[idStr] || progress.examLatest?.[idStr]) return true;
  return (progress.questionStats?.[idStr]?.attempts || 0) > 0;
}

/**
 * Upstream-shuffled graded sampling using exact 30/40/30 Largest Remainder quotas,
 * capacity-proportional redistribution, skill-family dedup, unseen priority,
 * and cross-3-draw anti-repeat.
 * Accepts boolean `balance` (legacy) or options object.
 */
export function gradedSample(shuffled, count, progress = null, balanceOrOpts = false) {
  const opts =
    balanceOrOpts && typeof balanceOrOpts === 'object'
      ? balanceOrOpts
      : { balanceTopics: Boolean(balanceOrOpts) };
  const balanceTopics = Boolean(opts.balanceTopics);
  const recentWindow = Number.isInteger(opts.recentWindow) ? opts.recentWindow : 3;
  const familyById = opts.familyById instanceof Map ? opts.familyById : null;

  const getFam = q => {
    const idStr = String(q.id);
    if (familyById && familyById.has(idStr)) return familyById.get(idStr);
    return getQuestionFamily(q);
  };

  const plan = computeGradedPlan(shuffled, count);
  const targets = [plan.planned.easy, plan.planned.medium, plan.planned.hard];

  // Build family lookup over current pool so recent IDs get family recency weights
  const poolFamilyMap = new Map();
  for (const q of shuffled) {
    poolFamilyMap.set(String(q.id), getFam(q));
  }
  const recent = getRecentDrawIds(progress, recentWindow, poolFamilyMap);

  const buckets = [new Map(), new Map(), new Map()];
  for (const q of shuffled) {
    const levelIdx = LEVEL_INDEX[resolveDifficulty(q)] ?? 1;
    const fam = poolFamilyMap.get(String(q.id));
    let group = buckets[levelIdx].get(fam);
    if (!group) {
      group = [];
      buckets[levelIdx].set(fam, group);
    }
    group.push(q);
  }

  // Sort each family queue so the BEST candidate sits at the end (.at(-1)) for O(1) pop.
  // Worst (highest penalty) first, best (lowest penalty) last.
  const itemPenalty = q => {
    const idStr = String(q.id);
    const seen = isQuestionSeen(progress, idStr) ? 10_000 : 0;
    const recId = (recent.idPenalty.get(idStr) || 0) * 2_000;
    const last = getLastSeenAt(progress, idStr) > 0 ? 1 : 0;
    return seen + recId + last;
  };
  for (const bucket of buckets) {
    for (const group of bucket.values()) {
      group.sort((a, b) => itemPenalty(b) - itemPenalty(a));
    }
  }

  const usedFamilies = new Map();
  const usedTopics = new Map();
  const usedIds = new Set();
  const result = [[], [], []];

  for (let level = 0; level < 3; level += 1) {
    const bucket = buckets[level];
    const need = targets[level];
    for (let k = 0; k < need; k += 1) {
      if (bucket.size === 0) break;
      let bestKey = null;
      let bestScore = Infinity;
      for (const [fam, group] of bucket) {
        const q = group.at(-1);
        const idStr = String(q.id);
        const seen = isQuestionSeen(progress, idStr) ? 10_000 : 0;
        const recId = (recent.idPenalty.get(idStr) || 0) * 2_000;
        const recFam = (recent.familyRecency.get(fam) || 0) * 100;
        const famUsed = (usedFamilies.get(fam) || 0) * 1_000_000;
        const topicUsed = (usedTopics.get(q.topic) || 0) * (balanceTopics ? 100_000 : 500);
        const last = getLastSeenAt(progress, idStr) > 0 ? 1 : 0;
        const score = famUsed + topicUsed + seen + recId + recFam + last;
        if (score < bestScore) {
          bestScore = score;
          bestKey = fam;
          if (bestScore === 0) break;
        }
      }
      if (bestKey === null) break;
      const group = bucket.get(bestKey);
      const q = group.pop();
      if (group.length === 0) bucket.delete(bestKey);
      const idStr = String(q.id);
      if (usedIds.has(idStr)) continue;
      usedIds.add(idStr);
      usedFamilies.set(bestKey, (usedFamilies.get(bestKey) || 0) + 1);
      usedTopics.set(q.topic, (usedTopics.get(q.topic) || 0) + 1);
      result[level].push(q);
    }
  }

  return result.flat();
}
