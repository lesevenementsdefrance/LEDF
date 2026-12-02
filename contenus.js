// Contenus d'exemple pour la maquette. Personnes et structures fictives :
// plus tard, ces données viendront de Supabase (table des contenus média).
const CONTENUS = [
  {
    slug: "fanfare-des-garrigues",
    ecoute: "32 min",
    format: "Portrait",
    titre: "« Une fanfare, c'est une famille qui fait du bruit »",
    qui: "Camille R., présidente de la Fanfare des Garrigues (exemple)",
    lieu: "Uzès (30)",
    extrait: "Partie de six copains dans un garage, la fanfare joue aujourd'hui dans tous les villages du Gard. Camille raconte les débuts, les galères et les fous rires.",
    date: "2026-11-06",
    lecture: "6 min",
    initiales: "CR",
    visuel: "v1",
  },
  {
    slug: "guide-village-perche",
    ecoute: "36 min",
    format: "Interview",
    titre: "« Je fais visiter mon village comme on ouvre sa maison »",
    qui: "Nadia K., guide conférencière à l'office de tourisme (exemple)",
    lieu: "Gordes (84)",
    extrait: "Ruelles en calade, bories, lavoir oublié : Nadia raconte comment elle fait découvrir le patrimoine aux visiteurs comme aux habitants, et pourquoi le tourisme doit aussi profiter au village.",
    date: "2026-11-09",
    lecture: "6 min",
    initiales: "NK",
    visuel: "v6",
  },
  {
    slug: "cine-plein-air-luberon",
    ecoute: "45 min",
    format: "Interview",
    titre: "Projeter des films sous les étoiles, un village après l'autre",
    qui: "Malik B., fondateur de Ciné Plein Air Luberon (exemple)",
    lieu: "Apt (84)",
    extrait: "Un camion, un écran gonflable et 40 villages par été. Malik nous parle de ce qu'un film change dans une place de village quand tout le monde vient avec sa chaise.",
    date: "2026-10-30",
    lecture: "8 min",
    initiales: "MB",
    visuel: "v2",
  },
  {
    slug: "jardin-partage-nimes",
    ecoute: "24 min",
    format: "Témoignage",
    titre: "« J'avais 72 ans quand j'ai planté ma première tomate ici »",
    qui: "Odette L., bénévole au Jardin des Possibles (exemple)",
    lieu: "Nîmes (30)",
    extrait: "Arrivée par hasard un mardi matin, Odette n'est jamais repartie. Elle partage ce que le jardin lui a apporté, et ce qu'elle transmet aux enfants du quartier.",
    date: "2026-10-23",
    lecture: "4 min",
    initiales: "OL",
    visuel: "v3",
  },
  {
    slug: "theatre-ados-cavaillon",
    ecoute: "29 min",
    format: "Portrait",
    titre: "Monter sur scène à 14 ans : la troupe qui rend les ados confiants",
    qui: "Sarah M., metteuse en scène, Compagnie Les Tréteaux (exemple)",
    lieu: "Cavaillon (84)",
    extrait: "Chaque année, une quinzaine d'adolescents écrivent et jouent leur propre pièce. Sarah raconte comment le théâtre aide à prendre la parole.",
    date: "2026-10-16",
    lecture: "5 min",
    initiales: "SM",
    visuel: "v4",
  },
  {
    slug: "brocante-solidaire",
    ecoute: "38 min",
    format: "Interview",
    titre: "La brocante qui finance les vacances des enfants du quartier",
    qui: "Jean-Pierre D., trésorier du Comité des fêtes (exemple)",
    lieu: "Orange (84)",
    extrait: "300 exposants, 4 000 visiteurs, et chaque euro reversé. Jean-Pierre ouvre les coulisses d'une journée préparée pendant six mois.",
    date: "2026-10-09",
    lecture: "7 min",
    initiales: "JD",
    visuel: "v5",
  },
];

const PODCASTS = [
  {
    titre: "Ép. 3 · Faire vivre un festival quand on est 12 bénévoles",
    invite: "avec Léa, festival Les Nuits Vertes (exemple)",
    duree: "34 min",
    date: "2026-11-03",
    initiales: "03",
    visuel: "v6",
  },
  {
    titre: "Ép. 2 · De la salle des fêtes au Zénith : itinéraire d'un régisseur",
    invite: "avec Thomas, régisseur son (exemple)",
    duree: "41 min",
    date: "2026-10-20",
    initiales: "02",
    visuel: "v2",
  },
];

function dateFr(iso) {
  return new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

function carteHTML(c) {
  return `
    <li class="card">
      <a href="article.html?a=${c.slug}">
        <div class="card-visual studio ${c.visuel}" aria-hidden="true">
          ${studioSVG(c.initiales)}
          <span class="card-format">${c.format}</span>
          <span class="rec-badge"><i></i>Podcast · ${c.ecoute}</span>
        </div>
        <div class="card-body">
          <span class="kicker">${c.lieu}</span>
          <h3 class="card-title">${c.titre}</h3>
          <p class="card-who">${c.qui}</p>
          <p class="card-excerpt">${c.extrait}</p>
          <span class="card-meta">${dateFr(c.date)} · ${c.lecture} de lecture</span>
        </div>
      </a>
    </li>`;
}

const PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 2.5v11l9-5.5z"/></svg>';
const PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 2.5h3v11H4zm5 0h3v11H9z"/></svg>';

function episodeHTML(p) {
  return `
    <li class="episode">
      <img class="episode-cover" src="podcast-impulsion.png" alt="" width="1151" height="757" loading="lazy" decoding="async">
      <div class="episode-info">
        <p class="episode-title">${p.titre}</p>
        <p class="episode-meta">${p.invite} · ${p.duree}</p>
        <div class="player">
          <button class="play" type="button" aria-label="Écouter (aperçu)" aria-pressed="false">${PLAY}</button>
          <div class="bar"><span></span></div>
        </div>
      </div>
    </li>`;
}

// Lecteur factice : la barre avance, juste pour montrer l'emplacement du vrai lecteur.
function activerLecteurs(root) {
  root.querySelectorAll(".episode").forEach((ep) => {
    const btn = ep.querySelector(".play");
    const bar = ep.querySelector(".bar span");
    if (!btn || !bar) return;
    let timer = null;
    let pct = 0;
    btn.addEventListener("click", () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
        btn.innerHTML = PLAY;
        btn.setAttribute("aria-pressed", "false");
        return;
      }
      btn.innerHTML = PAUSE;
      btn.setAttribute("aria-pressed", "true");
      timer = setInterval(() => {
        pct = (pct + 0.5) % 100;
        bar.style.width = pct + "%";
      }, 250);
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Version compacte pour la colonne de droite de l'accueil.
function carteMiniHTML(c) {
  return `
    <li>
      <a class="side-card" href="article.html?a=${c.slug}">
        <div class="side-visual studio ${c.visuel}" aria-hidden="true">${studioSVG(c.initiales)}<span class="rec-dot"></span></div>
        <div>
          <span class="kicker">${c.format} · ${c.lieu}</span>
          <h3 class="side-title">${c.titre}</h3>
          <p class="card-who">${c.qui}</p>
        </div>
      </a>
    </li>`;
}

// Visuel « enregistré en studio » : micro, casque, ondes sonores et initiales de l'invité.
function studioSVG(initiales) {
  const ondes = [10, 22, 34, 18, 40, 26, 14, 30, 20, 36, 12, 24]
    .map((h, i) => `<rect x="${8 + i * 4.2}" y="${50 - h / 2}" width="2.2" height="${h}" rx="1.1"/>`).join("");
  const ondesD = [24, 12, 36, 20, 30, 14, 40, 18, 34, 22, 10, 26]
    .map((h, i) => `<rect x="${103 + i * 4.2}" y="${50 - h / 2}" width="2.2" height="${h}" rx="1.1"/>`).join("");
  return `
    <svg class="studio-art" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
      <g fill="#fff" opacity="0.28">${ondes}${ondesD}</g>
      <path d="M58 46a22 22 0 0 1 44 0" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="3"/>
      <rect x="53" y="42" width="8" height="14" rx="3" fill="#fff" fill-opacity="0.55"/>
      <rect x="99" y="42" width="8" height="14" rx="3" fill="#fff" fill-opacity="0.55"/>
      <rect x="70" y="22" width="20" height="36" rx="10" fill="#1a1a1a"/>
      <g stroke="#555" stroke-width="1"><path d="M72 30h16M71 36h18M71 42h18M71 48h18"/></g>
      <path d="M65 48a15 15 0 0 0 30 0" fill="none" stroke="#1a1a1a" stroke-width="3"/>
      <path d="M80 63v20M68 86h24" stroke="#1a1a1a" stroke-width="3.5" stroke-linecap="round"/>
      <text x="148" y="92" text-anchor="end" font-size="11" font-weight="700" fill="#fff" fill-opacity="0.9">${initiales}</text>
    </svg>`;
}

// Publicités d'exemple : annonceurs fictifs, pour montrer les emplacements rémunérés.
// Plus tard : régie locale (annonceurs du coin) ou réseau publicitaire, après consentement cookies.
const PUBS = {
  banniere: {
    annonceur: "Domaine des Trois Collines (exemple)",
    titre: "Dégustation au caveau tous les samedis",
    texte: "Vins du Luberon, visite des chais et planche du terroir. Réservation conseillée.",
    cta: "Réserver",
    visuel: "v5",
    icone: "🍷",
  },
  native: {
    annonceur: "Vélos du Ventoux (exemple)",
    titre: "Louez un vélo électrique pour vos balades du week-end",
    texte: "Livraison à votre hébergement, casques et itinéraires fournis. -10 % avec le code SORTIES.",
    cta: "Voir les offres",
    visuel: "v3",
    icone: "🚲",
  },
  sponsor: {
    annonceur: "Crédit Mutualiste du Gard (exemple)",
    texte: "partenaire des associations locales",
  },
};

const PUB_LABEL = '<span class="ad-label">Publicité</span>';

function pubBanniereHTML(p = PUBS.banniere) {
  return `
    <aside class="ad ad-banner" aria-label="Publicité">
      ${PUB_LABEL}
      <a class="ad-inner" href="#" onclick="return false">
        <span class="ad-visual ${p.visuel}" aria-hidden="true">${p.icone}</span>
        <span class="ad-text">
          <strong>${p.titre}</strong>
          <span>${p.texte}</span>
          <small>${p.annonceur}</small>
        </span>
        <span class="ad-cta">${p.cta}</span>
      </a>
    </aside>`;
}

function pubCarreHTML(p = PUBS.native) {
  const lien = p.lien
    ? `href="${p.lien}" target="_blank" rel="noopener sponsored"`
    : `href="#" onclick="return false"`;
  return `
    <aside class="ad ad-square" aria-label="Publicité">
      ${PUB_LABEL}
      <a class="ad-inner" ${lien}>
        <span class="ad-visual ${p.visuel}" aria-hidden="true">${p.icone}</span>
        <strong>${p.titre}</strong>
        <span>${p.texte}</span>
        <small>${p.annonceur}</small>
        <span class="ad-cta">${p.cta}</span>
      </a>
    </aside>`;
}

// Rubrique média pas encore lancée : on annonce les formats, sans faux contenus.
const FORMATS_A_VENIR = [
  {
    visuel: "v1",
    format: "Portraits",
    titre: "Celles et ceux qui organisent, près de chez vous",
    texte: "Présidents d'association, bénévoles, artistes, guides : leur parcours, leurs galères et leurs fiertés.",
  },
  {
    visuel: "v6",
    format: "Interviews",
    titre: "Les coulisses d'un festival, d'un musée, d'un marché",
    texte: "Comment on monte un événement, qui le porte, et ce que ça change pour un village ou un quartier.",
  },
  {
    visuel: "v4",
    format: "Témoignages",
    titre: "Vos souvenirs et vos projets, racontés par vous",
    texte: "Une fête de village, un premier concert, une rencontre : on publie les histoires que vous nous confiez.",
  },
];

function bientotCarteHTML(f) {
  return `
    <li class="card soon-card">
      <div class="card-visual studio ${f.visuel}" aria-hidden="true">
        ${studioSVG("")}
        <span class="card-format">${f.format}</span>
        <span class="soon-tag soon-tag-card">Bientôt</span>
      </div>
      <div class="card-body">
        <span class="kicker">${f.format}</span>
        <h3 class="card-title">${f.titre}</h3>
        <p class="card-excerpt">${f.texte}</p>
        <span class="soon-bar" aria-hidden="true"></span>
      </div>
    </li>`;
}

function podcastBientotHTML() {
  const barres = Array.from({ length: 28 }, (_, i) => `<span style="--i:${i}"></span>`).join("");
  return `
    <div class="pod-soon">
      <div class="pod-eq" aria-hidden="true">${barres}</div>
      <div class="pod-soon-body">
        <p class="pod-soon-title">Premiers épisodes en préparation</p>
        <p>Des rencontres d'une demi-heure avec celles et ceux qui font vivre le tourisme, la culture et les loisirs près de chez vous.</p>
        <p class="pod-soon-where">Bientôt sur Spotify, Apple Podcasts, Deezer et YouTube.</p>
      </div>
      <a class="btn btn-light" href="partager.html">Je veux être invité</a>
    </div>`;
}

// Carte sponsorisée glissée dans la liste des articles (même format que les articles).
function pubCarteHTML(p = PUBS.native) {
  return `
    <li class="card ad-card">
      <a href="#" onclick="return false">
        <div class="card-visual ${p.visuel}" aria-hidden="true">
          <span class="card-format">Sponsorisé</span><span class="ad-icon">${p.icone}</span>
        </div>
        <div class="card-body">
          <span class="kicker">Contenu sponsorisé</span>
          <h3 class="card-title">${p.titre}</h3>
          <p class="card-who">${p.annonceur}</p>
          <p class="card-excerpt">${p.texte}</p>
          <span class="card-meta">${p.cta} →</span>
        </div>
      </a>
    </li>`;
}

function sponsorHTML(p = PUBS.sponsor) {
  return `<p class="ad-sponsor"><span class="ad-label">Partenaire</span> Nos podcasts sont soutenus par <strong>${p.annonceur}</strong>, ${p.texte}.</p>`;
}

const ANNONCEUR_HTML = `
  <div class="ad-advertise">
    <p><strong>Votre commerce ici ?</strong> Touchez les habitants qui sortent près de chez vous : bannières, articles sponsorisés, parrainage de podcast.</p>
    <a class="btn btn-outline" href="partager.html">Devenir annonceur</a>
  </div>`;
