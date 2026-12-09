// Articles publiés sur le site.
//
// Pour publier un article, ajoutez un objet en tête de la liste ARTICLES
// (le plus récent en premier). Il apparaît alors sur articles.html et se lit sur
// article.html?a=<slug>. Tant que la liste est vide, la page Articles annonce
// les premiers articles « bientôt » et article.html renvoie vers la liste.
//
// Format d'un article :
// {
//   slug: "fete-du-village-2027",          // identifiant dans l'adresse : minuscules, chiffres, tirets
//   titre: "Titre de l'article",
//   chapo: "Une ou deux phrases d'introduction, affichées en gras et sur la carte.",
//   rubrique: "Portrait",                   // Portrait, Interview, Témoignage, Reportage…
//   lieu: "Uzès (30)",                      // facultatif
//   auteur: "Prénom N.",                    // facultatif
//   date: "2027-01-15",                     // AAAA-MM-JJ
//   lecture: "5 min",                       // facultatif
//   visuel: "v1",                           // couleur du bandeau si pas de photo : v1 à v6
//   photo: {                                // facultatif : image dans le dossier images/articles/
//     src: "images/articles/mon-image.jpg",
//     alt: "Description de l'image pour les personnes qui ne la voient pas",
//     legende: "Légende et crédit, ex. « Photo : Prénom N. »",
//     partage: "images/articles/mon-image-partage.jpg", // facultatif : version 1200 × 630 pour Facebook, WhatsApp…
//   },
//   corps: [                                // le texte, bloc par bloc
//     { type: "p", texte: "Un paragraphe." },
//     { type: "h2", texte: "Un intertitre" },
//     { type: "citation", texte: "Une phrase à mettre en avant." },
//   ],
//   sources: [                              // facultatif : liens affichés en fin d'article
//     { nom: "Ville d'Avignon", url: "https://www.avignon.fr/" },
//   ],
// }
//
// Le texte est affiché tel quel (pas de HTML) : les caractères < > & sont sans danger.
// Les images placées dans le dossier images/ sont déployées automatiquement (deploy.yml).
//
// Après chaque ajout ou modification d'article, lancez : node outils/generer-articles.js
// Il crée la page articles/<slug>.html (lue par Facebook, WhatsApp, Google) et met à jour sitemap.xml.
// La vérification automatique de GitHub refuse une PR dont les pages ne sont pas à jour.

const ARTICLES = [
  {
    slug: "noel-avignon-2026",
    titre: "Noël à Avignon : le marché retrouve la place de l’Horloge",
    chapo: "Chalets au pied de l’Hôtel de Ville, sculptures de glace face au Palais des Papes, crèche géante aux Célestins et grande parade le 19 décembre : notre guide pour profiter des fêtes à Avignon jusqu’au 3 janvier.",
    rubrique: "Sorties",
    lieu: "Avignon (84)",
    auteur: "Les Événements de France",
    date: "2026-12-09",
    lecture: "4 min",
    visuel: "v1",
    photo: {
      src: "images/articles/noel-avignon-2026.jpg",
      alt: "Un grand sapin illuminé de boules rouges et dorées, la nuit, devant la façade du Palais des Papes à Avignon.",
      legende: "Le grand sapin de la place du Palais, face au Palais des Papes. Photo : Les Événements de France.",
      partage: "images/articles/noel-avignon-2026-partage.jpg",
    },
    corps: [
      { type: "p", texte: "Il suffit de lever les yeux vers la façade du Palais des Papes pour comprendre que les fêtes ont commencé : un immense sapin illuminé y veille sur la place du Palais. Depuis le 28 novembre, Avignon a allumé ses illuminations et déroule un programme de Noël qui court jusqu’au 3 janvier 2027, du centre historique jusqu’à Montfavet." },

      { type: "h2", texte: "Le marché de Noël, de retour place de l’Horloge" },
      { type: "p", texte: "C’était l’une des attentes des Avignonnais : après plusieurs années ailleurs, le marché de Noël a retrouvé son emplacement historique, entre l’Hôtel de Ville et l’Opéra. Plus de trente-cinq chalets en bois y réunissent artisans, commerçants et producteurs : décorations, jouets en bois, verre soufflé, bijoux et gourmandises de saison, avec un espace pour se restaurer sur place." },
      { type: "p", texte: "Les familles y trouveront aussi le chalet du Père Noël, ouvert les mercredis, samedis et dimanches et tous les jours pendant les vacances scolaires, pour la traditionnelle photo souvenir. Côté adultes, un espace est consacré aux vins des Côtes du Rhône, avec chaque jour des vignerons pour présenter leurs cuvées. À consommer avec modération." },
      { type: "citation", texte: "Marché de Noël, place de l’Horloge : jusqu’au 2 janvier, de 11 h à 20 h du dimanche au jeudi, jusqu’à 21 h le vendredi et le samedi. Entrée libre." },

      { type: "h2", texte: "Un Palais des Glaces face au Palais des Papes" },
      { type: "p", texte: "C’est la nouveauté de cette édition : un musée éphémère de sculptures de glace, installé sur la place du Palais jusqu’au 3 janvier. Une vingtaine d’œuvres, inspirées notamment des lieux emblématiques de la ville, y sont conservées à -10 °C : bonnet et gants sont vivement conseillés." },
      { type: "p", texte: "Ouvert de 10 h à 20 h du dimanche au jeudi et jusqu’à 22 h le vendredi et le samedi (10 h – 21 h 30 pendant les vacances). Entrée 8 €, 5 € pour les 3-11 ans, gratuite pour les moins de 3 ans. Les Avignonnais bénéficient d’un demi-tarif sur justificatif. Réservation sur avignonenfete.fr." },

      { type: "h2", texte: "Santons, crèches et traditions provençales" },
      { type: "p", texte: "Impossible de parler de Noël en Provence sans santons. L’église des Célestins, place des Corps-Saints, accueille comme chaque année le marché des santonniers et une grande crèche provençale de plus de 600 personnages, en accès libre jusqu’au 31 décembre (fermé le 25)." },
      { type: "p", texte: "Pour aller plus loin, le Palais du Roure présente sa crèche et une table calendale dressée avec les treize desserts, jusqu’au 17 janvier. Les musées et bibliothèques de la ville proposent eux aussi visites et ateliers autour des traditions de Noël, souvent gratuits pour les familles." },

      { type: "h2", texte: "Fête foraine, place Crillon et Montfavet" },
      { type: "p", texte: "Envie de manèges ? Les places Pie et Saint-Jean-le-Vieux accueillent « Place Pie en folie », une fête foraine de Noël avec un village gourmand, jusqu’au 3 janvier. Place Crillon, les boutiques du quartier tiennent leur propre marché de Noël, entre idées cadeaux, chocolat chaud et animations musicales." },
      { type: "p", texte: "À Montfavet, la place de l’Église se transforme du 12 décembre au 2 janvier, avec une patinoire synthétique, du curling et des chalets gourmands. Le Père Noël y est attendu en calèche le 18 décembre en fin d’après-midi." },

      { type: "h2", texte: "Les dates à retenir" },
      { type: "p", texte: "Les samedis 12 et 19 décembre à 15 h, des chorales de Noël chantent dans le centre-ville. Le samedi 19 décembre, la grande parade de Noël s’élance à 17 h 30 depuis le cours Jean-Jaurès : l’un des temps forts des fêtes, à ne pas manquer avec des enfants." },
      { type: "p", texte: "Pour circuler entre les animations, un petit train gratuit part de la place des Corps-Saints et dessert la place Pie, la place de l’Horloge et la place Crillon, les 9, 12, 16 et 19 décembre, à partir de 14 h. Le stationnement en surface est gratuit du 18 décembre au 3 janvier (hors parkings couverts)." },

      { type: "h2", texte: "Notre conseil" },
      { type: "p", texte: "Venez en fin de journée : c’est à la nuit tombée que les illuminations, le sapin du Palais des Papes et les chalets de la place de l’Horloge sont les plus beaux. Les horaires et le programme pouvant évoluer, vérifiez avant de vous déplacer sur le site de la Ville d’Avignon ou de l’office de tourisme." },
      { type: "p", texte: "Toutes ces sorties, et beaucoup d’autres autour d’Avignon et d’Arles, sont dans notre catalogue mensuel, réservé aux adhérents." },
    ],
    sources: [
      { nom: "Ville d’Avignon : Avignon fête Noël", url: "https://www.avignon.fr/avignon-fete-noel" },
      { nom: "Avignon Tourisme : le marché de Noël", url: "https://avignon-tourisme.com/offres/le-marche-de-noel-avignon-fr-5191837/" },
      { nom: "Avignon et Moi : le programme de Noël 2026", url: "https://www.avignon-et-moi.fr/articles/6009-noel-2026-a-avignon-entre-traditions-provencales-et-nouvelles-attractions-la-ville-revoit-sa-programmation.html" },
      { nom: "L’Écho du Mardi : à Avignon, Noël retrouve sa place", url: "https://www.echodumardi.com/dossier/a-avignon-noel-retrouve-sa-place-et-ses-traditions/" },
      { nom: "ICI Vaucluse : le retour du marché place de l’Horloge", url: "https://www.ici.fr/provence-alpes-cote-d-azur/vaucluse-84/avignon/a-avignon-le-retour-du-marche-de-noel-place-de-l-horloge-et-des-sculptures-de-glace-en-face-du-palais-des-papes-4033718" },
    ],
  },
];

function echapper(texte) {
  return String(texte ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function dateArticle(iso) {
  return new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

function metaArticle(a) {
  return [a.auteur, a.date && dateArticle(a.date), a.lecture && `${a.lecture} de lecture`].filter(Boolean).map(echapper).join(" · ");
}

function rubriqueArticle(a) {
  return [a.rubrique, a.lieu].filter(Boolean).map(echapper).join(" · ");
}

// Seules les images du site (dossier images/) sont acceptées comme photo.
function photoValide(a) {
  return a.photo && /^images\/[a-z0-9/_-]+\.(jpe?g|png|webp)$/i.test(a.photo.src || "") ? a.photo : null;
}

function articleCarteHTML(a) {
  const photo = photoValide(a);
  return `
    <li class="card">
      <a href="/articles/${encodeURIComponent(a.slug)}.html">
        <div class="card-visual ${photo ? "card-photo" : echapper(a.visuel || "v2")}" aria-hidden="true">
          ${photo ? `<img src="/${echapper(photo.src)}" alt="" loading="lazy" decoding="async">` : ""}
          ${a.rubrique ? `<span class="card-format">${echapper(a.rubrique)}</span>` : ""}
        </div>
        <div class="card-body">
          <span class="kicker">${rubriqueArticle(a)}</span>
          <h3 class="card-title">${echapper(a.titre)}</h3>
          <p class="card-excerpt">${echapper(a.chapo)}</p>
          <span class="card-meta">${metaArticle(a)}</span>
        </div>
      </a>
    </li>`;
}

function articleCorpsHTML(a) {
  return (a.corps || []).map((b) => {
    if (b.type === "h2") return `<h2>${echapper(b.texte)}</h2>`;
    if (b.type === "citation") return `<blockquote>${echapper(b.texte)}</blockquote>`;
    return `<p>${echapper(b.texte)}</p>`;
  }).join("\n");
}

function articlePhotoHTML(a) {
  const photo = photoValide(a);
  if (!photo) return "";
  return `
    <figure class="article-photo">
      <img src="/${echapper(photo.src)}" alt="${echapper(photo.alt)}" width="1200" height="1600" decoding="async">
      ${photo.legende ? `<figcaption>${echapper(photo.legende)}</figcaption>` : ""}
    </figure>`;
}

// Sources citées en fin d'article : liens https uniquement.
function articleSourcesHTML(a) {
  const liens = (a.sources || []).filter((s) => /^https:\/\//.test(s.url || ""));
  if (!liens.length) return "";
  return `
    <aside class="article-sources" aria-labelledby="a-sources-titre">
      <h2 id="a-sources-titre">Sources</h2>
      <ul>${liens.map((s) => `<li><a href="${echapper(s.url)}" rel="noopener" target="_blank">${echapper(s.nom || s.url)}</a></li>`).join("")}</ul>
    </aside>`;
}
