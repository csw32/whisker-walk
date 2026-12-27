// Whisker Walk rules. No browser code in here, so it can be tested with node.
export const TRAITS = ["paws", "whiskers", "heart"];
export const LEVELS = ["Kit", "Rover", "Ranger", "Guardian", "Legend"];
export const LEVEL_AT = [0, 3, 8, 14, 21];
export const MAX_POOL = 8;
export const MAX_TREATS = 9;
export const MAX_TRAIT = 5;
export const DIFF = { easy: 3, normal: 4, hard: 5 };

export function newCat(o = {}) {
  return {
    id: o.id || "c" + Math.random().toString(36).slice(2, 9),
    player: "", name: "", coat: "tabby", good: "", good2: "", quirk: "",
    spark: "", spark2: "", best: "paws", least: "heart",
    traits: { paws: 3, whiskers: 2, heart: 1 },
    mode: "normal", ouch: 0, maxOuch: 3, stars: 0, level: 0,
    sparkUsed: 0, freeUsed: false, next: 0, ...o,
  };
}

export function setTraits(cat, best, least) {
  if (best === least) least = TRAITS.find((t) => t !== best);
  cat.best = best; cat.least = least;
  for (const t of TRAITS) cat.traits[t] = t === best ? 3 : t === least ? 1 : 2;
  return cat;
}

export function newGame(o = {}) {
  return {
    v: 1, id: "g" + Math.random().toString(36).slice(2, 9), name: "Our adventure",
    story: "lostpurr", ch: 0, showEnd: false, done: false, cats: [], treats: 3, log: [],
    places: [], kinds: [], spot: null, enc: null, roll: null, starCats: true,
    hootCame: false, created: Date.now(), ...o,
  };
}

export const tuckered = (c) => c.ouch >= c.maxOuch;
export const sparkCount = (c) => (c.spark ? 1 : 0) + (c.spark2 ? 1 : 0);
export const sparksLeft = (c) => Math.max(0, sparkCount(c) - c.sparkUsed);
export const helpDice = (helper) => (!helper || tuckered(helper) ? 0 : helper.mode === "helper" ? 2 : 1);

// opts: {trait, good, spark, helper (a cat), spot}
export function pool(cat, opts) {
  let n = cat.traits[opts.trait] || 1;
  if (opts.good) n += 1;
  if (opts.spark && sparksLeft(cat) > 0) n += 2;
  n += helpDice(opts.helper);
  if (opts.spot) n += 1;
  n += cat.next || 0;
  return Math.max(1, Math.min(MAX_POOL, n));
}

export function d6() {
  const b = new Uint8Array(1);
  do globalThis.crypto.getRandomValues(b); while (b[0] >= 252);
  return (b[0] % 6) + 1;
}
export const rollDice = (n, die = d6) => Array.from({ length: n }, () => die());
export const prints = (dice, diff) => dice.filter((d) => d >= DIFF[diff]).length;
export const band = (n) => (n <= 0 ? "uhoh" : n === 1 ? "but" : n === 2 ? "yes" : "wow");

export function hurt(cat) { cat.ouch = Math.min(cat.maxOuch, cat.ouch + 1); return tuckered(cat); }
export function heal(cat, n = 1) { cat.ouch = Math.max(0, cat.ouch - n); }
export function revive(cat, full) { cat.ouch = full ? 0 : Math.max(0, cat.maxOuch - 2); }
export function addTreats(g, n) { g.treats = Math.max(0, Math.min(MAX_TREATS, g.treats + n)); }

export function newScene(g) {
  for (const c of g.cats) { c.sparkUsed = 0; c.freeUsed = false; }
}

export const canLevel = (c) => c.level < LEVELS.length - 1 && c.stars >= LEVEL_AT[c.level + 1];
export const toNext = (c) => (c.level >= LEVELS.length - 1 ? 0 : Math.max(0, LEVEL_AT[c.level + 1] - c.stars));

// choice: {type:"trait",trait} | {type:"good",value} | {type:"spark",value} | {type:"tough"}
export function levelUp(cat, choice) {
  if (!canLevel(cat)) return false;
  if (choice.type === "trait") {
    if (cat.traits[choice.trait] >= MAX_TRAIT) return false;
    cat.traits[choice.trait] += 1;
  } else if (choice.type === "good") {
    if (cat.good2 || !choice.value) return false;
    cat.good2 = choice.value;
  } else if (choice.type === "spark") {
    if (cat.spark2 || !choice.value) return false;
    cat.spark2 = choice.value;
  } else if (choice.type === "tough") cat.maxOuch += 1;
  else return false;
  cat.level += 1;
  return true;
}

// Backup codes: whole adventure as text. Unknown or broken input returns null.
export const exportGame = (g) => "WW1:" + btoa(unescape(encodeURIComponent(JSON.stringify(g))));
export function importGame(code) {
  try {
    const t = String(code).replace(/\s+/g, "");
    if (!t.startsWith("WW1:")) return null;
    const g = JSON.parse(decodeURIComponent(escape(atob(t.slice(4)))));
    if (!g || g.v !== 1 || !Array.isArray(g.cats) || !Array.isArray(g.log)) return null;
    const out = newGame(g);
    out.cats = g.cats.map((c) => newCat({ ...c, traits: { paws: +c.traits.paws || 1, whiskers: +c.traits.whiskers || 1, heart: +c.traits.heart || 1 } }));
    return out;
  } catch { return null; }
}
