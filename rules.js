// Whisker Walk rules. No browser code in here, so it can be tested with node.
export const TRAITS = ["paws", "whiskers", "heart"];
export const LEVELS = ["Kit", "Rover", "Ranger", "Guardian", "Legend"];
export const LEVEL_AT = [0, 3, 8, 14, 21];
export const MAX_POOL = 6;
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
    hootCame: false, hairballs: true, prog: 0, turns: {}, dare: 0, dared: false,
    side: null, sideBack: null, sidesDone: [], custom: null, memory: "", past: [],
    created: Date.now(), ...o,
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
// Hairballs: a 1 cancels a pawprint. Never for little paws, one at most for normal cats, every one for grown-ups.
export function score(dice, diff, mode = "normal", on = true) {
  const hits = prints(dice, diff), ones = dice.filter((d) => d === 1).length;
  const balls = !on || mode === "little" ? 0 : mode === "helper" ? ones : Math.min(1, ones);
  return { hits, balls, net: Math.max(0, hits - balls) };
}
export const prints = (dice, diff) => dice.filter((d) => d >= DIFF[diff]).length;
export const band = (n) => (n <= 0 ? "uhoh" : n === 1 ? "but" : n === 2 ? "yes" : "wow");

export function hurt(cat) { cat.ouch = Math.min(cat.maxOuch, cat.ouch + 1); return tuckered(cat); }
export function heal(cat, n = 1) { cat.ouch = Math.max(0, cat.ouch - n); }
export function revive(cat, full) { cat.ouch = full ? 0 : Math.max(0, cat.maxOuch - 2); }
export function addTreats(g, n) { g.treats = Math.max(0, Math.min(MAX_TREATS, g.treats + n)); }

export function newScene(g) {
  for (const c of g.cats) { c.sparkUsed = 0; c.freeUsed = false; }
}

// A chapter is a team job: everyone's pawprints add up to a goal.
export function startScene(g, dares = 1) {
  newScene(g);
  g.prog = 0; g.turns = {}; g.dared = false; g.dare = Math.floor(Math.random() * dares);
}
export const goal = (g) => Math.max(2, g.cats.length * 2);
export function countTurn(g, cat, net) {
  g.prog += Math.min(3, net);
  g.turns = { ...g.turns, [cat.id]: (g.turns[cat.id] || 0) + 1 };
}
export function nextCat(g) {
  const up = g.cats.filter((c) => !tuckered(c));
  const few = Math.min(...up.map((c) => g.turns[c.id] || 0));
  const list = up.filter((c) => (g.turns[c.id] || 0) === few);
  return list.find((c) => c.id !== g.lastCat) || list[0] || g.cats[0];
}

// Stories pasted in from an AI chat. Returns {story} or {error}; keeps only the fields the game knows.
export function cleanStory(input) {
  let s = input;
  if (typeof s === "string") {
    const t = s.slice(s.indexOf("{"), s.lastIndexOf("}") + 1);
    try { s = JSON.parse(t); } catch { return { error: "That isn't a complete story. Copy the whole code block and try again." }; }
  }
  const str = (x, n = 700) => (typeof x === "string" ? x.trim().slice(0, n) : "");
  const list = (x) => (Array.isArray(x) ? x : [x]).map((p) => str(p)).filter(Boolean).slice(0, 8);
  const act = (x) => {
    const trait = str(x?.trait).toLowerCase(), d = str(x?.diff).toLowerCase();
    if (!str(x?.label) || !TRAITS.includes(trait)) return null;
    return { label: str(x.label, 120), trait, diff: { easy: "easy", hard: "hard", tricky: "hard" }[d] || "normal",
      uhoh: str(x.uhoh), but: str(x.but), yes: str(x.yes), wow: str(x.wow) };
  };
  const acts = (x) => (Array.isArray(x) ? x : []).map(act).filter(Boolean).slice(0, 5);
  if (!s || typeof s !== "object" || !str(s.title) || !Array.isArray(s.chapters) || !s.chapters.length) return { error: "That story has no title or no chapters." };
  const chapters = [];
  for (const [i, c] of s.chapters.slice(0, 12).entries()) {
    const ch = { title: str(c?.title, 80), find: str(c?.find), guest: str(c?.guest, 20), read: list(c?.read), ask: str(c?.ask), dare: str(c?.dare), acts: acts(c?.acts), end: list(c?.end) };
    const miss = !ch.title ? "a title" : !ch.read.length ? "something to read aloud" : !ch.acts.length ? "anything to do" : !ch.end.length ? "an ending" : "";
    if (miss) return { error: `Chapter ${i + 1} is missing ${miss}. Ask for the story again.` };
    const tw = { read: list(c?.twist?.read), acts: acts(c?.twist?.acts) };
    if (tw.read.length && tw.acts.length) ch.twist = tw;
    chapters.push(ch);
  }
  return { story: { title: str(s.title, 60), blurb: str(s.blurb, 200), chapters } };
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
    if (g.custom) out.custom = cleanStory(g.custom).story || null;
    return out;
  } catch { return null; }
}
