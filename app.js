import * as R from "./rules.js";
import * as C from "./content.js";

// ---------- saving ----------
const KEY = "whisker.save.v1", UNDO = "whisker.undo.v1";
let store = load();
let undo = readJSON(UNDO) || [];
let tab = "story", anim = false, confirmDel = null, ownWords = false, reviveIx = 0, toastTimer;

function readJSON(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
function load() {
  const raw = localStorage.getItem(KEY);
  const s = readJSON(KEY);
  if (s && s.games && s.games[s.cur]) {
    for (const id in s.games) s.games[id] = R.newGame(s.games[id]);
    return s;
  }
  if (raw) localStorage.setItem(KEY + ".broken", raw); // never throw a save away
  const g = R.newGame();
  return { cur: g.id, games: { [g.id]: g } };
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(store)); }
  catch { toast("Couldn't save! Copy a backup code from Settings."); }
}
const G = () => store.games[store.cur];

// Change the game: remember the old version for Undo, save, redraw.
function change(fn, { track = true } = {}) {
  if (track) {
    undo.push(JSON.stringify(G()));
    undo = undo.slice(-15);
    try { localStorage.setItem(UNDO, JSON.stringify(undo)); } catch { /* undo is a nice-to-have */ }
  }
  fn(G()); save(); render();
}

// ---------- helpers ----------
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
const story = (g) => C.STORIES[g.story] || C.STORIES.free;
const catBy = (id) => G().cats.find((c) => c.id === id);
const sparkInfo = (id) => C.SPARKS.find((s) => s.id === id);
const fill = (t, name) => t.replaceAll("{c}", name);
const log = (g, t) => { g.log.push({ t, at: Date.now() }); };
const btn = (act, html, cls = "btn", extra = "") => `<button class="${cls}" data-do="${act}" ${extra}>${html}</button>`;
const chip = (act, on, html, cls = "", extra = "") => btn(act, html, "chip " + cls, `aria-pressed="${!!on}" ${extra}`);
const paras = (a) => `<div class="read">${a.map((p) => `<p>${esc(p)}</p>`).join("")}</div>`;
function toast(t) {
  const el = document.getElementById("toast");
  el.textContent = t; el.classList.add("on");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("on"), 3200);
}
function go(t) { tab = t; ownWords = false; render(); scrollTo(0, 0); }

// ---------- drawing ----------
const COAT = { tabby: ["#a9774a", "#5d3b20"], bw: ["#2a2d30", "#fff"], ginger: ["#ec8a35", "#b4551a"], grey: ["#8b979c", "#5b676c"],
  black: ["#2f3136", "#2f3136"], white: ["#fbfaf5", "#ded9cc"], calico: ["#fbfaf5", "#e58a3a"], siamese: ["#f0e2c8", "#5b4335"],
  cream: ["#f6e7c6", "#d9b77e"], silver: ["#c3ccd2", "#77858e"],
  blue: ["#6bb4e6", "#2f73ad"], pink: ["#f4a3c0", "#c95f8a"] };
function catSVG(coat, { star, oneEye, hush, sleepy, fluffy } = {}) {
  if (hush) return `<svg class="cat" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="54" r="38" fill="#a9b8cc"/><circle cx="24" cy="40" r="15" fill="#a9b8cc"/><circle cx="75" cy="38" r="17" fill="#a9b8cc"/><circle cx="37" cy="52" r="7" fill="#22304d"/><circle cx="63" cy="52" r="7" fill="#22304d"/><circle cx="39" cy="50" r="2" fill="#fff"/><circle cx="65" cy="50" r="2" fill="#fff"/><path d="M44 68q6-5 12 0" stroke="#22304d" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  const [a, b] = COAT[coat] || COAT.tabby, dark = coat === "black" || coat === "bw", ln = star ? "#ffe08a" : "#12382f";
  const eye = (x, shut) => shut ? `<path d="M${x - 8} 52q8 7 16 0" stroke="${dark ? "#fff" : "#1b1b1b"}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="${x}" cy="51" rx="7.5" ry="8.5" fill="${star ? "#fff3c4" : "#d8ec7a"}"/><ellipse cx="${x}" cy="51" rx="3" ry="7" fill="#1b1b1b"/>`;
  let m = "";
  if (coat === "bw") m = `<path d="M50 34 34 74q16 18 32 0Z" fill="#fff"/>`;
  else if (coat === "calico") m = `<path d="M20 46q0-22 26-24l2 20-14 10Z" fill="#e58a3a"/><path d="M80 46q0-20-22-23l0 16 12 12Z" fill="#33302e"/>`;
  else if (coat === "siamese") m = `<ellipse cx="50" cy="64" rx="19" ry="17" fill="${b}"/>`;
  else if (a !== b && coat !== "white") m = `<g stroke="${b}" stroke-width="4.5" stroke-linecap="round"><path d="M50 22v13M40 24l2 10M60 24l-2 10M17 56l11 2M18 67l11-2M83 56l-11 2M82 67l-11-2"/></g>`;
  const ear = coat === "siamese" ? b : a;
  return `<svg class="cat" viewBox="0 0 100 100" aria-hidden="true">${fluffy ? `<path d="M50 14 60 21 73 18 79 30 92 36 90 50 98 61 89 71 88 85 74 86 64 97 50 91 36 97 26 86 12 85 11 71 2 61 10 50 8 36 21 30 27 18 40 21Z" fill="${b}" stroke="${ln}" stroke-width="3" stroke-linejoin="round"/>` : ""}<g stroke="${ln}" stroke-width="3.5" stroke-linejoin="round"><path d="M18 42 17 8 43 24ZM82 42 83 8 57 24Z" fill="${ear}"/><path d="M50 21c-23 0-37 14-37 35 0 20 16 33 37 33s37-13 37-33c0-21-14-35-37-35Z" fill="${a}"/></g>${m}${eye(34, oneEye || sleepy)}${eye(66, sleepy)}<path d="M45 63h10l-5 6Z" fill="#e88a8f"/><path d="M50 69q-5 7-11 3M50 69q5 7 11 3" stroke="${dark && coat !== "bw" ? "#fff" : "#1b1b1b"}" stroke-width="2.6" fill="none" stroke-linecap="round"/>${star ? `<path d="m50 1 2 6 6 1-6 2-2 6-2-6-6-2 6-1Z" fill="#ffe08a"/>` : ""}</svg>`;
}
const face = (c) => catSVG(c.coat, { sleepy: R.tuckered(c) });
function portrait(id) {
  const g = C.GUESTS[id];
  return C.PICTURES.includes(id) ? `<img src="img/${id}.webp" alt="${esc(g.name)}">` : catSVG(g.coat, g);
}
const PIPS = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[26, 26], [50, 50], [74, 74]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[27, 27], [73, 27], [50, 50], [27, 73], [73, 73]], 6: [[28, 24], [72, 24], [28, 50], [72, 50], [28, 76], [72, 76]] };
function dieSVG(n, hit) {
  return `<svg class="die ${hit ? "hit" : ""}" viewBox="0 0 100 100" role="img" aria-label="${n}${hit ? ", pawprint" : ""}"><rect x="4" y="4" width="92" height="92" rx="20" fill="${hit ? "#f5a524" : "#fff"}" stroke="#12382f" stroke-width="6"/>${PIPS[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#12382f"/>`).join("")}</svg>`;
}

// ---------- screens ----------
const TABS = [["story", "📖", "Story"], ["roll", "🎲", "Roll"], ["spot", "👀", "Spot it!"], ["cats", "🐱", "Cats"], ["journal", "📝", "Journal"]];
function render() {
  const g = G();
  document.getElementById("top").innerHTML =
    `<div class="t">${esc(g.name)}</div><div class="treats" aria-label="${g.treats} treats">🐟 ${g.treats}</div>` +
    btn("undo", "↩︎", "", `aria-label="Undo" ${undo.length ? "" : "disabled"}`) + btn("tab", "⚙️", "", `data-v="settings" aria-label="Settings"`);
  document.getElementById("tabs").innerHTML = TABS.map(([id, ic, n]) => btn("tab", `<span aria-hidden="true">${ic}</span>${n}`, "", `data-v="${id}" ${tab === id ? 'aria-current="page"' : ""}`)).join("");
  let html;
  if (g.draft && (tab === "cats" || (!g.cats.length && tab !== "settings"))) html = editor(g);
  else if (!g.cats.length && tab !== "settings") html = welcome();
  else html = tuckeredBanner(g) + ({ story: storyTab, roll: rollTab, spot: spotTab, cats: catsTab, journal: journalTab, settings: settingsTab }[tab])(g);
  document.getElementById("main").innerHTML = html;
}

function welcome() {
  return `${C.PICTURES.includes("cover") ? `<img class="pic" src="img/cover.webp" alt="Three cats walking down a winter valley">` : `<div class="row" style="justify-content:center">${["ginger", "bw", "tabby"].map((c) => catSVG(c).replace('class="cat"', 'class="cat" style="width:96px;height:96px"')).join("")}</div>`}
  <h1>Whisker Walk</h1><p>You are cats with a secret bit of magic. Your walk is the map. Everything you meet is part of the story.</p>
  ${btn("newcat", "Make the first cat", "btn go")}${btn("tab", "I have a backup code", "btn plain", 'data-v="settings"')}`;
}

function tuckeredBanner(g) {
  return g.cats.filter(R.tuckered).map((c) => `<section class="card oops"><div class="row">${face(c)}<h2 class="grow">${esc(c.name)} is tuckered out!</h2></div>
    <p>They can't roll until their friends help. Really do it:</p><p class="read"><b>${esc(C.REVIVES[reviveIx % C.REVIVES.length])}</b></p>
    ${btn("revive", "We did it!", "btn go", `data-v="${c.id}"`)}
    ${g.starCats && !g.hootCame ? btn("hoot", "✨ A star cat appears...", "btn dark", `data-v="${c.id}"`) : ""}
    ${btn("revivenext", "A different one", "btn plain")}</section>`).join("");
}

const DIFFN = { easy: "Easy", normal: "Medium", hard: "Tricky" };
const actBtn = (a, i) => btn("act", `<span class="ic" aria-hidden="true">${C.TRAIT_INFO[a.trait].icon}</span><span class="grow">${esc(a.label)}<small>${C.TRAIT_INFO[a.trait].name} · ${DIFFN[a.diff]}</small></span>`, "btn", `data-v="${i}"`);

function starCard(g, ch) {
  if (!ch.star || !g.starCats) return "";
  const s = ch.star, key = "star" + g.ch;
  return `<section class="card night"><div class="guest">${portrait(s.who)}<h2>${esc(C.GUESTS[s.who].name)}, a star cat</h2></div>${paras(s.read)}<p><b>${esc(s.ask)}</b></p>
  ${g.claimed?.[key] ? `<p class="muted">Done ✓</p>` : btn("claim", s.heal ? "We did it: heal everyone" : "We found it: +1 🐟", "btn go", `data-v="${key}" data-heal="${s.heal ? 1 : ""}"`)}</section>`;
}

function storyTab(g) {
  const s = story(g), ch = s.chapters[g.ch] || s.chapters[0], last = g.ch >= s.chapters.length - 1;
  if (g.done) return `<section class="card"><h1>The end... for today</h1><p class="read">${g.cats.map((c) => esc(c.name)).join(", ")} curled up together and told the story again from the start.</p>
    ${g.cats.some(R.canLevel) ? btn("tab", "Someone can level up!", "btn go", 'data-v="cats"') : ""}${btn("newwalk", "New adventure with these cats", "btn dark")}${btn("tab", "Read today's journal", "btn plain", 'data-v="journal"')}</section>`;
  const gst = ch.guest && C.GUESTS[ch.guest];
  const claim = ch.challenge ? (g.claimed?.["ask" + g.ch] ? `<p class="muted">Done ✓</p>` : btn("claim", "We did it: +1 🐟", "btn go", `data-v="ask${g.ch}"`)) : "";
  return `${s.chapters.length > 1 ? `<div class="dots">${s.chapters.map((c, i) => btn("chapter", "<i></i>", i === g.ch ? "on" : i < g.ch ? "past" : "", `data-v="${i}" aria-label="Go to chapter ${i + 1}: ${esc(c.title)}"`)).join("")}</div>` : ""}
  <div><p class="muted">${esc(s.title)}${s.chapters.length > 1 ? ` · chapter ${g.ch + 1} of ${s.chapters.length}` : ""}</p><h1>${esc(ch.title)}</h1></div>
  <section class="card find"><h3>👀 Find it for real</h3><p>${esc(ch.find)}</p></section>
  ${ch.star?.first ? starCard(g, ch) : ""}
  <section class="card"><h3 class="muted">Read aloud</h3>${gst ? `<div class="guest">${portrait(ch.guest)}<div><h2>${esc(gst.name)}</h2><p class="muted">${esc(gst.line)}</p></div></div>` : ""}${paras(ch.read)}</section>
  <section class="card"><h3>💬 Ask everyone</h3><p>${esc(ch.ask)}</p>${claim}</section>
  <section class="card"><h2>What do you do?</h2>${ch.acts.map(actBtn).join("")}${btn("ownidea", `<span class="ic" aria-hidden="true">💡</span><span class="grow">Our own idea<small>Their ideas are usually better</small></span>`)}</section>
  ${ch.star && !ch.star.first ? starCard(g, ch) : ""}
  ${g.showEnd ? `<section class="card"><h3 class="muted">Read aloud</h3>${paras(ch.end)}</section>${last ? finish(g) : btn("chapter", "Next chapter", "btn go", `data-v="${g.ch + 1}"`)}`
    : btn("showend", last ? "How it ends" : "Finish this chapter", "btn dark")}
  ${!last ? btn("chapter", "Tired legs? Jump to the ending", "btn plain", `data-v="${s.chapters.length - 1}"`) : ""}`;
}
function finish(g) {
  const q = g.answers || [];
  return `<section class="card find"><h2>Before you go home</h2><p>Each yes gives every cat a star.</p>${C.QUESTIONS.map((t, i) => chip("answer", q[i], `<span aria-hidden="true">${q[i] ? "⭐" : "☆"}</span>${esc(t)}`, "", `data-v="${i}"`)).join("")}${btn("finish", "Give out the stars", "btn go")}</section>`;
}

function rollTab(g) {
  const r = g.roll || defaultRoll(g);
  if (r.dice) return resultView(g, r);
  const c = catBy(r.cat) || g.cats[0], others = g.cats.filter((x) => x.id !== c.id && !R.tuckered(x));
  const n = R.pool(c, poolOpts(g, r)), out = R.tuckered(c);
  return `${r.act ? `<section class="card find"><h2>${esc(r.act.label)}</h2></section>` : "<h1>Roll the dice</h1>"}
  <section class="card"><h3>Who's trying?</h3><div class="chips">${g.cats.map((x) => chip("rset", x.id === c.id, face(x) + esc(x.name), "sq", `data-k="cat" data-v="${x.id}" ${R.tuckered(x) ? "disabled" : ""}`)).join("")}</div></section>
  <section class="card"><h3>How?</h3><div class="chips">${R.TRAITS.map((t) => chip("rset", r.trait === t, `<span class="ic">${C.TRAIT_INFO[t].icon}</span>${C.TRAIT_INFO[t].name}<small>${c.traits[t]} ${c.traits[t] === 1 ? "die" : "dice"}</small>`, "sq", `data-k="trait" data-v="${t}"`)).join("")}</div>
  <div class="chips">${Object.keys(R.DIFF).map((d) => chip("rset", r.diff === d, `${DIFFN[d]}<small>${R.DIFF[d]}+</small>`, "sq", `data-k="diff" data-v="${d}"`)).join("")}</div></section>
  <section class="card"><h3>Extra dice</h3><div class="chips">
    ${c.good || c.good2 ? chip("rtog", r.good, `Good at ${esc([c.good, c.good2].filter(Boolean).join(" or "))}<small>+1</small>`, "", 'data-k="good"') : ""}
    ${R.sparkCount(c) ? chip("rtog", r.spark && R.sparksLeft(c), `${[c.spark, c.spark2].filter(Boolean).map((s) => sparkInfo(s)?.icon + " " + sparkInfo(s)?.name).join(" / ")}<small>${R.sparksLeft(c) ? "+2" : "used"}</small>`, "", `data-k="spark" ${R.sparksLeft(c) ? "" : "disabled"}`) : ""}
    ${others.map((x) => chip("rset", r.helper === x.id, `${esc(x.name)} helps<small>+${R.helpDice(x)}</small>`, "", `data-k="helper" data-v="${r.helper === x.id ? "" : x.id}"`)).join("")}
    ${g.spot ? chip("rtog", r.spot, `👀 ${esc(g.spot)}<small>+1</small>`, "", 'data-k="spot"') : ""}
    ${c.next ? `<span class="chip" style="background:var(--gold2)">Feeling lucky <small>+${c.next}</small></span>` : ""}</div>
    ${R.sparkCount(c) && !R.sparksLeft(c) ? btn("newscene", "New scene: recharge everyone's magic", "btn plain") : ""}</section>
  ${btn("roll", `Roll ${n} ${n === 1 ? "die" : "dice"}`, "btn go stick", out ? "disabled" : "")}
  ${r.act ? btn("cancelroll", "Never mind", "btn plain") : ""}`;
}
function defaultRoll(g, act = null, from = "roll") {
  const c = g.cats.find((x) => x.id === g.lastCat && !R.tuckered(x)) || g.cats.find((x) => !R.tuckered(x)) || g.cats[0];
  return { cat: c.id, trait: act?.trait || c.best || "paws", diff: act?.diff || "normal", good: false, spark: false, helper: "", spot: !!g.spot, act, from };
}
const poolOpts = (g, r) => ({ trait: r.trait, good: r.good, spark: r.spark, spot: r.spot && g.spot, helper: r.helper && r.helper !== r.cat ? catBy(r.helper) : null });

const FX = { ouch: "🤕 ouchie", treat: "🐟 +1 treat", next: "🎲 +1 die next", heal: "💚 heal one", star: "⭐ +1 star" };
function resultView(g, r) {
  const c = catBy(r.cat), hits = R.prints(r.dice, r.diff), b = R.band(hits), B = C.BANDS[b];
  if (anim) return `<section class="card rolling"><h2 style="text-align:center">${esc(c.name)} rolls...</h2><div class="dice">${r.dice.map(() => dieSVG(R.d6(), false)).join("")}</div></section>`;
  const free = c.mode === "little" && !c.freeUsed;
  return `<section class="card ${b}"><div class="dice">${r.dice.map((d) => dieSVG(d, d >= R.DIFF[r.diff])).join("")}</div>
    <div class="band"><span>${hits ? "🐾".repeat(hits) : "No pawprints"}</span><b>${B.title}</b><p>${esc(fill(B.sub, c.name))}</p></div></section>
  <div class="row">${free ? btn("reroll", "🍀 Free reroll", "btn", 'style="flex:1" data-v="free"') : ""}${btn("reroll", "🐟 Reroll for a treat", "btn", `style="flex:1" data-v="treat" ${g.treats ? "" : "disabled"}`)}</div>
  <section class="card"><h2>So what happens?</h2>${r.options.map((o, i) => `<div class="opt">${btn("choose", `<span class="grow">${esc(o.t)}</span>${o.fx ? `<span class="fx">${FX[o.fx]}</span>` : ""}`, "btn", `data-v="${i}"`)}${o.fx === "ouch" ? btn("choose", "🐟 Spend a treat to dodge the ouchie", "btn plain", `data-v="${i}" data-dodge="1" ${g.treats ? "" : "disabled"}`) : ""}</div>`).join("")}
  ${ownWords ? `<label>What happened?<input type="text" id="own" maxlength="200" autocomplete="off"></label><div class="chips">${[["", "Save it"], ["ouch", FX.ouch], ["treat", FX.treat], ["star", FX.star]].map(([f, n]) => btn("own", n, "chip", `data-v="${f}"`)).join("")}</div>`
    : `<div class="row">${btn("shuffle", "Other ideas", "btn plain", 'style="flex:1"')}${btn("ownwords", "Our own idea", "btn plain", 'style="flex:1"')}</div>`}</section>`;
}
function makeOptions(r) {
  const b = R.band(R.prints(r.dice, r.diff)), name = catBy(r.cat).name;
  const list = shuffle(C.OUTCOMES[b][r.trait]).slice(0, 2).map((o) => ({ t: fill(o.t, name), fx: o.fx || "" }));
  if (r.act?.[b]) list.unshift({ t: fill(r.act[b], name), fx: b === "wow" ? "treat" : "" });
  return list;
}

function spotTab(g) {
  const e = g.enc;
  if (e) return `<div class="${e.guest ? "guest" : "row"}">${e.guest ? portrait(e.guest) : `<span style="font-size:52px;line-height:1" aria-hidden="true">${e.icon}</span>`}<div class="grow"><p class="muted">You found...</p><h1>${esc(e.who)}</h1></div></div>
    ${e.safe ? `<p class="small"><b>For real:</b> ${esc(e.safe)}</p>` : ""}
    <section class="card"><h3 class="muted">Read aloud</h3>${paras([e.say])}</section>
    <section class="card"><h2>What do you do?</h2>${e.acts.map(actBtn).join("")}${btn("ownidea", `<span class="ic" aria-hidden="true">💡</span><span class="grow">Our own idea<small>Anything goes</small></span>`)}</section>
    <div class="row">${btn("redraw", "Someone else", "btn plain", 'style="flex:1"')}${btn("endenc", "Walk on", "btn dark", 'style="flex:1"')}</div>`;
  return `<div><h1>What did you spot?</h1><p>Each new kind of thing earns a treat. Anything you spot gives +1 die on a roll.</p></div>
  <div class="kinds">${C.KINDS.map((k) => btn("spot", `<span aria-hidden="true">${k.icon}</span>${esc(k.name)}`, g.kinds.includes(k.id) ? "seen" : "", `data-v="${k.id}"`)).join("")}</div>
  <section class="card"><label>Something else?<input type="text" id="thing" maxlength="60" placeholder="a tiny angry dog" autocomplete="off" enterkeyhint="go"></label>${btn("spottext", "Bring it to life", "btn")}</section>
  ${btn("surprise", "🎁 Surprise us", "btn go")}`;
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function encounter(kind, thing) {
  const k = C.KINDS.find((x) => x.id === kind);
  const list = kind === "surprise" ? C.SURPRISES : kind === "any" ? C.ANYTHING : C.ENCOUNTERS[kind];
  const seen = G().met || [];
  const fresh = list.filter((x) => !seen.includes(x.who));
  const e = pick(fresh.length ? fresh : list);
  return { kind, thing, key: e.who, guest: e.guest || "", icon: k?.icon || (kind === "any" ? "🔎" : "🎁"), safe: k?.safe || "", who: cap(e.who.replace("{x}", thing || "")), say: e.say, acts: e.acts };
}

function catsTab(g) {
  return `<h1>The cats</h1>${g.cats.map((c) => {
    const lv = R.canLevel(c);
    return `<section class="card"><div class="row">${face(c)}<div class="grow"><h2>${esc(c.name)}</h2><p class="muted">${R.LEVELS[c.level]}${c.player ? " · " + esc(c.player) : ""}</p></div></div>
    <div class="stats">${R.TRAITS.map((t) => `<div><b>${c.traits[t]} ${C.TRAIT_INFO[t].icon}</b>${C.TRAIT_INFO[t].name}</div>`).join("")}</div>
    <p>${[c.good, c.good2].some(Boolean) ? `Good at <b>${esc([c.good, c.good2].filter(Boolean).join(" and "))}</b>. ` : ""}${c.quirk ? `Quirk: <b>${esc(c.quirk)}</b>.` : ""}</p>
    ${[c.spark, c.spark2].filter(Boolean).map((s) => `<p>${sparkInfo(s)?.icon} <b>${sparkInfo(s)?.name}</b>: ${sparkInfo(s)?.hint}</p>`).join("")}
    <p>Ouchies: ${"🤕".repeat(c.ouch)}${"⚪️".repeat(c.maxOuch - c.ouch)}<br>Stars: ⭐ ${c.stars}${c.level < 4 ? (lv ? "" : ` (${R.toNext(c)} more for ${R.LEVELS[c.level + 1]})`) : " (top level!)"}</p>
    ${lv ? levelPanel(g, c) : ""}
    <div class="chips">${btn("quirk", "Quirk caused trouble: +1 🐟", "chip", `data-v="${c.id}"`)}${btn("ouch", "+ ouchie", "chip", `data-v="${c.id}"`)}${btn("heal", "Heal one", "chip", `data-v="${c.id}" ${c.ouch ? "" : "disabled"}`)}${btn("star", "+ star", "chip", `data-v="${c.id}"`)}${btn("editcat", "Edit", "chip", `data-v="${c.id}"`)}</div></section>`;
  }).join("")}${btn("newcat", "Add another cat", "btn plain")}`;
}
function levelPanel(g, c) {
  const L = (type, v, html, dis) => btn("level", html, "chip", `data-c="${c.id}" data-t="${type}" data-v="${esc(v)}" ${dis ? "disabled" : ""}`);
  return `<div class="card find"><h2>Level up! ${esc(c.name)} becomes a ${R.LEVELS[c.level + 1]}</h2><p>Choose one:</p><div class="chips">
  ${R.TRAITS.map((t) => L("trait", t, `+1 ${C.TRAIT_INFO[t].icon} ${C.TRAIT_INFO[t].name}`, c.traits[t] >= R.MAX_TRAIT)).join("")}${L("tough", "", "Tougher: one more ouchie")}</div>
  ${c.good2 ? "" : `<p>Or get good at something new:</p><div class="chips">${C.GOODS.filter((x) => x !== c.good).slice(0, 8).map((x) => L("good", x, esc(x))).join("")}</div>`}
  ${c.spark2 ? "" : `<p>Or learn more magic:</p><div class="chips">${C.SPARKS.filter((x) => x.id !== c.spark).map((x) => L("spark", x.id, `${x.icon} ${x.name}`)).join("")}</div>`}</div>`;
}

function editor(g) {
  const d = g.draft, isNew = !g.cats.some((c) => c.id === d.id);
  const field = (k, l, ph) => `<label>${l}<input type="text" data-f="${k}" value="${esc(d[k])}" maxlength="40" placeholder="${ph}" autocomplete="off"></label>`;
  const opts = (k, list) => `<div class="chips">${list.map((x) => chip("dset", d[k] === x, esc(x), "", `data-k="${k}" data-v="${esc(x)}"`)).join("")}</div>`;
  return `<div class="row"><div class="grow"><h1>${isNew ? "Make a cat" : "Edit " + esc(d.name || "cat")}</h1></div>${catSVG(d.coat)}</div>
  ${isNew ? btn("random", "🎲 Surprise me: fill it all in", "btn go") : ""}
  <section class="card">${field("player", "Who's playing?", "Name")}<p class="small muted">Names stay on this phone.</p>${field("name", "Cat's name", "Captain Fluff")}</section>
  <section class="card"><h3>Fur</h3><div class="chips">${C.COATS.map(([id, n]) => chip("dset", d.coat === id, catSVG(id) + n, "sq", `data-k="coat" data-v="${id}"`)).join("")}</div></section>
  <section class="card"><h3>Magic</h3><div class="chips">${C.SPARKS.map((s) => chip("dset", d.spark === s.id, `<span class="ic">${s.icon}</span><span>${s.name}<br><small>${s.hint}</small></span>`, "", `data-k="spark" data-v="${s.id}"`)).join("")}</div></section>
  ${isNew ? `<section class="card"><h3>Best at (3 dice)</h3><div class="chips">${R.TRAITS.map((t) => chip("dtrait", d.best === t, `<span class="ic">${C.TRAIT_INFO[t].icon}</span>${C.TRAIT_INFO[t].name}<small>${C.TRAIT_INFO[t].hint}</small>`, "sq", `data-k="best" data-v="${t}"`)).join("")}</div>
  <h3>Not so good at (1 die)</h3><div class="chips">${R.TRAITS.filter((t) => t !== d.best).map((t) => chip("dtrait", d.least === t, `<span class="ic">${C.TRAIT_INFO[t].icon}</span>${C.TRAIT_INFO[t].name}`, "sq", `data-k="least" data-v="${t}"`)).join("")}</div></section>` : ""}
  <section class="card"><h3>Good at</h3>${opts("good", C.GOODS)}${field("good", "Or type your own", "burping")}</section>
  <section class="card"><h3>Funny quirk</h3>${opts("quirk", C.QUIRKS)}${field("quirk", "Or type your own", "scared of Tuesdays")}</section>
  <section class="card"><h3>Player type</h3>${[["normal", "Normal", ""], ["little", "Little paws", "One free reroll every scene, for younger players"], ["helper", "Helper", "Gives friends +2 dice instead of +1, for grown-ups"]].map(([id, n, h]) => chip("dset", d.mode === id, `<span>${n}${h ? `<br><small>${h}</small>` : ""}</span>`, "", `data-k="mode" data-v="${id}"`)).join("")}</section>
  ${btn("savecat", isNew ? "This is my cat!" : "Save", "btn go")}
  ${isNew ? "" : btn("removecat", confirmDel === d.id ? "Tap again to say goodbye to this cat" : "Remove this cat", "btn plain")}
  ${btn("canceledit", "Cancel", "btn plain")}`;
}

function journalTab(g) {
  const time = (t) => new Date(t).toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" });
  return `<h1>Journal</h1><section class="card"><label>Write something down<input type="text" id="note" maxlength="200" autocomplete="off"></label>${btn("note", "Add to the journal", "btn")}</section>
  <section class="card"><label>Name a place on your map<input type="text" id="place" maxlength="60" placeholder="The Bridge of Wobbles" autocomplete="off"></label>${btn("place", "Name this place", "btn")}
  ${g.places.length ? `<p>${g.places.map((p) => "📍 " + esc(p)).join("<br>")}</p>` : ""}</section>
  <section class="card"><h2>What happened</h2>${g.log.length ? `<ul class="log">${g.log.slice().reverse().map((l) => `<li>${esc(l.t)}<br><span class="muted small">${time(l.at)}</span></li>`).join("")}</ul>${btn("copylog", "Copy the story", "btn plain")}` : "<p>Nothing yet. Go and find some trouble.</p>"}</section>`;
}

function settingsTab(g) {
  const games = Object.values(store.games).sort((a, b) => b.created - a.created);
  return `<h1>Settings</h1><section class="card"><label>This adventure is called<input type="text" data-g="name" value="${esc(g.name)}" maxlength="40" autocomplete="off"></label>
  ${chip("starcats", g.starCats, `${g.starCats ? "✨ Star cats visit" : "Star cats stay away"}`)}</section>
  <section class="card"><h2>Start a new adventure</h2>${Object.entries(C.STORIES).map(([id, s]) => btn("newgame", `<span class="grow">${esc(s.title)}<small>${esc(s.blurb)}</small></span>`, "btn", `data-v="${id}"`)).join("")}<p class="small muted">Your cats come too, with their levels. This adventure stays saved below.</p></section>
  <section class="card"><h2>Saved adventures</h2>${games.map((x) => `<div class="row"><div class="grow">${btn("open", `<span class="grow">${esc(x.name)}<small>${esc(story(x).title)} · ${x.cats.length} cats${x.id === g.id ? " · playing now" : ""}</small></span>`, "btn", `data-v="${x.id}"`)}</div>${x.id === g.id ? "" : btn("delgame", confirmDel === x.id ? "Sure?" : "🗑", "chip", `data-v="${x.id}" aria-label="Delete ${esc(x.name)}"`)}</div>`).join("")}</section>
  <section class="card"><h2>Backup</h2><p class="small">Saves live only on this phone, in this app. Copy a code to keep one somewhere safe, or move to another phone.</p>${btn("export", "Copy backup code", "btn")}
  <label>Paste a backup code<textarea id="code"></textarea></label>${btn("import", "Restore as a new adventure", "btn")}</section>
  <section class="card small"><h2>About</h2><p>Made for one family's walks. The dice system is inspired by <i>Magical Kitties Save the Day</i> (Atlas Games; its text is under CC BY-SA 4.0), with ideas from other family role-playing games. All the words, characters and pictures here are our own, and this isn't connected with or endorsed by any of them.</p></section>`;
}

// ---------- actions ----------
const val = (id) => (document.getElementById(id)?.value || "").trim();
function applyFx(g, c, fx) {
  if (fx === "ouch") R.hurt(c);
  if (fx === "treat") R.addTreats(g, 1);
  if (fx === "next") c.next = 1;
  if (fx === "heal") R.heal(c);
  if (fx === "star") c.stars += 1;
}
function settle(text, fx) {
  const from = G().roll.from;
  change((g) => {
    const r = g.roll, c = catBy(r.cat), b = R.band(R.prints(r.dice, r.diff));
    if (b === "uhoh") c.stars += 1;
    applyFx(g, c, fx);
    log(g, `${r.act ? r.act.label + ": " : ""}${text}`);
    g.roll = null;
  });
  if (from !== "roll") go(from); else { ownWords = false; render(); scrollTo(0, 0); }
}
function throwDice(fn) {
  anim = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  ownWords = false;
  change(fn); scrollTo(0, 0); navigator.vibrate?.(40);
  if (anim) setTimeout(() => { anim = false; render(); }, 850);
}
function startRoll(act) { const from = tab; change((g) => { g.roll = defaultRoll(g, act, from); }, { track: false }); go("roll"); }
function meet(kind, thing) {
  change((g) => {
    g.enc = encounter(kind, thing); g.met = [...(g.met || []), g.enc.key];
    R.newScene(g);
    if (kind !== "surprise") {
      g.spot = thing || C.KINDS.find((k) => k.id === kind).name;
      if (kind !== "any" && !g.kinds.includes(kind)) { g.kinds.push(kind); R.addTreats(g, 1); toast("New spot! +1 treat"); }
    }
    log(g, `Met ${g.enc.who}.`);
  });
  scrollTo(0, 0);
}
function newGameFrom(storyId) {
  const old = G();
  const cats = old.cats.map((c) => R.newCat({ ...structuredClone(c), ouch: 0, sparkUsed: 0, freeUsed: false, next: 0 }));
  const n = R.newGame({ story: storyId, name: C.STORIES[storyId].title, cats, starCats: old.starCats });
  store.games[n.id] = n; store.cur = n.id; clearUndo(); save(); go("story");
}
function clearUndo() { undo = []; localStorage.removeItem(UNDO); }
async function copy(text, ok) {
  try { await navigator.clipboard.writeText(text); toast(ok); }
  catch { const t = document.getElementById("code"); if (t) { t.value = text; t.select(); toast("Couldn't copy. The text is in the box: copy it from there."); } else toast("Couldn't copy on this phone."); }
}

const DO = {
  tab: (d) => { confirmDel = null; go(d.v); },
  undo: () => { const s = undo.pop(); if (!s) return; const g = JSON.parse(s); store.games[g.id] = g; store.cur = g.id; localStorage.setItem(UNDO, JSON.stringify(undo)); anim = false; save(); render(); toast("Undone"); },
  // story
  chapter: (d) => { change((g) => { g.ch = +d.v; g.showEnd = false; g.roll = null; g.enc = null; R.newScene(g); log(g, `Chapter ${g.ch + 1}: ${story(g).chapters[g.ch].title}`); }); go("story"); },
  showend: () => change((g) => { g.showEnd = true; }),
  claim: (d) => change((g) => { g.claimed = { ...g.claimed, [d.v]: true }; if (d.heal) { g.cats.forEach((c) => R.heal(c)); log(g, "Hoot the star cat came to cheer everyone on."); } else R.addTreats(g, 1); }),
  answer: (d) => change((g) => { g.answers = [...(g.answers || [])]; g.answers[d.v] = !g.answers[d.v]; }, { track: false }),
  finish: () => { change((g) => { const n = (g.answers || []).filter(Boolean).length; g.cats.forEach((c) => { c.stars += n; c.ouch = 0; }); g.done = true; log(g, `The end! Every cat earned ${n} ${n === 1 ? "star" : "stars"}.`); }); scrollTo(0, 0); },
  newwalk: () => go("settings"),
  act: (d) => { const g = G(); startRoll(tab === "spot" ? g.enc.acts[d.v] : story(g).chapters[g.ch].acts[d.v]); },
  ownidea: () => startRoll(null),
  // rolling
  rset: (d) => change((g) => { g.roll ||= defaultRoll(g); g.roll[d.k] = d.v; if (d.k === "cat") { g.lastCat = d.v; g.roll.good = g.roll.spark = false; if (g.roll.helper === d.v) g.roll.helper = ""; } }, { track: false }),
  rtog: (d) => change((g) => { g.roll ||= defaultRoll(g); g.roll[d.k] = !g.roll[d.k]; }, { track: false }),
  cancelroll: () => { const f = G().roll.from; change((g) => { g.roll = null; }, { track: false }); go(f); },
  newscene: () => { change(R.newScene); toast("New scene: magic recharged"); },
  roll: () => throwDice((g) => {
    const r = (g.roll ||= defaultRoll(g)), c = catBy(r.cat);
    r.dice = R.rollDice(R.pool(c, poolOpts(g, r)));
    if (r.spark && R.sparksLeft(c)) c.sparkUsed += 1;
    if (r.spot) g.spot = null;
    c.next = 0; g.lastCat = c.id; r.options = makeOptions(r);
  }),
  reroll: (d) => throwDice((g) => {
    const r = g.roll;
    if (d.v === "free") catBy(r.cat).freeUsed = true; else R.addTreats(g, -1);
    r.dice = R.rollDice(r.dice.length); r.options = makeOptions(r);
  }),
  shuffle: () => change((g) => { g.roll.options = makeOptions(g.roll); }, { track: false }),
  ownwords: () => { ownWords = true; render(); document.getElementById("own")?.focus(); },
  own: (d) => settle(val("own") || `${catBy(G().roll.cat).name} did something nobody will ever forget.`, d.v),
  choose: (d) => { const o = G().roll.options[d.v]; if (d.dodge) { G().treats -= 1; settle(o.t + " (Dodged the ouchie!)", ""); } else settle(o.t, o.fx); },
  // spotting
  spot: (d) => meet(d.v),
  spottext: () => { const t = val("thing"); if (t) meet("any", t); else toast("Type what you saw first"); },
  surprise: () => meet("surprise"),
  redraw: () => { change((g) => { g.enc = encounter(g.enc.kind, g.enc.thing); g.met.push(g.enc.key); log(g, `Met ${g.enc.who}.`); }); scrollTo(0, 0); },
  endenc: () => { change((g) => { g.enc = null; }); scrollTo(0, 0); },
  // cats
  newcat: () => { tab = "cats"; change((g) => { g.draft = R.setTraits(R.newCat(), "paws", "heart"); }, { track: false }); scrollTo(0, 0); },
  editcat: (d) => { tab = "cats"; change((g) => { g.draft = structuredClone(catBy(d.v)); }, { track: false }); scrollTo(0, 0); },
  dset: (d) => change((g) => { g.draft[d.k] = d.v; }, { track: false }),
  dtrait: (d) => change((g) => { const c = g.draft; const b = d.k === "best" ? d.v : c.best; R.setTraits(c, b, d.k === "least" ? d.v : c.least); }, { track: false }),
  random: () => change((g) => {
    const c = g.draft, [b, l] = shuffle(R.TRAITS), used = g.cats.map((x) => x.name);
    Object.assign(c, { name: pick(C.CAT_NAMES.filter((n) => !used.includes(n))), coat: pick(C.COATS)[0], good: pick(C.GOODS), quirk: pick(C.QUIRKS), spark: pick(C.SPARKS).id });
    R.setTraits(c, b, l);
  }, { track: false }),
  savecat: () => {
    if (!G().draft.name.trim()) return toast("Your cat needs a name");
    if (!G().draft.spark) return toast("Choose some magic");
    change((g) => { const d = g.draft, i = g.cats.findIndex((c) => c.id === d.id); if (i < 0) { g.cats.push(d); log(g, `${d.name} joined the adventure.`); } else g.cats[i] = d; delete g.draft; }, { track: false });
    go("cats");
  },
  removecat: () => { const id = G().draft.id; if (confirmDel !== id) { confirmDel = id; return render(); } confirmDel = null; change((g) => { delete g.draft; }, { track: false }); change((g) => { g.cats = g.cats.filter((c) => c.id !== id); g.roll = null; }); go("cats"); },
  canceledit: () => { confirmDel = null; change((g) => { delete g.draft; }, { track: false }); go(G().cats.length ? "cats" : "story"); },
  quirk: (d) => { change((g) => { R.addTreats(g, 1); log(g, `${catBy(d.v).name}'s quirk (${catBy(d.v).quirk || "secret"}) caused trouble.`); }); toast("+1 treat"); },
  ouch: (d) => change(() => R.hurt(catBy(d.v))),
  heal: (d) => change(() => R.heal(catBy(d.v))),
  star: (d) => change(() => { catBy(d.v).stars += 1; }),
  level: (d) => { change((g) => { const c = catBy(d.c); if (R.levelUp(c, { type: d.t, trait: d.v, value: d.v })) log(g, `${c.name} became a ${R.LEVELS[c.level]}!`); }); toast("Level up!"); },
  revive: (d) => { reviveIx++; change((g) => { R.revive(catBy(d.v)); log(g, `Friends helped ${catBy(d.v).name} back up.`); }); },
  revivenext: () => { reviveIx++; render(); },
  hoot: (d) => { const n = catBy(d.v).name; change((g) => { R.revive(catBy(d.v), true); g.hootCame = true; log(g, fill(C.HOOT_RESCUE, n)); }); toast(fill(C.HOOT_RESCUE, n)); clearTimeout(toastTimer); toastTimer = setTimeout(() => document.getElementById("toast").classList.remove("on"), 12000); },
  // journal and settings
  note: () => { const t = val("note"); if (t) change((g) => log(g, t)); },
  place: () => { const t = val("place"); if (t) change((g) => { g.places.push(t); log(g, `Named a place: ${t}.`); }); },
  copylog: () => copy(G().name + "\n\n" + G().log.map((l) => l.t).join("\n"), "Story copied"),
  starcats: () => change((g) => { g.starCats = !g.starCats; }),
  newgame: (d) => newGameFrom(d.v),
  open: (d) => { store.cur = d.v; clearUndo(); save(); go("story"); },
  delgame: (d) => { if (confirmDel !== d.v) { confirmDel = d.v; return render(); } confirmDel = null; delete store.games[d.v]; save(); render(); },
  export: () => copy(R.exportGame(G()), "Backup code copied"),
  import: () => { const g = R.importGame(document.getElementById("code").value); if (!g) return toast("That code doesn't look right"); g.id = R.newGame().id; store.games[g.id] = g; store.cur = g.id; clearUndo(); save(); go("story"); toast("Adventure restored"); },
};

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-do]");
  if (b && !b.disabled && !anim) { DO[b.dataset.do]?.(b.dataset); keepAwake(); }
});
// Typing saves straight away without redrawing, so the keyboard stays up.
document.addEventListener("input", (e) => {
  const { f, g: k } = e.target.dataset;
  if (f && G().draft) { G().draft[f] = e.target.value; save(); }
  if (k) { G()[k] = e.target.value; save(); document.querySelector("header .t").textContent = e.target.value; }
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const d = { thing: "spottext", note: "note", place: "place" }[e.target.id];
  if (d) { e.preventDefault(); DO[d]({}); }
});

let lock = null;
async function keepAwake() {
  if (lock || !navigator.wakeLock) return;
  try { lock = await navigator.wakeLock.request("screen"); lock.addEventListener("release", () => { lock = null; }); } catch { lock = null; }
}

render();
navigator.storage?.persist?.().catch(() => {});
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
