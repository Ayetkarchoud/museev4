// =====================================================================
//  Musée des réussites de l'Humanité, 2006–2046
//  Jusqu'en 2026 : faits historiques réels.
//  Après 2026 : nos « souvenirs du futur », rapportés de 2046.
// =====================================================================
const AUJOURDHUI = 2026;
const DEBUT = 2006, FIN = 2046;

// Les quatre époques de la frise
const epoques = [
  { de: 2006, a: 2016, nom: "Le monde dans la poche" },
  { de: 2016, a: 2026, nom: "Les machines apprennent" },
  { de: 2026, a: 2036, nom: "Les années de bascule" },
  { de: 2036, a: 2046, nom: "Réparer et repartir" }
];

const salles = [
  {
    id: "ia", nom: "Salle de l'IA et du numérique", court: "IA et numérique", icone: "🧠", couleur: "#7fb4ff", em: "Intelligence",
    intro: "De l'écran tactile à l'IA qui parle toutes les langues, sans épuiser la planète.",
    pieces: [
      { annee: 2007, titre: "Le smartphone moderne", qui: "Apple, Cupertino",
        desc: "Internet, cartes et appareil photo tiennent désormais dans une poche. En quinze ans, des milliards de personnes se connectent pour la première fois grâce à un téléphone." },
      { annee: 2012, titre: "L'apprentissage profond décolle", qui: "A. Krizhevsky, I. Sutskever, G. Hinton, Université de Toronto",
        desc: "Le réseau de neurones AlexNet écrase la compétition de reconnaissance d'images ImageNet. C'est le point de départ de l'IA moderne." },
      { annee: 2016, titre: "AlphaGo bat Lee Sedol", qui: "DeepMind, Séoul",
        desc: "Une IA bat l'un des meilleurs joueurs de go au monde, 4 parties à 1. Beaucoup pensaient cet exploit impossible avant plusieurs décennies." },
      { annee: 2022, titre: "L'IA conversationnelle pour tous", qui: "OpenAI, San Francisco",
        desc: "ChatGPT est ouvert au public et devient l'une des applications les plus vite adoptées de l'histoire. Discuter avec une IA devient un geste ordinaire." },
      { annee: 2031, titre: "Assistant universel", qui: "Projet ouvert Babel, 140 pays",
        desc: "Une IA qui traduit toutes les langues en temps réel, y compris les langues signées. Les barrières de langue tombent dans les écoles et les hôpitaux." },
      { annee: 2038, titre: "IA frugale", qui: "Laboratoires publics européens et africains",
        desc: "Un modèle qui consomme 1000 fois moins d'énergie tourne sur un simple téléphone, sans connexion. L'IA cesse d'être réservée aux grands centres de données." }
    ]
  },
  {
    id: "climat", nom: "Salle du climat et de l'énergie", court: "Climat et énergie", icone: "🌍", couleur: "#6fe0b0", em: "Planète",
    intro: "Comment l'Humanité a commencé à réparer ce qu'elle avait abîmé.",
    pieces: [
      { annee: 2015, titre: "L'Accord de Paris", qui: "COP21, Le Bourget",
        desc: "Près de 200 pays s'engagent ensemble à limiter le réchauffement bien en dessous de 2 °C. Pour la première fois, presque toute la planète signe le même plan." },
      { annee: 2020, titre: "Le solaire devient imbattable", qui: "Industrie solaire mondiale",
        desc: "Le prix des panneaux solaires a chuté d'environ 90 % en dix ans. L'Agence internationale de l'énergie parle de l'électricité la moins chère de l'histoire." },
      { annee: 2022, titre: "Première ignition de fusion", qui: "National Ignition Facility, Californie",
        desc: "Une réaction de fusion nucléaire produit, pour la première fois, plus d'énergie que celle apportée par les lasers. L'énergie des étoiles devient un objectif réaliste." },
      { annee: 2029, titre: "Capture du carbone", qui: "Réseau de forêts artificielles, Kenya et Islande",
        desc: "Des forêts artificielles absorbent le CO2 de l'air et le stockent dans la roche. Elles complètent les vraies forêts, sans les remplacer." },
      { annee: 2034, titre: "Le pacte mondial de l'eau", qui: "Nations unies, après la grande sécheresse de 2033",
        desc: "Après une sécheresse historique, les pays décident de partager l'eau et les usines de dessalement solaires. Une crise terrible devient un modèle de coopération." },
      { annee: 2042, titre: "Énergie solaire spatiale", qui: "Agences spatiales associées",
        desc: "Des panneaux en orbite captent le soleil jour et nuit et alimentent des villes entières par faisceaux sans fil." },
      { annee: 2045, titre: "La courbe s'inverse", qui: "Observatoire du Mauna Loa, Hawaï",
        desc: "Pour la première fois depuis la révolution industrielle, la quantité de CO2 dans l'atmosphère baisse d'une année sur l'autre." }
    ]
  },
  {
    id: "sante", nom: "Salle de la santé", court: "Santé", icone: "💊", couleur: "#ff8fa8", em: "Vie",
    intro: "Soigner plus de monde, plus tôt, partout.",
    pieces: [
      { annee: 2012, titre: "Les ciseaux génétiques CRISPR", qui: "Emmanuelle Charpentier et Jennifer Doudna",
        desc: "Un outil simple permet de modifier l'ADN avec précision. Ses deux inventrices reçoivent le prix Nobel de chimie en 2020." },
      { annee: 2020, titre: "Les vaccins à ARN messager", qui: "Katalin Karikó, Drew Weissman et de nombreuses équipes",
        desc: "Moins d'un an après l'apparition du Covid-19, les premiers vaccins à ARN messager sont autorisés. Des décennies de recherche discrète sauvent des millions de vies." },
      { annee: 2020, titre: "AlphaFold résout le repliement des protéines", qui: "DeepMind, Londres",
        desc: "Une IA prédit la forme 3D des protéines presque aussi bien que les expériences de laboratoire. Un problème vieux de 50 ans, récompensé par le Nobel de chimie 2024." },
      { annee: 2023, titre: "Première thérapie CRISPR autorisée", qui: "Royaume-Uni, puis États-Unis",
        desc: "Une thérapie qui corrige les cellules du patient est autorisée contre la drépanocytose. CRISPR passe du laboratoire à l'hôpital." },
      { annee: 2035, titre: "Vaccin universel", qui: "Consortium mondial de santé publique",
        desc: "Un seul vaccin protège contre toutes les grippes, y compris celles qui n'existent pas encore. Produit localement sur chaque continent." },
      { annee: 2039, titre: "La parole retrouvée", qui: "Hôpitaux universitaires de Lausanne et São Paulo",
        desc: "Des implants cérébraux rendent la parole à des personnes paralysées, en temps réel et avec leur propre voix." }
    ]
  },
  {
    id: "univers", nom: "Salle de l'Univers", court: "Univers", icone: "🔭", couleur: "#c9a7ff", em: "Cosmos",
    intro: "Mieux comprendre le cosmos, puis apprendre à y vivre.",
    pieces: [
      { annee: 2006, titre: "Pluton devient planète naine", qui: "Union astronomique internationale, Prague",
        desc: "Les astronomes redéfinissent ce qu'est une planète. Le système solaire passe à huit planètes : la science sait aussi changer d'avis." },
      { annee: 2012, titre: "Le boson de Higgs", qui: "CERN, Genève",
        desc: "La particule qui explique pourquoi la matière a une masse est enfin observée, presque 50 ans après avoir été imaginée." },
      { annee: 2015, titre: "La fusée qui revient se poser", qui: "SpaceX, Cap Canaveral",
        desc: "Le premier étage d'une fusée orbitale revient se poser à la verticale. Réutiliser les fusées fait chuter le prix de l'accès à l'espace." },
      { annee: 2019, titre: "La première image d'un trou noir", qui: "Event Horizon Telescope, 8 observatoires",
        desc: "Des télescopes répartis sur toute la Terre photographient l'ombre du trou noir géant de la galaxie M87." },
      { annee: 2021, titre: "Le télescope James Webb", qui: "NASA, ESA et ASC, lancé depuis Kourou",
        desc: "Lancé un jour de Noël par une fusée Ariane 5, il observe les premières galaxies de l'Univers." },
      { annee: 2022, titre: "DART dévie un astéroïde", qui: "NASA, mission DART",
        desc: "Une sonde percute volontairement l'astéroïde Dimorphos et modifie son orbite. Pour la première fois, l'Humanité sait se défendre contre un astéroïde." },
      { annee: 2033, titre: "Base lunaire permanente", qui: "Coalition internationale",
        desc: "Des équipes de plusieurs pays vivent toute l'année au pôle sud de la Lune et en extraient de l'eau glacée." },
      { annee: 2041, titre: "Premiers pas sur Mars", qui: "Équipage international de six astronautes",
        desc: "Après sept mois de voyage, un équipage pose le pied sur Mars. Des milliards de personnes regardent ensemble." }
    ]
  },
  {
    id: "societe", nom: "Salle du partage", court: "Partage", icone: "🤝", couleur: "#ffc38a", em: "Partage",
    intro: "Les idées qui ont rendu le savoir accessible à toutes et tous.",
    pieces: [
      { annee: 2007, titre: "La première Nuit de l'Info", qui: "Étudiantes et étudiants de France",
        desc: "Une nuit, des équipes, un défi informatique au service d'une cause. Vingt éditions plus tard, vous êtes en train d'y participer." },
      { annee: 2008, titre: "L'école gratuite en ligne", qui: "Khan Academy, puis des milliers d'initiatives",
        desc: "Des cours gratuits pour tous, à son rythme. Apprendre ne dépend plus seulement de l'endroit où l'on est né." },
      { annee: 2036, titre: "Internet pour tous", qui: "Réseaux communautaires et satellites",
        desc: "Les derniers villages sans connexion sont reliés. Toute l'Humanité peut désormais apprendre, soigner et partager en ligne." },
      { annee: 2046, titre: "Le musée des réussites", qui: "Vous, Nuitudiantes et Nuitudiants de 2026",
        desc: "Le musée que vous visitez ouvre ses portes, pour que personne n'oublie comment ce futur a été construit." }
    ]
  }
];

// ===== Données dérivées =====
const toutes = salles
  .flatMap(s => s.pieces.map(p => ({ ...p, salle: s, futur: p.annee > AUJOURDHUI })))
  .sort((a, b) => a.annee - b.annee || a.salle.id.localeCompare(b.salle.id));
toutes.forEach((p, i) => { p.id = i; });

const vues = new Set();
const $ = id => document.getElementById(id);
const el = (tag, cls, txt) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (txt != null) n.textContent = txt;
  return n;
};
const pct = annee => ((annee - DEBUT) / (FIN - DEBUT) * 100) + "%";
const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

$("totalCount").textContent = toutes.length;
const nPasse = toutes.filter(p => !p.futur).length;
$("statSalles").dataset.n = salles.length;
$("statPasse").dataset.n = nPasse;
$("statFutur").dataset.n = toutes.length - nPasse;

// ===== Époques sur la frise =====
const eras = $("eras");
epoques.forEach(e => {
  const li = el("li", "era" + (e.de >= AUJOURDHUI ? " era-futur" : ""));
  li.style.left = pct(e.de);
  li.style.width = ((e.a - e.de) / (FIN - DEBUT) * 100) + "%";
  li.append(el("span", null, e.nom));
  eras.append(li);
});

// ===== Points sur la frise =====
const dots = $("dots");
const parAnnee = {};
toutes.forEach((p, i) => {
  const rang = parAnnee[p.annee] = (parAnnee[p.annee] ?? -1) + 1; // plusieurs pièces la même année
  const li = el("li", "dot" + (p.futur ? " is-futur" : ""));
  li.dataset.salle = p.salle.id;
  li.dataset.annee = p.annee;
  li.style.setProperty("--x", pct(p.annee));
  li.style.setProperty("--lift", (26 + ((i + rang) % 4) * 24) + "px");
  li.style.setProperty("--room", p.salle.couleur);
  li.style.setProperty("--i", i);
  const b = el("button");
  b.type = "button";
  b.setAttribute("aria-label", `${p.annee}, ${p.titre} (${p.salle.court})`);
  b.addEventListener("click", () => ouvrir(p.id));
  li.append(b, el("span", "tip", `${p.annee}, ${p.titre}`));
  dots.append(li);
});

// ===== Machine à voyager dans le temps =====
const slider = $("timeSlider");
const frise = $("frise");
function voyager(annee) {
  annee = Number(annee);
  const t = (annee - DEBUT) / (FIN - DEBUT);
  frise.style.setProperty("--t", t.toFixed(3));
  frise.classList.toggle("is-futur", annee > AUJOURDHUI);
  $("timeYear").textContent = annee;
  $("timeCursor").style.left = pct(annee);

  const faites = toutes.filter(p => p.annee <= annee);
  document.querySelectorAll(".dot").forEach(d => d.classList.toggle("is-later", Number(d.dataset.annee) > annee));

  const derniere = faites[faites.length - 1];
  const epoque = epoques.find(e => annee >= e.de && annee < e.a) || epoques[epoques.length - 1];
  $("timeEra").textContent = epoque.nom;
  $("timeStatus").textContent = annee > AUJOURDHUI
    ? `Souvenir du futur. En ${annee}, ${faites.length} des ${toutes.length} réussites du musée ont déjà eu lieu.`
    : annee === AUJOURDHUI
      ? `Nous sommes ici. ${faites.length} réussites du musée ont déjà eu lieu, ${toutes.length - faites.length} restent à construire.`
      : `En ${annee}, ${faites.length} des ${toutes.length} réussites du musée ont déjà eu lieu.`;
  const btn = $("timeLatest");
  if (derniere) {
    btn.hidden = false;
    btn.textContent = `Dernière en date : ${derniere.titre} (${derniere.annee})`;
    btn.onclick = () => ouvrir(derniere.id);
  } else btn.hidden = true;
}
slider.addEventListener("input", e => { stopVoyage(); voyager(e.target.value); });

let voyage = null;
const playBtn = $("playBtn");
function stopVoyage() {
  if (!voyage) return;
  clearInterval(voyage); voyage = null;
  playBtn.textContent = "Faire le voyage";
  playBtn.setAttribute("aria-pressed", "false");
}
playBtn.addEventListener("click", () => {
  if (voyage) { stopVoyage(); return; }
  if (reduit) { slider.value = FIN; voyager(FIN); return; }
  if (Number(slider.value) >= FIN) slider.value = DEBUT;
  playBtn.textContent = "Mettre en pause";
  playBtn.setAttribute("aria-pressed", "true");
  voyage = setInterval(() => {
    const v = Number(slider.value) + 1;
    slider.value = v; voyager(v);
    if (v >= FIN) stopVoyage();
  }, 260);
});
voyager(AUJOURDHUI);

// ===== Filtres =====
const filters = $("filters");
function chip(label, id, couleur) {
  const b = el("button", "chip" + (id ? "" : " all"), label);
  b.type = "button";
  b.setAttribute("aria-pressed", id ? "false" : "true");
  if (couleur) b.style.setProperty("--room", couleur);
  b.addEventListener("click", () => filtrer(id, b));
  filters.append(b);
}
chip("Toutes les salles", null);
salles.forEach(s => chip(s.court, s.id, s.couleur));

function filtrer(id, bouton) {
  filters.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c === bouton)));
  document.querySelectorAll(".salle").forEach(s => { s.hidden = !!id && s.dataset.salle !== id; });
  document.querySelectorAll(".dot").forEach(d => d.classList.toggle("is-dim", !!id && d.dataset.salle !== id));
}

// ===== Salles : une section par salle, une ligne par pièce =====
const liste = $("salles");
salles.forEach(s => {
  const sec = el("section", "salle");
  sec.dataset.salle = s.id;
  sec.dataset.c = s.couleur;
  sec.style.setProperty("--room", s.couleur);
  sec.setAttribute("aria-labelledby", "salle-" + s.id);

  const info = el("div", "salle-info");
  const h = el("h2");
  h.id = "salle-" + s.id;
  h.append(el("span", "em", s.em), document.createTextNode(s.nom));
  const passe = s.pieces.filter(p => p.annee <= AUJOURDHUI).length;
  const lead = el("p", "lead", s.intro);
  lead.append(el("br"), el("span", "salle-count", `${passe} faits historiques, ${s.pieces.length - passe} souvenirs du futur`));
  info.append(h, lead);

  const ul = el("ul", "pieces");
  toutes.filter(p => p.salle === s).forEach(p => {
    const li = el("li");
    const b = el("button", "piece" + (p.futur ? " is-futur" : ""));
    b.type = "button";
    b.dataset.piece = p.id;
    const corps = el("span");
    const h3 = el("span", "titre", p.titre);
    h3.append(el("span", "seen", "Vue"));
    corps.append(
      el("span", "tag", p.futur ? "Souvenir du futur" : "Fait historique"),
      h3,
      el("span", "qui", p.qui),
      el("span", "desc", p.desc)
    );
    corps.querySelectorAll(".tag, .qui, .desc").forEach(n => n.style.display = n.classList.contains("desc") ? "" : "block");
    b.append(el("span", "yr", p.annee), corps);
    b.addEventListener("click", () => ouvrir(p.id));
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty("--mx", (e.clientX - r.left) + "px");
      b.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
    li.append(b);
    ul.append(li);
  });

  sec.append(info, ul);
  liste.append(sec);
});

// ===== Fiche d'une pièce =====
const modal = $("modal");
let courante = 0;
let enVisite = false;

function ouvrir(id, visite = false) {
  enVisite = visite || enVisite;
  courante = id;
  const p = toutes[id];
  modal.style.setProperty("--room", p.salle.couleur);
  modal.classList.toggle("is-futur", p.futur);
  $("modalRoom").textContent = `${p.salle.icone} ${p.salle.nom}`;
  $("modalTag").textContent = p.futur ? "Souvenir du futur" : "Fait historique";
  $("modalYear").textContent = p.annee;
  ecrireMots($("modalTitle"), p.titre);
  $("modalQui").textContent = p.qui;
  ecrireMots($("modalDesc"), p.desc);
  $("modalStep").textContent = (enVisite ? "Visite guidée, pièce " : "Pièce ") + (id + 1) + " sur " + toutes.length;
  $("prevBtn").disabled = id === 0;
  $("nextBtn").textContent = id === toutes.length - 1 ? "Terminer la visite" : "Pièce suivante";
  arreterLecture();
  marquerVue(id);
  // la frise suit la visite
  stopVoyage(); slider.value = p.annee; voyager(p.annee);
  if (!modal.open) modal.showModal();
}

function fermer() { arreterLecture(); modal.close(); }
modal.addEventListener("close", () => {
  enVisite = false;
  const carte = document.querySelector(`.piece[data-piece="${courante}"]`);
  if (carte) carte.focus();
});

function marquerVue(id) {
  vues.add(id);
  $("vuCount").textContent = vues.size;
  const carte = document.querySelector(`.piece[data-piece="${id}"]`);
  if (carte) carte.classList.add("is-seen", "in");
}

$("closeBtn").addEventListener("click", fermer);
$("prevBtn").addEventListener("click", () => { if (courante > 0) ouvrir(courante - 1); });
$("nextBtn").addEventListener("click", () => {
  if (courante < toutes.length - 1) ouvrir(courante + 1); else fermer();
});
modal.addEventListener("click", e => { if (e.target === modal) fermer(); });
modal.addEventListener("keydown", e => {
  if (e.key === "ArrowRight" && courante < toutes.length - 1) ouvrir(courante + 1);
  if (e.key === "ArrowLeft" && courante > 0) ouvrir(courante - 1);
});

// ===== Visite guidée : de 2006 à 2046, à son rythme =====
$("tourBtn").addEventListener("click", () => ouvrir(0, true));

// ===== Lecture à voix haute, avec une vraie voix française =====
const speakBtn = $("speakBtn");
const voiceSelect = $("voiceSelect");
let voixFr = [];
let voixChoisie = null;

// Les voix « naturelles » (Edge, Windows 11) et Google sont bien plus fluides.
function scoreVoix(v) {
  const lang = v.lang.replace("_", "-").toLowerCase();
  let s = 0;
  if (/natural|neural|online|premium|enhanced/i.test(v.name)) s += 8;
  if (/google/i.test(v.name)) s += 6;
  if (lang === "fr-fr") s += 3;
  if (/denise|vivienne|eloise|henri|remy|hortense|julie|paul|amelie|thomas|audrey/i.test(v.name)) s += 1;
  return s;
}

function chargerVoix() {
  voixFr = speechSynthesis.getVoices()
    .filter(v => /^fr([-_]|$)/i.test(v.lang))
    .sort((a, b) => scoreVoix(b) - scoreVoix(a));

  let memo = null;
  try { memo = localStorage.getItem("musee-voix"); } catch (e) {}
  voixChoisie = voixFr.find(v => v.name === memo) || voixFr[0] || null;

  voiceSelect.innerHTML = "";
  voixFr.forEach(v => {
    const o = el("option", null, v.name.replace(/^Microsoft |^Google /, "").replace(/ - French.*$| \(French.*\)$/i, "") + (v.lang.includes("CA") ? " (Québec)" : v.lang.includes("BE") ? " (Belgique)" : v.lang.includes("CH") ? " (Suisse)" : ""));
    o.value = v.name;
    if (v === voixChoisie) o.selected = true;
    voiceSelect.append(o);
  });
  $("voicePick").hidden = voixFr.length < 2;
  if (voixFr.length) $("voiceNote").hidden = true;
}

voiceSelect.addEventListener("change", () => {
  voixChoisie = voixFr.find(v => v.name === voiceSelect.value) || voixChoisie;
  try { localStorage.setItem("musee-voix", voixChoisie.name); } catch (e) {}
  arreterLecture();
});

if ("speechSynthesis" in window) {
  $("voiceRow").hidden = false;
  chargerVoix();
  speechSynthesis.addEventListener("voiceschanged", chargerVoix); // Chrome charge les voix en différé
  // Certains navigateurs ne préviennent jamais : on revérifie pendant quelques secondes.
  let essais = 0;
  const attente = setInterval(() => {
    chargerVoix();
    if (voixFr.length || ++essais > 12) clearInterval(attente);
  }, 250);

  speakBtn.addEventListener("click", () => {
    if (lectureEnCours) { arreterLecture(); return; }
    if (!voixChoisie) chargerVoix();
    if (!voixChoisie) { $("voiceNote").hidden = false; return; }
    lireFiche(toutes[courante]);
  });
}

// ===== Surligneur qui suit la voix =====
// Chaque mot devient un <span> qui connaît sa position dans le texte.
function ecrireMots(node, texte) {
  node.textContent = "";
  node.dataset.texte = texte;
  const re = /\S+/g;
  let m, dernier = 0;
  while ((m = re.exec(texte))) {
    if (m.index > dernier) node.append(document.createTextNode(texte.slice(dernier, m.index)));
    const s = el("span", "mot", m[0]);
    s.dataset.debut = m.index;
    node.append(s);
    dernier = m.index + m[0].length;
  }
}

function surligner(node, position) {
  let actif = null;
  node.querySelectorAll(".mot").forEach(s => {
    const debut = Number(s.dataset.debut);
    if (debut <= position) actif = s;
    s.classList.toggle("is-lu", debut < position);
    s.classList.remove("is-on");
  });
  const fini = position >= (node.dataset.texte || "").length;
  if (actif && !fini) { actif.classList.add("is-on"); actif.classList.remove("is-lu"); }
  else if (actif) actif.classList.add("is-lu");
}

// Lecture façon audioguide : l'année, une pause, le titre, une pause plus longue,
// puis la description phrase par phrase, avec le surligneur jaune mot à mot.
let lectureEnCours = null;

function lireFiche(p) {
  arreterLecture();
  const desc = p.desc;
  const phrases = [];
  const re = /[^.!?]+[.!?]*/g;
  let m;
  while ((m = re.exec(desc))) {
    const brut = m[0];
    const texte = brut.trim();
    if (texte) phrases.push({ texte, base: m.index + brut.indexOf(texte) });
  }
  const etapes = [
    { texte: `En ${p.annee}.`, cible: "modalYear", bloc: true, pause: 450, vitesse: 0.9 },
    { texte: p.titre + ".", cible: "modalTitle", base: 0, pause: 800, vitesse: 0.88, ton: 1.05 },
    ...phrases.map((ph, i) => ({ texte: ph.texte, cible: "modalDesc", base: ph.base, pause: i === phrases.length - 1 ? 0 : 380, vitesse: 0.96 }))
  ];
  const jeton = {};
  lectureEnCours = jeton;
  speakBtn.textContent = "Arrêter la lecture";
  modal.classList.add("is-lecture");
  speechSynthesis.cancel();

  const suivante = i => {
    clearInterval(jeton.estimation);
    $("modalYear").classList.remove("is-reading");
    if (lectureEnCours !== jeton) return;
    if (i >= etapes.length) { arreterLecture(); return; }
    const e = etapes[i];
    const cible = $(e.cible);
    const u = new SpeechSynthesisUtterance(e.texte);
    u.voice = voixChoisie;
    u.lang = voixChoisie.lang;
    u.rate = e.vitesse;
    u.pitch = e.ton || 1;

    if (e.bloc) {
      cible.classList.add("is-reading");
    } else {
      // Fin de phrase précédente : tout ce qui précède est « lu »
      surligner(cible, e.base);
      let boundaryRecu = false;
      u.onboundary = ev => {
        if (ev.name && ev.name !== "word") return;
        boundaryRecu = true;
        clearInterval(jeton.estimation);
        surligner(cible, e.base + ev.charIndex);
      };
      // Certaines voix (Google) ne donnent pas la position des mots : on l'estime.
      u.onstart = () => {
        const debut = performance.now();
        const caracteresParSeconde = 14.5 * e.vitesse;
        jeton.estimation = setInterval(() => {
          if (boundaryRecu) { clearInterval(jeton.estimation); return; }
          const pos = Math.min(e.texte.length - 1, (performance.now() - debut) / 1000 * caracteresParSeconde);
          surligner(cible, e.base + pos);
        }, 80);
      };
    }
    u.onend = () => {
      clearInterval(jeton.estimation);
      if (!e.bloc) surligner(cible, e.base + e.texte.length + 1);
      jeton.timer = setTimeout(() => suivante(i + 1), e.pause);
    };
    u.onerror = ev => { if (ev.error !== "interrupted" && ev.error !== "canceled") arreterLecture(); };
    speechSynthesis.speak(u);
  };
  suivante(0);
}

function arreterLecture() {
  if (lectureEnCours) { clearTimeout(lectureEnCours.timer); clearInterval(lectureEnCours.estimation); }
  modal.classList.remove("is-lecture");
  document.querySelectorAll(".mot").forEach(s => s.classList.remove("is-on", "is-lu"));
  lectureEnCours = null;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  document.querySelectorAll(".is-reading").forEach(n => n.classList.remove("is-reading"));
  speakBtn.textContent = "Écouter la description";
}

// ===== Taille du texte =====
const sizeBtn = $("textSizeBtn");
function appliquerTaille(grand) {
  document.documentElement.classList.toggle("large-text", grand);
  sizeBtn.setAttribute("aria-pressed", String(grand));
  sizeBtn.title = grand ? "Taille de texte normale" : "Agrandir le texte";
}
try { appliquerTaille(localStorage.getItem("musee-texte") === "grand"); } catch (e) {}
sizeBtn.addEventListener("click", () => {
  const grand = !document.documentElement.classList.contains("large-text");
  appliquerTaille(grand);
  try { localStorage.setItem("musee-texte", grand ? "grand" : "normal"); } catch (e) {}
});

// Sur petit écran, la frise défile : on la centre sur aujourd'hui.
const rulerWrap = document.querySelector(".ruler-wrap");
if ($("ruler").offsetWidth > rulerWrap.clientWidth - 31) {
  rulerWrap.scrollLeft = (rulerWrap.scrollWidth - rulerWrap.clientWidth) / 2;
}

// ===== Apparition au défilement =====
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll(".piece").forEach((p, i) => setTimeout(() => p.classList.add("in"), i * 140));
  io.unobserve(e.target);
}), { threshold: .12 });
document.querySelectorAll(".salle, .frise").forEach(s => io.observe(s));
// Une pièce filtrée puis affichée doit rester visible
filters.addEventListener("click", () => requestAnimationFrame(() =>
  document.querySelectorAll(".salle:not([hidden]) .piece").forEach(p => {
    const r = p.getBoundingClientRect();
    if (r.top < innerHeight) p.classList.add("in");
  })));

// ===== Compteurs =====
const co = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  co.unobserve(e.target);
  const n = +e.target.dataset.n;
  if (reduit) { e.target.textContent = n; return; }
  let t0;
  const step = t => {
    t0 ??= t;
    const k = Math.min((t - t0) / 1600, 1);
    e.target.textContent = Math.round(n * (1 - Math.pow(1 - k, 4)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}), { threshold: .6 });
document.querySelectorAll("[data-n]").forEach(n => co.observe(n));

// ===== Mode clair / sombre =====
let majTheme3D = () => {};
const themeBtn = $("themeBtn");
function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const clair = theme === "light";
  const label = clair ? "Passer en mode sombre" : "Passer en mode clair";
  themeBtn.setAttribute("aria-label", label);
  themeBtn.title = label;
  majTheme3D(clair);
}
themeBtn.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  appliquerTheme(theme);
  try { localStorage.setItem("musee-theme", theme); } catch (e) {}
});

// ===== Scène 3D (la couleur suit la salle visible, l'or pour la machine à voyager) =====
if (window.THREE) {
  const cv = $("gl");
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(50, 1, .1, 100); cam.position.z = 6;
  const key = new THREE.PointLight(0x7fb4ff, 2.2, 30); key.position.set(3, 3, 4); scene.add(key);
  const rim = new THREE.PointLight(0xe6c35c, 1.6, 30); rim.position.set(-4, -2, 3); scene.add(rim);
  scene.add(new THREE.AmbientLight(0x223355, .6));

  const obj = new THREE.Group(); scene.add(obj);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), new THREE.MeshStandardMaterial({ color: 0x10182c, metalness: 1, roughness: .18, transparent: true }));
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 1), new THREE.MeshBasicMaterial({ color: 0x7fb4ff, wireframe: true, transparent: true, opacity: .35 }));
  obj.add(core, cage);
  const rings = [0, 1, 2].map(i => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(1.9 + i * .45, .012, 8, 160), new THREE.MeshBasicMaterial({ color: i == 1 ? 0xe6c35c : 0xeae8e1, transparent: true, opacity: .7 }));
    r.rotation.set(i * 1.1, i * .7, 0); obj.add(r); return r;
  });
  const N = 1400, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = 4 + Math.random() * 14, a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(b) * Math.cos(a); pos[i * 3 + 1] = r * Math.sin(b) * Math.sin(a); pos[i * 3 + 2] = r * Math.cos(b) - 4;
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xeae8e1, size: .025, transparent: true, opacity: .7 }));
  scene.add(dust);

  const size = () => {
    const w = innerWidth, h = innerHeight;
    R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    obj.position.x = w > 860 ? 2.2 : 0; obj.scale.setScalar(w > 860 ? 1 : .8);
  };
  addEventListener("resize", size); size();

  let mx = 0, my = 0, sc = 0;
  addEventListener("pointermove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  const target = new THREE.Color(0x7fb4ff), cur = new THREE.Color(0x7fb4ff);
  const zones = [frise, ...document.querySelectorAll(".salle")];
  frise.dataset.c = "#e6c35c";
  // Couleurs de la scène selon le thème
  majTheme3D = clair => {
    dust.material.color.set(clair ? 0x151926 : 0xeae8e1);
    dust.material.opacity = clair ? .45 : .7;
    rings.forEach((r, i) => r.material.color.set(i == 1 ? (clair ? 0xb8901f : 0xe6c35c) : (clair ? 0x151926 : 0xeae8e1)));
    core.material.color.set(clair ? 0x2a3146 : 0x10182c);
    core.material.roughness = clair ? .3 : .18;
    // opacité de base de chaque pièce de l'objet (la disparition dans les salles part de là)
    opacites.forEach(o => {
      o[1] = o[0] === cage.material ? (clair ? .5 : .35) : o[0] === core.material ? 1 : (clair ? .45 : .7);
    });
  };

  const clock = new THREE.Clock();
  const zoneSalles = $("salles");
  const salleHead = document.querySelector(".salles-head");
  const opacites = [core, cage, ...rings].map(m => [m.material, m.material.opacity]);
  let presence = 1;   // 1 = objet visible, 0 = disparu
  majTheme3D(document.documentElement.dataset.theme === "light");
  let nf = 0;
  const frame = () => {
    // Pendant « Casser le site », le fond 3D ne se redessine qu'une image sur trois pour garder la démolition fluide
    if (document.documentElement.classList.contains("cb-on") && (nf++ % 3)) { requestAnimationFrame(frame); return; }
    const t = clock.getElapsedTime();
    sc += (scrollY - sc) * .06;
    const h = document.body.scrollHeight - innerHeight || 1, p = sc / h;
    let c = modal.open ? toutes[courante].salle.couleur : "#7fb4ff";
    if (!modal.open) zones.forEach(s => {
      if (s.hidden) return;
      const r = s.getBoundingClientRect();
      if (r.top < innerHeight * .55 && r.bottom > innerHeight * .3) c = s.dataset.c;
    });
    target.set(c); cur.lerp(target, .04);
    cage.material.color.copy(cur); key.color.copy(cur);
    document.documentElement.style.setProperty("--accent", "#" + cur.getHexString());
    const k = reduit ? 0 : 1;
    // La machine à voyager fait tourner la scène avec les années
    const an = (Number(slider.value) - DEBUT) / (FIN - DEBUT);
    core.rotation.y = t * .15 * k + an * 3; cage.rotation.y = -t * .1 * k - an * 2; cage.rotation.x = t * .07 * k;
    rings.forEach((r, i) => { r.rotation.x += .0016 * (i + 1) * k; r.rotation.y += .0011 * (i + 2) * k; });
    // L'objet s'efface pendant la visite des salles, puis revient à la sortie du musée
    const a = salleHead.getBoundingClientRect(), z = zoneSalles.getBoundingClientRect();
    const dansSalles = a.top < innerHeight * .6 && z.bottom > innerHeight * .4;
    presence += ((dansSalles ? 0 : 1) - presence) * (reduit ? 1 : .06);
    obj.visible = presence > .01;
    opacites.forEach(([m, o]) => { m.opacity = o * presence; });
    const base = innerWidth > 860 ? 1 : .8;
    obj.scale.setScalar(base * (.4 + .6 * presence));

    obj.rotation.y = p * 8 + mx * .8; obj.rotation.x = my * .5 + p * 2;
    obj.position.y = Math.sin(t * .6) * .12 * k - p * 1.2;
    core.scale.setScalar(1 + Math.sin(p * Math.PI) * .35);
    dust.rotation.y = t * .01 * k + p * 1.5;
    cam.position.x += (mx * .6 - cam.position.x) * .05; cam.position.y += (-my * .4 - cam.position.y) * .05; cam.lookAt(0, 0, 0);
    R.render(scene, cam);
    requestAnimationFrame(frame);
  };
  frame();
}

appliquerTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");

// ===== Entrée en scène =====
const entree = () => setTimeout(() => {
  $("curtain").classList.add("go");
  setTimeout(() => document.body.classList.add("go-in"), reduit ? 0 : 900);
}, reduit ? 0 : 900);
if (document.readyState === "complete") entree(); else addEventListener("load", entree);
// Si une police ou la 3D tarde, le rideau s'ouvre quand même
setTimeout(() => { $("curtain").classList.add("go"); document.body.classList.add("go-in"); }, 4000);
