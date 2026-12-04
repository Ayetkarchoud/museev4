// =====================================================================
//  « Casser le site » : la souris (ou le doigt) est une grue, sa boule de
//  démolition casse les VRAIS éléments de la page. Ils se fissurent,
//  tombent, soulèvent de la poussière et s'entassent en bas de l'écran.
//
//  Clic / bouton = onde de choc · « Reconstruire » = voyage dans le temps
//  Défi 60 s, boules à débloquer, badges, secousses, œufs de Pâques.
// =====================================================================
(() => {
  "use strict";
  const CIBLES = ".brand,.nav-links>:not(.cb-open),.hero small,.hero h1 span,.hero p,.cta .btn:not(.cb-open),.manifest p,.stats>div,.frise-head h2,.frise-head p,.time-panel>*,.ruler-wrap,.salles-head h2,.chip,.salle-info h2,.salle-info p,.piece,footer p";
  const L = 130, H = 1 / 120, DEFI_SEC = 60, GEANT_SEC = 15;
  // Les débris au sol se dissolvent en étincelles : après REPOS_SEC secondes, ou REPOS_VITE si la pile dépasse PILE_MAX
  const REPOS_SEC = 1.1, REPOS_VITE = .4, PILE_MAX = 8;
  const $ = id => document.getElementById(id);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const root = document.documentElement;
  const reduit = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tactile = window.matchMedia("(any-pointer: coarse)").matches;

  // ---------- Progression sauvegardée (record, badges, boules) ----------
  const MODES = ["Normale", "Trou noir"];
  const BADGES = {
    demo: "Démolisseur : site détruit à 100 %",
    combo: "Combo ×8",
    salle: "Chronoclaste : une salle entière détruite",
    eclair: "Éclair : site rasé pendant le défi",
    paradoxe: "Paradoxe temporel",
    konami: "Code secret",
    horizon: "Horizon des événements : 15 éléments avalés par le trou noir"
  };
  const NB_BADGES = Object.keys(BADGES).length;
  let save = { best: 0, badges: [], mode: 0, mute: false };
  try { Object.assign(save, JSON.parse(localStorage.getItem("musee-cb")) || {}); } catch (e) {}
  if (!Array.isArray(save.badges)) save.badges = [];
  const persist = () => { try { localStorage.setItem("musee-cb", JSON.stringify(save)); } catch (e) {} };
  if (save.mode !== 0 && save.mode !== 1) save.mode = 0;
  const trou = () => save.mode === 1;

  // ---------- Interface (aucune fenêtre : un canvas transparent + une pastille) ----------
  const cv = document.createElement("canvas");
  cv.id = "cbCv"; cv.hidden = true; cv.setAttribute("aria-hidden", "true");
  const hud = document.createElement("div");
  hud.className = "cb-hud"; hud.hidden = true; hud.setAttribute("role", "region"); hud.setAttribute("aria-label", "Démolition du site");
  hud.innerHTML = `<div class="cb-meter"><i id="cbBar"></i></div>
    <p class="cb-line"><b id="cbPct">0 %</b> démoli · <span id="cbScore">0</span> pts<span id="cbCombo"></span><span id="cbTimer"></span></p>
    <p class="cb-hint" id="cbHint"></p>
    <p class="sr" id="cbLive" aria-live="polite"></p>
    <div class="cb-row">
      <button class="btn btn-sm" id="cbWave" type="button" hidden>Onde de choc</button>
      <button class="btn btn-sm" id="cbScroll" type="button" aria-pressed="false" hidden>Défiler la page</button>
      <button class="btn btn-sm" id="cbDefi" type="button">Défi 60 s</button>
      <button class="btn btn-sm" id="cbSkin" type="button">Boule : Acier</button>
      <button class="btn btn-sm" id="cbSound" type="button" aria-pressed="true">Son : oui</button>
      <button class="btn btn-sm" id="cbRebuild" type="button">Reconstruire</button>
      <button class="btn btn-sm" id="cbQuit" type="button">Quitter</button>
    </div>
    <p class="cb-meta" id="cbMeta"></p>`;
  const toastEl = document.createElement("p");
  toastEl.className = "cb-toast"; toastEl.hidden = true; toastEl.setAttribute("role", "status");
  document.body.append(cv, hud, toastEl);
  const x = cv.getContext("2d");

  // ---------- Points d'entrée (le HTML d'origine n'est pas modifié) ----------
  const nb = document.createElement("button");
  nb.className = "tool cb-open"; nb.type = "button"; nb.title = "Casser le site";
  nb.setAttribute("aria-label", "Casser le site : lancer la démolition");
  nb.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="3" y="3" width="8" height="4" rx="1"/><rect x="13" y="3" width="8" height="4" rx="1"/><rect x="3" y="9" width="5" height="4" rx="1" opacity=".45"/><circle cx="14" cy="18" r="3.4"/></g></svg>';
  const tb = $("themeBtn"); if (tb && tb.parentNode) tb.parentNode.insertBefore(nb, tb);
  const hb = document.createElement("button");
  hb.className = "btn cb-open"; hb.type = "button"; hb.textContent = "Casser le site";
  const cta = document.querySelector(".cta"); if (cta) cta.append(hb);
  nb.addEventListener("click", demarrer); hb.addEventListener("click", demarrer);
  const parHash = () => { if (location.hash === "#casse-briques") demarrer(); };
  addEventListener("hashchange", parHash); parHash();
  if (tactile) { $("cbWave").hidden = false; $("cbScroll").hidden = false; }

  // ---------- Son et vibration ----------
  let ac = null;
  const bip = (f, d = .09, t = "triangle", v = .05) => {
    if (save.mute) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime;
      o.type = t; o.frequency.value = f; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + d);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(n + d);
    } catch (e) {}
  };
  const vib = p => { if (tactile && !reduit() && !save.mute) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} } };

  // ---------- État ----------
  let on = false, raf = 0, last = 0, fr = 0, acc = 0, T = 0, K = [], F = [], P = [], C = {};
  let score = 0, combo = 0, comboT = 0, boom = 0, ring = null, done = 0, W = 0, Hh = 0, dpr = 1;
  let BR = 24, geantT = 0, sh = 0, glitchCd = 0, rb = null, vt = 0, defi = null, lastS = 0, scrollMode = false;
  let V = [], avales = 0, lite = false, ema = .0167, nFrames = 0, shaking = false; // V : éléments en train d'être avalés
  const nowEl = document.querySelector(".now span");
  const m = { x: innerWidth / 2, y: 160 };
  const b = { x: m.x, y: m.y + L, px: m.x, py: m.y + L };

  function taille() {
    dpr = Math.min(devicePixelRatio || 1, lite ? 1 : 1.5); W = innerWidth; Hh = innerHeight;
    cv.width = W * dpr; cv.height = Hh * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    m.x = clamp(m.x, 0, W); m.y = clamp(m.y, 0, Hh);
  }
  addEventListener("resize", () => on && taille());
  addEventListener("orientationchange", () => on && setTimeout(taille, 250));
  function couleurs() {
    const s = getComputedStyle(root);
    C = { pearl: s.getPropertyValue("--pearl").trim(), gold: s.getPropertyValue("--gold").trim(), ink: s.getPropertyValue("--ink").trim(), serif: s.getPropertyValue("--serif").trim() || "Georgia, serif" };
  }

  function collecter() {
    const l = [...document.querySelectorAll(CIBLES)].filter(e => e.getClientRects().length);
    const dh = Math.max(root.scrollHeight, 1);
    K = l.filter(e => !l.some(o => o !== e && o.contains(e))).map(el => {
      const r = el.getBoundingClientRect(), a = r.width * r.height, hp = a > 30000 ? 3 : a > 8000 ? 2 : 1;
      // « date » de l'élément : l'année de la pièce, sinon sa hauteur dans la page projetée sur 2006-2046
      const an = el.matches(".piece") ? +((el.querySelector(".yr") || {}).textContent) : NaN;
      const t = an >= 2006 && an <= 2046 ? an : 2006 + 40 * clamp((r.top + scrollY) / dh, 0, 1);
      return { el, hp, max: hp, cd: 0, dead: false, rect: null, cr: [], t, tm: 0 };
    });
  }

  // ---------- Affichage : HUD, message, toast ----------
  function hudMaj() {
    const p = K.length ? Math.round(done / K.length * 100) : 0;
    $("cbPct").textContent = done >= K.length && K.length ? "Le site est en ruines !" : p + " %";
    $("cbBar").style.transform = `scaleX(${K.length ? done / K.length : 0})`;
    $("cbScore").textContent = score;
    $("cbCombo").textContent = combo > 1 ? ` · combo ×${Math.min(combo, 8)}` : "";
    $("cbTimer").textContent = defi && !defi.fin ? ` · ${Math.max(0, Math.ceil(defi.t))} s` : "";
    $("cbSkin").textContent = "Boule : " + MODES[save.mode];
    $("cbSound").textContent = "Son : " + (save.mute ? "non" : "oui");
    $("cbSound").setAttribute("aria-pressed", String(!save.mute));
    $("cbMeta").textContent = `Record du défi : ${save.best} pts · Badges ${save.badges.length}/${NB_BADGES}`;
    if (p % 25 === 0 && p) $("cbLive").textContent = p + " % du site démoli";
  }
  const hint = msg => { const h = $("cbHint"); h.textContent = msg; h.hidden = false; };
  const hintOff = () => { $("cbHint").hidden = true; };
  let toastT = 0;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { toastEl.hidden = true; }, 3200);
  }
  function badge(id) {
    if (save.badges.includes(id)) return;
    save.badges.push(id); persist(); hudMaj();
    toast("Badge débloqué : " + BADGES[id]);
    bip(660, .12, "triangle", .06); setTimeout(() => bip(880, .2, "triangle", .06), 120);
  }
  function addPts(n) { score += n; }

  // ---------- Effets : fissures, poussière, étincelles, secousse ----------
  function fissure(k, px, py, r) {
    const segs = [], n = 4 + (Math.random() * 3 | 0);
    for (let i = 0; i < n; i++) {
      let a = rnd(0, 6.283), cx = 0, cy = 0; const len = rnd(18, 55), pts = [[0, 0]];
      for (let j = 0; j < 3; j++) { a += rnd(-.6, .6); cx += Math.cos(a) * len / 3; cy += Math.sin(a) * len / 3; pts.push([cx, cy]); }
      segs.push(pts);
    }
    k.cr.push({ x: px - r.left, y: py - r.top, segs });
  }
  function gerbe(px, py, n, c) {
    for (let i = 0; i < n; i++) P.push({ x: px, y: py, vx: rnd(-260, 260), vy: rnd(-380, 80), l: rnd(.4, 1), s: rnd(3, 7), c });
  }
  function poussiere(px, py, n, spread) {
    if (lite || P.length > 220) return;
    if (reduit()) n = Math.ceil(n / 3);
    for (let i = 0; i < n; i++) {
      const l = rnd(.5, 1.1);
      P.push({ d: 1, x: px + rnd(-spread, spread), y: py, vx: rnd(-45, 45), vy: rnd(-55, -8), l, l0: l, s: rnd(6, 12), g: rnd(16, 34) });
    }
  }
  function secouer(a) { if (reduit() || lite || tactile) return; sh = Math.min(sh + a * .3, 2.2); }

  // Un débris posé se désagrège : il s'efface en flou et se change en étincelles qui montent
  function dissoudre(f) {
    f.fade = .001;
    const st = f.k.el.style;
    st.transition = "opacity .35s ease-out, transform .35s ease-out";
    st.opacity = "0";
    st.transform = `translate(${f.x}px,${f.y - 12}px) rotate(${f.rot}rad) scale(.92)`;
    let n = clamp(f.rw * f.rh / 1400 | 0, 6, 24); if (reduit() || lite) n = Math.ceil(n / 3);
    for (let i = 0; i < n && P.length < 260; i++) {
      P.push({ u: 1, x: f.rl + rnd(0, f.rw), y: f.rbm - rnd(0, f.rh), vx: rnd(-30, 30), vy: rnd(-140, -40), l: rnd(.4, .9), s: rnd(2, 4.5), c: Math.random() < .5 ? f.col : C.gold });
    }
  }

  // ---------- Dégâts ----------
  function degats(k, n) {
    k.hp -= n; k.cd = .18;
    const r = k.el.getBoundingClientRect(), ix = clamp(b.x, r.left, r.right), iy = clamp(b.y, r.top, r.bottom);
    gerbe(ix, iy, 6, C.gold);
    if (k.hp > 0) {
      k.el.classList.add("cb-crack");
      k.el.style.transform = `rotate(${rnd(-2.5, 2.5)}deg) translate(${rnd(-3, 3)}px,${rnd(-3, 3)}px)`;
      fissure(k, ix, iy, r);
      addPts(20); if (n > 1) secouer(2); vib(12);
      bip(180 + rnd(0, 60), .06, "square", .04); hudMaj(); return;
    }
    k.dead = true; done++; combo++; comboT = 1.4;
    addPts(100 * Math.min(combo, 8));
    const cs = getComputedStyle(k.el), vx = clamp((b.x - b.px) / H * .4, -700, 700);
    if (cs.position === "static") k.el.style.position = "relative";
    k.el.style.zIndex = 30; k.el.style.pointerEvents = "none"; k.el.style.transition = "none";
    k.el.classList.remove("cb-crack"); k.cr = [];
    F.push({ k, x: 0, y: 0, vx: vx + rnd(-160, 160), vy: -rnd(150, 420), rot: 0, vr: rnd(-4, 4), off: rnd(0, 26), floor: 0, rest: false, rl: r.left, rw: r.width, rbm: r.bottom, rh: r.height, minx: -1e4, maxx: 1e4, rt: 0, fade: 0, gone: false, col: cs.getPropertyValue("--room").trim() || C.pearl });
    gerbe((r.left + r.right) / 2, (r.top + r.bottom) / 2, reduit() ? 8 : 24, cs.getPropertyValue("--room").trim() || C.pearl);
    poussiere((r.left + r.right) / 2, (r.top + r.bottom) / 2, 4, Math.min(r.width / 3, 160));
    if (k.max > 1) secouer(3); vib(30);
    if (k.el.dataset.piece != null && typeof marquerVue === "function") { try { marquerVue(+k.el.dataset.piece); } catch (e) {} }
    bip(260 + Math.min(combo, 8) * 60, .14); bip(110, .2, "sawtooth", .05);
    mortDe(k);
  }

  function mortDe(k) {
    hintOff(); hudMaj();
    if (combo >= 8) badge("combo");
    if (k.el.matches(".piece")) {
      const sec = k.el.closest(".salle");
      const freres = K.filter(o => o.el.matches(".piece") && o.el.closest(".salle") === sec);
      if (sec && freres.length > 1 && freres.every(o => o.dead)) badge("salle");
    }
    if (done >= K.length) {
      badge("demo"); bip(523, .4, "triangle", .07); bip(784, .6, "triangle", .07);
      if (defi && !defi.fin) finDefi(true); else planifierVoyage(1800);
    }
  }

  // ---------- Trou noir : l'élément est aspiré, étiré vers la boule puis disparaît ----------
  function avaler(k, delai = 0) {
    const r = k.el.getBoundingClientRect(), fixe = !!k.el.closest("nav");
    k.dead = true; done++; combo++; comboT = 1.4; avales++;
    addPts(100 * Math.min(combo, 8));
    const st = k.el.style, cs = getComputedStyle(k.el);
    if (cs.position === "static") st.position = "relative";
    st.zIndex = 30; st.pointerEvents = "none"; st.transition = "none";
    k.el.classList.remove("cb-crack"); k.cr = [];
    V.push({ k, cx: r.left + r.width / 2, cy: r.top + r.height / 2 + (fixe ? 0 : scrollY), fixe, p: 0, d: delai, dur: rnd(.5, .85), spin: rnd(-6, 6) });
    const col = cs.getPropertyValue("--room").trim() || C.gold;
    for (let i = 0; i < (lite ? 3 : 8) && P.length < 260; i++) P.push({ h: 1, x: r.left + rnd(0, r.width), y: r.top + rnd(0, r.height), vx: rnd(-80, 80), vy: rnd(-80, 80), l: rnd(.5, .9), s: rnd(2, 4), c: i % 2 ? col : C.gold });
    if (k.el.dataset.piece != null && typeof marquerVue === "function") { try { marquerVue(+k.el.dataset.piece); } catch (e) {} }
    bip(70 + Math.min(combo, 8) * 25, .25, "sine", .06); vib(20);
    if (avales >= 15) badge("horizon");
    mortDe(k);
  }

  function onde() {
    if (boom > 0) return;
    boom = 1.4; ring = { x: b.x, y: b.y, t: 0 }; bip(trou() ? 60 : 90, .35, "sawtooth", .08); secouer(5); vib([20, 40, 20]);
    const rayon = trou() ? 340 : BR > 40 ? 260 : 160;
    for (const k of K) {
      if (k.dead || !k.rect) continue;
      const r = k.rect, dx = b.x - clamp(b.x, r.left, r.right), dy = b.y - clamp(b.y, r.top, r.bottom), d2 = dx * dx + dy * dy;
      if (d2 < rayon * rayon) { if (trou()) avaler(k, Math.sqrt(d2) / 1100); else degats(k, 1); }
    }
  }

  // ---------- Défi chronométré ----------
  function lancerDefi() {
    reconstruire();
    defi = { t: DEFI_SEC, fin: false }; lastS = DEFI_SEC + 1;
    hint(`Défi : ${DEFI_SEC} secondes pour démolir un maximum !`); hudMaj(); bip(440, .1); bip(660, .15);
  }
  function finDefi(rase) {
    if (!defi || defi.fin) return;
    defi.fin = true;
    let bonus = 0;
    if (rase) { bonus = Math.round(defi.t) * 20; addPts(bonus); badge("eclair"); }
    const record = score > save.best; if (record) save.best = score;
    persist();
    const p = K.length ? Math.round(done / K.length * 100) : 0;
    hint(`${rase ? "Site rasé !" : "Temps écoulé !"} ${score} pts, ${p} % démoli.${bonus ? ` Bonus de temps : +${bonus}.` : ""} ${record ? "Nouveau record !" : "Record : " + save.best + " pts."}`);
    defi = null; hudMaj();
    bip(record ? 880 : 330, .3, "triangle", .07);
    planifierVoyage(2600);
  }

  // ---------- Physique ----------
  function contact(nx, ny) { // renvoie la balle (rebond 0,55) et la vitesse normale d'impact en px/s
    const vx = b.x - b.px, vy = b.y - b.py, vn = vx * nx + vy * ny;
    if (vn >= 0) return 0;
    b.px = b.x - (vx - 1.55 * vn * nx); b.py = b.y - (vy - 1.55 * vn * ny);
    return -vn / H;
  }

  function pas() {
    let vx = (b.x - b.px) * .997, vy = (b.y - b.py) * .997;
    b.px = b.x; b.py = b.y; b.x += vx; b.y += vy + 1800 * H * H;
    const dx = b.x - m.x, dy = b.y - m.y, d = Math.hypot(dx, dy);
    if (d > L) { b.x = m.x + dx / d * L; b.y = m.y + dy / d * L; }
    if (b.x < BR) { b.x = BR; contact(1, 0); } else if (b.x > W - BR) { b.x = W - BR; contact(-1, 0); }
    if (b.y < BR) { b.y = BR; contact(0, 1); } else if (b.y > Hh - BR) { b.y = Hh - BR; contact(0, -1); }
    if (trou()) return;
    const geant = BR > 40;
    for (const k of K) {
      const r = k.rect; if (k.dead || !r) continue;
      const cx = clamp(b.x, r.left, r.right), cy = clamp(b.y, r.top, r.bottom), ex = b.x - cx, ey = b.y - cy, e2 = ex * ex + ey * ey;
      if (e2 >= BR * BR) continue;
      const e = Math.sqrt(e2) || 1, nx = e2 ? ex / e : 0, ny = e2 ? ey / e : -1;
      b.x = cx + nx * BR; b.y = cy + ny * BR;
      const v = contact(nx, ny);
      if (v > (geant ? 120 : 220) && k.cd <= 0) degats(k, v > 1100 || geant ? 2 : 1);
    }
  }

  // ---------- Reconstruction ----------
  function restaurer(k) {
    const s = k.el.style;
    s.transition = "transform .8s cubic-bezier(.2,.9,.3,1.2), opacity .6s, filter .6s"; s.transform = "";
    s.visibility = s.opacity = s.filter = "";
    k.el.classList.remove("cb-crack"); k.hp = k.max; k.dead = false; k.cr = [];
    clearTimeout(k.tm);
    k.tm = setTimeout(() => { s.transition = s.position = s.zIndex = s.pointerEvents = ""; }, 900);
  }

  function reconstruire() { // instantané : tout revient en place
    clearTimeout(vt); rb = null; defi = null;
    K.forEach(restaurer);
    F = []; V = []; P = []; avales = 0; score = combo = done = 0; hudMaj(); bip(660, .3, "sine", .06);
  }

  function planifierVoyage(ms) {
    clearTimeout(vt);
    vt = setTimeout(() => { if (on && done > 0 && !rb) voyage(); }, ms);
  }

  function voyage() { // le temps repart à l'envers : 2006 → 2046, chaque pièce revient à son année
    clearTimeout(vt);
    if (rb) return;
    if (!K.some(k => k.dead)) { hint("Rien à reconstruire : cassez d'abord quelque chose."); return; }
    defi = null; hudMaj();
    rb = { p: 0, dur: reduit() ? 1.2 : 3.6, tick: 0, yr: 2006 };
    bip(220, .35, "sine", .06); toast("Le temps repart : 2006 → 2046");
  }

  function voyageFrame(dt) {
    rb.p = Math.min(1, rb.p + dt / rb.dur);
    const yr = rb.yr = 2006 + 40 * rb.p;
    let n = 0;
    for (const k of K) if (k.dead && (k.t <= yr || rb.p >= 1)) { restaurer(k); n++; }
    if (n) {
      F = F.filter(f => f.k.dead); V = V.filter(v => v.k.dead); done = K.filter(k => k.dead).length; hudMaj();
      if (--rb.tick <= 0) { bip(300 + (yr - 2006) * 9, .06, "sine", .035); rb.tick = 3; }
    }
    if (rb.p >= 1) {
      rb = null; combo = 0; hudMaj();
      toast("2046 : le musée est reconstruit"); bip(523, .3, "triangle", .06); bip(784, .4, "triangle", .06);
    }
  }

  // ---------- Œufs de Pâques ----------
  function paradoxe() {
    glitchCd = 9;
    root.classList.add("cb-glitch");
    const ancien = nowEl.textContent; nowEl.textContent = "2026 : erreur temporelle";
    bip(700, .08, "square", .05); setTimeout(() => bip(420, .1, "square", .05), 90); setTimeout(() => bip(180, .25, "sawtooth", .06), 190);
    setTimeout(() => { root.classList.remove("cb-glitch"); nowEl.textContent = ancien; }, 1400);
    secouer(8); badge("paradoxe");
  }
  function konami() {
    if (!on) demarrer();
    geantT = GEANT_SEC;
    toast(`Code secret : boule géante pendant ${GEANT_SEC} s !`); badge("konami");
    bip(392, .12); setTimeout(() => bip(523, .12), 110); setTimeout(() => bip(784, .3), 220);
  }
  const KON = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let ki = 0;
  addEventListener("keydown", e => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === KON[ki]) { if (++ki === KON.length) { ki = 0; konami(); } } else ki = key === KON[0] ? 1 : 0;
  });

  // ---------- Image par image ----------
  function frame(dt) {
    for (const k of K) {
      k.cd -= dt; k.rect = null;
      if (k.dead) continue;
      const r = k.el.getBoundingClientRect();
      if (r.bottom > -60 && r.top < Hh + 60 && r.width > 0) k.rect = r;
    }
    acc += dt; while (acc >= H) { pas(); acc -= H; }
    boom -= dt; comboT -= dt; if (comboT <= 0 && combo) { combo = 0; hudMaj(); }

    if (geantT > 0) { geantT -= dt; if (geantT <= 0) toast("La boule retrouve sa taille normale"); }
    BR += ((geantT > 0 ? 58 : 24) - BR) * Math.min(1, dt * 8);

    if (defi && !defi.fin) {
      defi.t -= dt;
      const s = Math.ceil(Math.max(defi.t, 0));
      if (s !== lastS) { lastS = s; hudMaj(); }
      if (defi.t <= 0) finDefi(false);
    }

    glitchCd -= dt;
    if (nowEl && glitchCd <= 0) { // la boule frôle le repère « 2026, aujourd'hui »
      const r = nowEl.getBoundingClientRect();
      if (r.width > 0 && b.x > r.left - BR && b.x < r.right + BR && b.y > r.top - BR && b.y < r.bottom + BR && r.bottom > 0 && r.top < Hh) paradoxe();
    }

    if (rb) voyageFrame(dt);

    if (trou()) { // la boule avale tout ce qu'elle touche (3 éléments par image au maximum)
      const R2 = (BR * 3.3) ** 2; let n = 0;
      for (const k of K) {
        if (k.dead || !k.rect) continue;
        const r = k.rect, dx = b.x - clamp(b.x, r.left, r.right), dy = b.y - clamp(b.y, r.top, r.bottom);
        if (dx * dx + dy * dy < R2 && ++n <= 3) avaler(k);
      }
    }
    if (V.length) {
      for (const v of V) {
        if (v.d > 0) { v.d -= dt; continue; }
        v.p = Math.min(1, v.p + dt / v.dur);
        const e = v.p * v.p, cy = v.fixe ? v.cy : v.cy - scrollY, st = v.k.el.style;
        st.transform = `translate(${(b.x - v.cx) * e}px,${(b.y - cy) * e}px) rotate(${v.p * v.spin}rad) scale(${Math.max(.02, 1 - v.p * .98)})`;
        if (v.p >= 1) st.visibility = "hidden";
      }
      V = V.filter(v => v.p < 1);
    }

    // Débris : on mesure d'abord, puis on déplace
    for (const f of F) {
      if (f.fade) { f.fade += dt; if (f.fade > .45) { f.gone = true; f.k.el.style.visibility = "hidden"; } continue; }
      const r = f.k.el.getBoundingClientRect();
      const ecart = Hh - f.off - r.bottom; // > 0 : le débris est au-dessus du sol
      if (f.rest && ecart > 10) { f.rest = false; f.vy = 0; f.rt = 0; } // après un scroll, il retombe
      f.floor = f.y + Math.max(ecart, 0);
      f.rl = r.left; f.rw = r.width; f.rbm = r.bottom; f.rh = r.height;
      const g = r.left - f.x; // position d'origine : le débris ne doit jamais sortir de l'écran (sinon la page s'élargit sur mobile)
      f.minx = Math.min(0, -g); f.maxx = Math.max(0, W - g - r.width);
      if (f.rest) { f.rt += dt; if (f.rt > (F.length > PILE_MAX ? REPOS_VITE : REPOS_SEC)) dissoudre(f); }
    }
    for (const f of F) {
      if (f.rest || f.fade) continue;
      f.vy += 2600 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.rot += f.vr * dt;
      if (f.x < f.minx) { f.x = f.minx; f.vx = Math.abs(f.vx) * .5; } else if (f.x > f.maxx) { f.x = f.maxx; f.vx = -Math.abs(f.vx) * .5; }
      if (f.y >= f.floor) {
        const choc = f.vy;
        f.y = f.floor;
        if (choc > 350) {
          poussiere(f.rl + f.rw / 2, Math.min(f.rbm, Hh - 4), clamp(choc / 220 | 0, 1, 4), Math.min(f.rw / 2, 180));
          if (choc > 1100) secouer(2);
          if (choc > 700) bip(70, .1, "sine", .05);
        }
        if (Math.abs(f.vy) < 170) { f.rest = true; f.vr = 0; }
        f.vy *= -.38; f.vx *= .7; f.vr *= .5;
      }
      f.k.el.style.transform = `translate(${f.x}px,${f.y}px) rotate(${f.rot}rad)`;
    }

    if (F.some(f => f.gone)) F = F.filter(f => !f.gone);
    P.forEach(q => {
      if (q.h) { q.vx += (b.x - q.x) * 14 * dt; q.vy += (b.y - q.y) * 14 * dt; q.vx *= .94; q.vy *= .94; } // aspirées par le trou noir
      q.x += q.vx * dt; q.y += q.vy * dt; q.vy += (q.h ? 0 : q.d ? -20 : q.u ? -60 : 1400) * dt; q.l -= dt;
    });
    P = P.filter(q => q.l > 0);
    if (ring) { ring.t += dt; if (ring.t > .45) ring = null; }

    if (sh > 0) { // secousse légère de la page, seulement pendant les gros chocs
      sh = Math.max(0, sh - dt * 14);
      const a = Math.min(sh, 2);
      root.style.setProperty("--cb-sx", rnd(-a, a).toFixed(1) + "px");
      root.style.setProperty("--cb-sy", rnd(-a, a).toFixed(1) + "px");
      if (!shaking) { shaking = true; root.classList.add("cb-shake"); }
    } else if (shaking) { shaking = false; root.classList.remove("cb-shake"); }
  }

  // ---------- Dessin : fissures, poussière, chaîne, boule, onde de choc ----------
  function dessinerBoule() {
    if (trou()) return dessinerTrou();
    x.save();
    const g = x.createRadialGradient(b.x - BR * .33, b.y - BR * .37, 2, b.x, b.y, BR);
    g.addColorStop(0, "#8d9bc2"); g.addColorStop(.55, "#2a3350"); g.addColorStop(1, "#0b1020");
    if (!lite) { x.shadowColor = C.gold; x.shadowBlur = 10; }
    x.fillStyle = g; x.beginPath(); x.arc(b.x, b.y, BR, 0, 7); x.fill();
    x.shadowBlur = 0; x.strokeStyle = C.gold; x.lineWidth = 3; x.stroke();
    x.restore();
  }

  // Trou noir : lueur, disque d'accrétion qui tourne, horizon noir, anneau de lentille
  function anneau(a0, a1, rayon, epaisseur, couleur, alpha) {
    x.save(); x.translate(b.x, b.y); x.rotate(-.35); x.scale(1, .32);
    x.globalAlpha = alpha; x.strokeStyle = couleur; x.lineWidth = epaisseur;
    x.setLineDash([rayon * .9, rayon * .35]); x.lineDashOffset = -T * rayon * 2.2;
    x.beginPath(); x.arc(0, 0, rayon, a0, a1); x.stroke();
    x.restore();
  }
  function dessinerTrou() {
    x.save();
    const g = x.createRadialGradient(b.x, b.y, BR * .9, b.x, b.y, BR * 2.7);
    g.addColorStop(0, "rgba(255,190,90,.7)"); g.addColorStop(.3, "rgba(200,90,30,.28)"); g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g; x.beginPath(); x.arc(b.x, b.y, BR * 2.7, 0, 7); x.fill();
    anneau(0, 6.283, BR * 1.8, BR * .36, "#ffcf7a", .85);   // disque derrière
    x.fillStyle = "#000"; x.beginPath(); x.arc(b.x, b.y, BR, 0, 7); x.fill();
    anneau(0, 3.1416, BR * 1.8, BR * .36, "#fff1c4", 1);    // moitié avant, devant le trou
    x.strokeStyle = "rgba(255,230,170,.9)"; x.lineWidth = 2; x.beginPath(); x.arc(b.x, b.y, BR + 1, 0, 7); x.stroke();
    x.restore();
  }

  function dessiner() {
    x.clearRect(0, 0, W, Hh);
    x.lineCap = "round"; x.lineJoin = "round";

    if (rb) { // grand compteur d'années pendant le voyage dans le temps
      x.save(); x.globalAlpha = .2; x.fillStyle = C.gold; x.textAlign = "center"; x.textBaseline = "middle";
      x.font = `italic 300 ${clamp(W * .2, 90, 240) | 0}px ${C.serif}`;
      x.fillText(Math.round(rb.yr), W / 2, Hh * .45); x.restore();
    }

    for (const k of K) { // fissures dessinées sur les éléments abîmés
      if (lite || k.dead || !k.rect || !k.cr.length) continue;
      const r = k.rect;
      x.save(); x.beginPath(); x.rect(r.left, r.top, r.width, r.height); x.clip();
      for (const pass of [0, 1]) {
        x.strokeStyle = pass ? C.pearl : C.ink; x.globalAlpha = pass ? .85 : .6; x.lineWidth = pass ? 1.2 : 3;
        for (const c of k.cr) for (const s of c.segs) {
          x.beginPath(); s.forEach((p, i) => { const px = r.left + c.x + p[0], py = r.top + c.y + p[1]; i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke();
        }
      }
      x.restore();
    }

    x.strokeStyle = C.pearl; x.globalAlpha = .75; x.lineWidth = 3; x.setLineDash([7, 5]);
    x.beginPath(); x.moveTo(m.x, m.y); x.lineTo(b.x, b.y); x.stroke(); x.setLineDash([]);
    x.globalAlpha = 1; x.strokeStyle = C.gold; x.lineWidth = 2.5;
    x.beginPath(); x.arc(m.x, m.y, 8, 0, 7); x.stroke();
    if (boom > 0) { x.beginPath(); x.arc(m.x, m.y, 14, -1.57, -1.57 + 6.283 * (1 - boom / 1.4)); x.stroke(); }

    P.forEach(q => {
      if (q.d) { // nuage de poussière
        const k = 1 - q.l / q.l0;
        x.globalAlpha = (1 - k) * .32; x.fillStyle = C.pearl;
        x.beginPath(); x.arc(q.x, q.y, q.s + k * q.g, 0, 7); x.fill();
      } else { x.globalAlpha = clamp(q.l * 1.6, 0, 1); x.fillStyle = q.c; x.fillRect(q.x, q.y, q.s, q.s); }
    });
    x.globalAlpha = 1;

    dessinerBoule();

    if (ring) {
      const k = ring.t / .45;
      x.globalAlpha = 1 - k; x.lineWidth = 6 * (1 - k) + 1; x.strokeStyle = C.gold;
      x.beginPath(); x.arc(ring.x, ring.y, trou() ? 30 + 300 * (1 - k) : 30 + 140 * k * (BR > 40 ? 1.7 : 1), 0, 7); x.stroke(); x.globalAlpha = 1;
    }
  }

  function boucle(t) {
    raf = requestAnimationFrame(boucle);
    const brut = (t - last) / 1000 || 0, dt = Math.min(brut, .033); last = t; T = t / 1000;
    if (brut > 0 && brut < .25) ema = ema * .93 + brut * .07;
    if (!lite && ++nFrames > 45 && ema > .03) { lite = true; taille(); } // la machine peine : on allège les effets
    if (fr++ % 45 === 0) couleurs();
    frame(dt); dessiner();
  }

  // ---------- Cycle de vie ----------
  function demarrer() {
    if (on) return;
    on = true; couleurs(); taille(); collecter();
    score = combo = done = avales = 0; F = []; V = []; P = []; boom = 0; ring = null; rb = null; defi = null;
    BR = 24; geantT = 0; sh = 0; glitchCd = 0; scrollMode = false; root.classList.remove("cb-scroll");
    $("cbScroll").setAttribute("aria-pressed", "false");
    b.x = b.px = m.x; b.y = b.py = m.y + L;
    hint(tactile ? "Glissez le doigt pour balancer la boule (ou passez en trou noir). Bouton « Onde de choc » pour frapper fort." : "Balancez la boule avec la souris. Cliquez pour une onde de choc. Bouton « Boule » : normale ou trou noir.");
    hudMaj();
    cv.hidden = false; hud.hidden = false; root.classList.add("cb-on");
    last = performance.now(); raf = requestAnimationFrame(boucle);
    bip(330, .12); bip(494, .18);
  }

  function quitter() {
    if (!on) return;
    reconstruire(); on = false; cancelAnimationFrame(raf); persist();
    cv.hidden = true; hud.hidden = true; toastEl.hidden = true; root.classList.remove("cb-on", "cb-glitch", "cb-scroll", "cb-shake"); shaking = false;
    root.style.removeProperty("--cb-sx"); root.style.removeProperty("--cb-sy");
    if (location.hash === "#casse-briques") history.replaceState(null, "", location.pathname + location.search);
  }

  // ---------- Commandes : souris, doigt, clavier ----------
  addEventListener("pointermove", e => {
    if (scrollMode && e.pointerType === "touch") return;
    m.x = e.clientX; m.y = e.clientY;
  });
  addEventListener("pointerdown", e => {
    if (!on || e.target.closest(".cb-hud")) return;
    if (scrollMode && e.pointerType === "touch") return;
    m.x = e.clientX; m.y = e.clientY;
    if (e.pointerType !== "touch") onde(); // au doigt, l'onde de choc a son bouton
  });
  document.addEventListener("click", e => { if (on && !e.target.closest(".cb-hud")) { e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener("keydown", e => { if (on && e.key === "Escape") quitter(); });
  document.addEventListener("visibilitychange", () => {
    if (!on) return;
    if (document.hidden) { cancelAnimationFrame(raf); persist(); } else { last = performance.now(); raf = requestAnimationFrame(boucle); }
  });
  addEventListener("pagehide", persist);

  $("cbRebuild").addEventListener("click", voyage);
  $("cbQuit").addEventListener("click", quitter);
  $("cbDefi").addEventListener("click", lancerDefi);
  $("cbWave").addEventListener("click", onde);
  $("cbScroll").addEventListener("click", () => {
    scrollMode = !scrollMode;
    root.classList.toggle("cb-scroll", scrollMode);
    $("cbScroll").setAttribute("aria-pressed", String(scrollMode));
    $("cbScroll").textContent = scrollMode ? "Jouer avec la boule" : "Défiler la page";
  });
  $("cbSkin").addEventListener("click", () => {
    save.mode = 1 - save.mode; persist(); hudMaj(); bip(save.mode ? 70 : 520, .15, "sine", .06);
    toast(save.mode ? "Trou noir : il avale tout ce qui s'approche" : "Boule normale : elle casse tout sur son passage");
  });
  $("cbSound").addEventListener("click", () => { save.mute = !save.mute; persist(); hudMaj(); bip(520, .08); });
})();
