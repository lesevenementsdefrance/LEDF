#!/usr/bin/env node
// Génère une page fixe par article : articles/<slug>.html
//
// Pourquoi : Facebook, WhatsApp, LinkedIn et Google lisent le HTML de la page
// sans exécuter le JavaScript. article.html étant rempli par JavaScript, ils n'y
// voyaient que le titre et l'image génériques. Ici, titre, résumé, photo de
// partage et texte sont écrits directement dans chaque page.
//
// Utilisation (depuis la racine du dépôt) :
//   node outils/generer-articles.js            écrit les pages et met à jour sitemap.xml
//   node outils/generer-articles.js --verifier  échoue si les pages ne sont pas à jour (CI)
//
// Aucune dépendance : Node 18 ou plus suffit.

"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const RACINE = path.resolve(__dirname, "..");
const SITE = "https://lesevenementsdefrance.fr";
const DOSSIER = "articles";
const verifier = process.argv.includes("--verifier");

// Charge articles.js tel que le navigateur le lit (ARTICLES + fonctions d'affichage).
const contexte = {};
vm.createContext(contexte);
vm.runInContext(fs.readFileSync(path.join(RACINE, "articles.js"), "utf8") +
  "\n;this.ARTICLES = ARTICLES;", contexte, { filename: "articles.js" });
const { ARTICLES, echapper, rubriqueArticle, metaArticle, articlePhotoHTML, articleCorpsHTML, articleSourcesHTML, photoValide } = contexte;

const gabarit = fs.readFileSync(path.join(RACINE, "article.html"), "utf8");

function remplacer(html, motif, valeur, nom) {
  if (!motif.test(html)) throw new Error(`Gabarit article.html : élément introuvable (${nom})`);
  return html.replace(motif, () => valeur);
}

// Les liens relatifs du gabarit (styles.css, logo.png…) deviennent absolus (/styles.css),
// puisque la page générée est dans le sous-dossier articles/.
function liensAbsolus(html) {
  return html.replace(/\b(href|src)="(?!https?:|\/|#|mailto:|data:)([^"]+)"/g, (_, attr, url) => `${attr}="/${url}"`);
}

function attr(s) { return echapper(s).replace(/\n/g, " "); }

function pageArticle(a) {
  const url = `${SITE}/${DOSSIER}/${a.slug}.html`;
  const photo = photoValide(a);
  const partageValide = photo && /^images\/[a-z0-9/_-]+\.(jpe?g|png)$/i.test(photo.partage || "");
  const image = partageValide ? `${SITE}/${photo.partage}` : `${SITE}/og-image.png`;
  const imageType = /\.png$/i.test(image) ? "image/png" : "image/jpeg";
  const imageAlt = partageValide ? (photo.alt || a.titre) : "Les Événements de France : logo, ruban multicolore sur fond violet";
  // Titre d'onglet : 70 caractères au plus (règle html-validate du dépôt).
  const titreComplet = `${a.titre} · Les Événements de France`;
  const titre = titreComplet.length <= 70 ? titreComplet : a.titre;
  const description = a.chapo || "";

  let h = liensAbsolus(gabarit);
  h = remplacer(h, /<title>[^<]*<\/title>/, `<title>${attr(titre)}</title>`, "title");
  h = remplacer(h, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${attr(description)}">`, "description");
  h = remplacer(h, /\s*<meta name="robots" content="[^"]*">/, `\n  <link rel="canonical" href="${url}">`, "robots");
  h = remplacer(h, /<meta property="og:title" content="[^"]*">/,
    `<meta property="og:title" content="${attr(a.titre)}">\n  <meta property="og:url" content="${url}">` +
    (a.date ? `\n  <meta property="article:published_time" content="${attr(a.date)}">` : ""), "og:title");
  h = remplacer(h, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${attr(description)}">`, "og:description");
  h = remplacer(h, /<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${image}">`, "og:image");
  h = remplacer(h, /<meta property="og:image:type" content="[^"]*">/, `<meta property="og:image:type" content="${imageType}">`, "og:image:type");
  h = remplacer(h, /<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${attr(imageAlt)}">`, "og:image:alt");
  h = remplacer(h, /<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${attr(a.titre)}">`, "twitter:title");
  h = remplacer(h, /<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${attr(description)}">`, "twitter:description");
  h = remplacer(h, /<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${image}">`, "twitter:image");

  const donnees = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titre,
    description,
    datePublished: a.date || undefined,
    image: [image],
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: a.auteur || "Les Événements de France" },
    publisher: { "@id": `${SITE}/#organisation` },
  };
  h = remplacer(h, /<\/head>/, `  <script type="application/ld+json">\n${JSON.stringify(donnees, null, 2).replace(/</g, "\\u003c")}\n  </script>\n</head>`, "head");

  h = remplacer(h, /<span class="kicker" id="a-kicker"><\/span>/, `<span class="kicker" id="a-kicker">${rubriqueArticle(a)}</span>`, "kicker");
  h = remplacer(h, /<h1 id="a-titre">[^<]*<\/h1>/, `<h1 id="a-titre">${echapper(a.titre)}</h1>`, "h1");
  h = remplacer(h, /<p class="article-meta" id="a-meta"><\/p>/, `<p class="article-meta" id="a-meta">${metaArticle(a)}</p>`, "meta");
  h = remplacer(h, /<div id="a-photo"><\/div>/, `<div id="a-photo">${articlePhotoHTML(a)}</div>`, "photo");
  h = remplacer(h, /<strong id="a-chapo"><\/strong>/, `<strong id="a-chapo">${echapper(a.chapo)}</strong>`, "chapo");
  h = remplacer(h, /<div id="a-corps"><\/div>/, `<div id="a-corps">\n${articleCorpsHTML(a)}\n      </div>`, "corps");
  h = remplacer(h, /<div id="a-sources"><\/div>/, `<div id="a-sources">${articleSourcesHTML(a)}</div>`, "sources");

  // Le contenu est déjà dans la page : on retire articles.js et le script de remplissage.
  h = remplacer(h, /\s*<script src="\/articles\.js[^"]*"><\/script>\s*<script>[\s\S]*?<\/script>/, "", "scripts");

  return remplacer(h, /<html lang="fr">/, `<html lang="fr">\n<!-- Page générée par outils/generer-articles.js à partir d'articles.js : ne pas modifier à la main. -->`, "html");
}

const pages = new Map(ARTICLES.map((a) => {
  if (!/^[a-z0-9-]+$/.test(a.slug || "")) throw new Error(`Slug invalide : ${a.slug}`);
  return [path.join(RACINE, DOSSIER, `${a.slug}.html`), pageArticle(a)];
}));

// sitemap.xml : les lignes des articles sont régénérées, le reste est gardé.
const fSitemap = path.join(RACINE, "sitemap.xml");
const sitemap = fs.readFileSync(fSitemap, "utf8");
const lignesArticles = ARTICLES.map((a) => `  <url><loc>${SITE}/${DOSSIER}/${a.slug}.html</loc>${a.date ? `<lastmod>${a.date}</lastmod>` : ""}</url>`);
const sitemapNeuf = sitemap
  .split("\n").filter((l) => !l.includes(`${SITE}/${DOSSIER}/`)).join("\n")
  .replace("</urlset>", `${lignesArticles.join("\n")}${lignesArticles.length ? "\n" : ""}</urlset>`);

const existantes = fs.existsSync(path.join(RACINE, DOSSIER))
  ? fs.readdirSync(path.join(RACINE, DOSSIER)).filter((f) => f.endsWith(".html")).map((f) => path.join(RACINE, DOSSIER, f))
  : [];
const enTrop = existantes.filter((f) => !pages.has(f));
const norm = (s) => s.replace(/\r\n/g, "\n");

if (verifier) {
  const ecarts = [...pages].filter(([f, c]) => !fs.existsSync(f) || norm(fs.readFileSync(f, "utf8")) !== norm(c)).map(([f]) => f);
  if (norm(sitemap) !== norm(sitemapNeuf)) ecarts.push(fSitemap);
  ecarts.push(...enTrop);
  if (ecarts.length) {
    console.error("Pages d'articles pas à jour. Lancez : node outils/generer-articles.js\n" + ecarts.map((f) => " - " + path.relative(RACINE, f)).join("\n"));
    process.exit(1);
  }
  console.log(`${pages.size} page(s) d'article à jour.`);
} else {
  fs.mkdirSync(path.join(RACINE, DOSSIER), { recursive: true });
  for (const [f, c] of pages) fs.writeFileSync(f, c);
  for (const f of enTrop) fs.unlinkSync(f);
  fs.writeFileSync(fSitemap, sitemapNeuf);
  console.log(`${pages.size} page(s) générée(s) dans ${DOSSIER}/, ${enTrop.length} supprimée(s), sitemap.xml à jour.`);
}
