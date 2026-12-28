/* Writes one static page per call with a figure, in positions/<id>.html.
   These pages carry the link-preview tags (title, summary, figure) that Discord, Slack
   and others read, which the single-page site cannot provide per call.
   Run after editing `positions` in js/data.js:   node tools/build-positions.js */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "js/data.js"), "utf8"), ctx);
const SITE = "https://linguae-neuroai.github.io/";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const size = f => { // JPEG width and height, for the preview tags
  const b = fs.readFileSync(f); let i = 2;
  while (i < b.length) { const m = b[i + 1], l = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + l; }
  return [1200, 630];
};
for (const x of ctx.window.SITE.positions.filter(p => !p.draft && p.figure)) {
  const [w, h] = size(path.join(root, x.figure.image));
  const title = `${x.kind}: ${x.title}`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Linguae-NeuroAI</title>
<meta name="description" content="${esc(x.summary)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Linguae-NeuroAI, ENS Paris">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(x.summary)}">
<meta property="og:url" content="${SITE}positions/${x.id}.html">
<meta property="og:image" content="${SITE}${x.figure.image}">
<meta property="og:image:width" content="${w}">
<meta property="og:image:height" content="${h}">
<meta property="og:image:alt" content="${esc(x.figure.alt || "")}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#6e48b8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/site.css">
</head>
<body>
<header class="top">
  <a class="brand" href="../#home" aria-label="Linguae-NeuroAI, home">
    <svg viewBox="0 0 40 24" width="40" height="24" aria-hidden="true"><circle cx="9" cy="12" r="7" fill="none" stroke="var(--brain)" stroke-width="2.5"/><circle cx="31" cy="12" r="7" fill="none" stroke="var(--model)" stroke-width="2.5"/><path d="M15 8 C19 3,21 3,25 8 M25 16 C21 21,19 21,15 16" fill="none" stroke="var(--ink)" stroke-width="1.6"/></svg>
    <span>Linguae-NeuroAI</span>
  </a>
  <nav aria-label="Main">
    <a href="../#team">Team</a>
    <a href="../#positions" class="on">Open positions</a>
  </nav>
</header>
<main class="wrap pos-view">
  <article class="pos solo">
    <p class="kind">${esc(x.kind)}, LSCP, Department of Cognitive Studies, ENS-PSL, Paris</p>
    <h1>${esc(x.title)}</h1>
    <p class="sum">${esc(x.summary)}</p>
    <dl>${x.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <figure class="pos-fig"><img src="../${x.figure.image}" width="${w}" height="${h}" alt="${esc(x.figure.alt || "")}"><figcaption>${x.figure.caption}</figcaption></figure>
    <div class="call">${x.body}
    </div>
    <p class="acts"><a class="btn" href="${x.apply}">Apply by email</a> <a class="back" href="../#positions">All open positions</a></p>
  </article>
</main>
</body>
</html>
`;
  fs.writeFileSync(path.join(root, "positions", x.id + ".html"), html);
  console.log("positions/" + x.id + ".html");
}
