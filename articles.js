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
//   visuel: "v1",                           // couleur du bandeau : v1 à v6
//   corps: [                                // le texte, bloc par bloc
//     { type: "p", texte: "Un paragraphe." },
//     { type: "h2", texte: "Un intertitre" },
//     { type: "citation", texte: "Une phrase à mettre en avant." },
//   ],
// }
//
// Le texte est affiché tel quel (pas de HTML) : les caractères < > & sont sans danger.

const ARTICLES = [];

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

function articleCarteHTML(a) {
  return `
    <li class="card">
      <a href="article.html?a=${encodeURIComponent(a.slug)}">
        <div class="card-visual ${echapper(a.visuel || "v2")}" aria-hidden="true">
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
