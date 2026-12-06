#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { Marked } = require('marked');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'site');
const SITE_URL = 'https://mintaservices.com/academy/';
const WHATSAPP = '22377295259';
const EMAIL = 'contact@mintaservices.com';
const VERSION = '10';
// Prochaine promotion en direct : change ces lignes, puis lance « npm run build ».
const PROMO = {
  debut: 'lundi 11 janvier 2027',
  fin: 'jeudi 28 janvier 2027',
  horaire: 'du lundi au jeudi, de 18 h à 20 h',
  prix: '75 000 FCFA',
  prixEtudiant: '50 000 FCFA',
};

const ANGLAIS = { debut: 'mercredi 9 décembre 2026', fin: 'dimanche 7 mars 2027', prix: '15 000 FCFA' };

const escape = (text) => String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const slugify = (text) => String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// La vidéo courte de la promotion : remplace les deux fichiers de site/assets/videos/ pour la changer.
const promoVideo = () => '';
const wa = (message) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

function frontMatter(source) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n/);
  const data = {};
  if (match) for (const line of match[1].split('\n')) { const i = line.indexOf(':'); if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  return { data, body: match ? source.slice(match[0].length) : source };
}

function markdown() {
  const headings = [];
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const id = slugify(html);
        if (depth === 2) headings.push({ id, html });
        return `<h${depth} id="${id}">${html}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href);
        return `<a href="${escape(href)}"${title ? ` title="${escape(title)}"` : ''}${external ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
      },
      code({ text, lang }) {
        return `<div class="code"><pre><code${lang ? ` data-lang="${escape(lang)}"` : ''}>${escape(text)}</code></pre><button class="copy" type="button">Copier</button></div>\n`;
      },
      table(token) {
        const header = token.header.map((cell) => `<th>${this.parser.parseInline(cell.tokens)}</th>`).join('');
        const rows = token.rows.map((row) => `<tr>${row.map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join('')}</tr>`).join('\n');
        return `<div class="table"><table><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      }
    }
  });
  return { render: (text) => marked.parse(text), headings };
}

const logo = (prefix = '') => `<img class="logo-mark" src="${prefix}assets/minta-academy-192.png" alt="" width="34" height="34">`;

function page({ title, description, body, current, prefix = '' }) {
  const nav = [['index.html', 'Accueil', 'cours'], ['bamako.html', 'Formation tech', 'bamako'], ['anglais.html', 'Anglais', 'anglais'], ['entreprises.html', 'Entreprises', 'entreprises']]
    .map(([href, label, key]) => `<a href="${prefix}${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="theme-color" content="#14213d">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Minta Academy">
<meta property="og:locale" content="fr_FR">
<meta property="og:image" content="${SITE_URL}assets/partage.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Logo de Minta Academy : formations tech et anglais en direct">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE_URL}assets/partage.jpg">
<link rel="icon" href="${prefix}assets/minta-academy-192.png" type="image/png">
<link rel="apple-touch-icon" href="${prefix}assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=JetBrains+Mono:wght@400&display=swap">
<link rel="stylesheet" href="${prefix}assets/style.css?v=${VERSION}">
<script>document.documentElement.classList.add('js');try{var t=localStorage.getItem('ma-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="top">
  <a class="brand" href="${prefix}index.html">${logo(prefix)}<span>Minta Academy</span></a>
  <nav class="nav" aria-label="Navigation principale">${nav}</nav>
  <button class="theme" type="button" aria-label="Changer de thème"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/></svg></button>
</header>
<main id="contenu">
${body}
</main>
<footer class="foot">
  <div class="foot-in">
    <p class="foot-brand">${logo(prefix)}<span>Minta Academy, par Minta Services. Missira, Ségou, Mali.</span></p>
    <a class="foot-minta" href="https://mintaservices.com"><span>Une initiative de</span><img src="/assets/images/logo-minta-horizontal.webp" alt="Minta Services, African Technology Solution" width="722" height="120" loading="lazy"></a>
    <p>Les supports de cours sont réservés aux élèves inscrits. © 2026 Minta Services.</p>
    <p><a href="${wa('Bonjour, j’ai une question sur Minta Academy.')}" target="_blank" rel="noopener">WhatsApp +223 77 29 52 59</a> <a href="mailto:${EMAIL}">${EMAIL}</a> <a href="https://ia.mintaservices.com" target="_blank" rel="noopener">Mande-IA</a> <a href="https://mintaservices.com" target="_blank" rel="noopener">mintaservices.com</a> <a href="${prefix}conditions.html">Conditions d’utilisation</a> <a href="${prefix}remboursement.html">Politique de remboursement</a></p>
  </div>
</footer>
<script src="${prefix}assets/app.js?v=${VERSION}" defer></script>
<script src="/assets/js/mande-ia-bulle.js?v=1" defer></script>
</body>
</html>
`;
}

function home() {
  const body = `
<section class="hero">
  <div class="hero-text">
    <p class="kicker"><span aria-hidden="true"></span>Prochaine promotion : ${PROMO.debut}</p>
    <h1>Apprends la tech et l'anglais avec un formateur, <span class="grad">en direct</span>.</h1>
    <p class="lead">Minta Academy propose des <strong>formations payantes en direct</strong> sur Google Meet, depuis Ségou, pour tout le Mali : la formation tech, du nom de domaine jusqu'à l'intelligence artificielle sans internet, et le cours d'anglais parlé Practical English.</p>
    <div class="actions">
      <a class="btn btn-gold btn-shine" href="bamako.html">La formation tech en direct</a>
      <a class="btn btn-line" href="anglais.html">Practical English</a>
      <a class="btn btn-line" href="entreprises.html">Installer Mande-IA dans mon entreprise</a>
    </div>
  </div>
  <figure class="terminal" aria-label="Exemple : Mande-IA v3 qui répond sur un ordinateur, sans internet">
    <div class="term-bar"><i></i><i></i><i></i><span>PowerShell</span></div>
    <pre class="term"><span class="t-prompt">PS C:\\Users\\Awa&gt;</span> <span class="t-type" data-text="ollama run professor-minta/mande-ia.v3">ollama run professor-minta/mande-ia.v3</span>
<span class="t-line" data-delay="1"><span class="t-ai">&gt;&gt;&gt;</span> I ni ce ! C'est quoi un serveur VPS ?</span>
<span class="t-line t-answer" data-delay="2">I ni ce ! Un VPS est un ordinateur qui tourne jour et nuit dans un centre de données. Tu t'y connectes avec SSH et tu y installes ton site ou ton application. On le voit à la séance 4 de la formation.</span></pre>
    <figcaption><span class="dot" aria-hidden="true"></span>Réponse calculée sur ce PC, sans connexion</figcaption>
  </figure>
</section>

<section class="pro pro-bamako" aria-labelledby="bamako-titre">
  <div>
    <h2 id="bamako-titre">La formation tech en direct, depuis Ségou</h2>
    <p>12 séances en direct sur Google Meet, avec un formateur et un groupe : Gmail et sécurité, payer en ligne, ton domaine, ton serveur et ton VPN, aaPanel, Node.js, GitHub, l'IA locale, <strong>nouveau : Claude, MCP et Claude Code</strong>, WhatsApp Business, l'OSINT éthique et ton projet final. <strong>Du ${PROMO.debut} au ${PROMO.fin}</strong>, ${PROMO.horaire}. ${PROMO.prix}, ${PROMO.prixEtudiant} pour les étudiants. 15 places.</p>
  </div>
  <a class="btn btn-gold" href="bamako.html">Voir le programme et se pré-inscrire</a>
</section>

<section class="pro pro-bamako" aria-labelledby="anglais-titre">
  <div>
    <h2 id="anglais-titre">Practical English, avec le Professeur</h2>
    <p>Parler anglais avec confiance en 3 mois : Google Meet le samedi et le dimanche à 10 h, la leçon du mercredi et un défi chaque jour sur WhatsApp. ${ANGLAIS.prix} par mois, sans frais d'inscription. Début le ${ANGLAIS.debut}.</p>
  </div>
  <a class="btn btn-gold" href="anglais.html">Voir le programme et se pré-inscrire</a>
</section>
${promoVideo()}

<section class="pro" aria-labelledby="decouvrir-titre">
  <div>
    <h2 id="decouvrir-titre">Découvrir avant de s'inscrire</h2>
    <p>Regarde nos vidéos gratuites sur WhatsApp et sur nos réseaux sociaux. Écris-nous pour rejoindre la communauté Minta Services : tu y verras les vidéos, puis tu choisiras si tu t'inscris.</p>
  </div>
  <a class="btn btn-gold" href="${wa('Bonjour, je souhaite rejoindre la communauté Minta Services pour voir les vidéos.')}" target="_blank" rel="noopener">Rejoindre la communauté</a>
</section>

<section class="ollama" aria-labelledby="ollama-titre">
  <div class="ollama-in">
    <h2 id="ollama-titre">Essaie Mande-IA v3 sur ton ordinateur</h2>
    <p>Installe <a href="https://ollama.com/download" target="_blank" rel="noopener">Ollama</a>, puis tape cette commande. Le modèle se télécharge une fois (environ 2 Go) et répond ensuite sans internet.</p>
    <div class="code code-hero"><pre><code>ollama run professor-minta/mande-ia.v3</code></pre><button class="copy" type="button">Copier</button></div>
    <p class="small">L'IA locale, Ollama et l'interface dans le navigateur sont expliqués pas à pas à la séance 9 de la formation tech.</p>
  </div>
</section>

<section class="pro" aria-labelledby="pro-titre">
  <div>
    <h2 id="pro-titre">Pour les entreprises, écoles et administrations</h2>
    <p>Nous installons Mande-IA dans vos locaux, avec une interface pour toute l'équipe et vos propres documents. Il fonctionne sans internet et vos données ne sortent pas de chez vous.</p>
  </div>
  <a class="btn btn-gold" href="entreprises.html">Découvrir le pack entreprise</a>
</section>

<section class="ensemble" aria-labelledby="ensemble-titre">
  <h2 id="ensemble-titre">Nous contacter</h2>
  <div class="ensemble-grid">
    <a class="link-card" href="${wa('Bonjour Minta Academy, j’ai une question sur vos formations.')}" target="_blank" rel="noopener"><strong>Pose ta question sur WhatsApp</strong><span>Programme, prix, inscription : écris-nous au +223 77 29 52 59.</span></a>
    <a class="link-card" href="mailto:${EMAIL}"><strong>Écris-nous par e-mail</strong><span>${EMAIL}</span></a>
    <a class="link-card" href="https://ia.mintaservices.com" target="_blank" rel="noopener" data-mande-ia=""><strong>Demande à Mande-IA</strong><span>L'assistant en ligne répond en bambara, en français et en anglais.</span></a>
  </div>
</section>`;
  return page({ title: 'Minta Academy : formations tech et anglais en direct, depuis Ségou', description: 'Formations payantes en direct sur Google Meet, depuis Ségou, pour tout le Mali : formation tech (domaine, serveur, aaPanel, Node.js, IA locale) et Practical English.', body, current: 'cours' });
}

function entreprises() {
  const { data, body } = frontMatter(fs.readFileSync(path.join(ROOT, 'pages', 'entreprises.md'), 'utf8'));
  const html = markdown().render(body);
  const message = 'Bonjour, je souhaite installer Mande-IA dans ma structure. Nous sommes ___ personnes.';
  const content = `
<div class="ent">
  <header class="ent-head">
    <h1>${escape(data.titre)}</h1>
    <div class="actions">
      <a class="btn btn-gold" href="${wa(message)}" target="_blank" rel="noopener">Demander un devis sur WhatsApp</a>
      <a class="btn btn-line" href="mailto:${EMAIL}?subject=${encodeURIComponent('Pack Mande-IA entreprise')}">Écrire à ${EMAIL}</a>
    </div>
  </header>
  <div class="prose prose-ent">
${html}
  </div>
  <section class="ent-cta">
    <h2>Parlons de votre projet</h2>
    <p>Dites-nous combien de personnes utiliseront Mande-IA et ce que vous voulez lui confier.</p>
    <a class="btn btn-gold" href="${wa(message)}" target="_blank" rel="noopener">Demander un devis sur WhatsApp</a>
  </section>
</div>`;
  return page({ title: 'Pack Mande-IA entreprise : IA locale sans internet, Minta Academy', description: data.description, body: content, current: 'entreprises' });
}

function bamako() {
  const { data, body } = frontMatter(fs.readFileSync(path.join(ROOT, 'pages', 'bamako.md'), 'utf8'));
  const html = markdown().render(body);
  const question = 'Bonjour, j’ai une question sur la formation Minta Academy en direct.';
  const content = `
<div class="ent">
  <header class="ent-head">
    <h1>${escape(data.titre)}</h1>
    <ul class="facts">
      <li>Début : ${PROMO.debut}</li>
      <li>12 séances en direct, le soir</li>
      <li>En ligne, depuis Ségou</li>
      <li>15 places</li>
      <li>${PROMO.prix}, étudiants ${PROMO.prixEtudiant}</li>
    </ul>
    <div class="actions">
      <a class="btn btn-gold" href="#inscription">Me pré-inscrire</a>
      <a class="btn btn-line" href="${wa(question)}" target="_blank" rel="noopener">Poser une question sur WhatsApp</a>
    </div>
  </header>
${promoVideo()}
  <div class="prose prose-ent">
${html}
  </div>
  <section class="inscription" id="inscription" aria-labelledby="inscription-titre">
    <h2 id="inscription-titre">Pré-inscription</h2>
    <p>Sans engagement. Le formulaire prépare un message WhatsApp : tu n'as plus qu'à l'envoyer.</p>
    <form class="form" data-inscription="${WHATSAPP}">
      <label>Nom et prénom<input name="nom" required autocomplete="name"></label>
      <label>Numéro WhatsApp<input name="tel" type="tel" required autocomplete="tel" inputmode="tel" placeholder="+223 …"></label>
      <label>Formule<select name="formule" required>
        <option>Formation complète (75 000 FCFA)</option>
        <option>Formation complète, étudiant (50 000 FCFA)</option>
        <option>Atelier d'un sujet (15 000 FCFA)</option>
        <option>Formation en entreprise (sur devis)</option>
      </select></label>
      <label>Tes disponibilités<select name="dispo">
        <option>Promotion du ${PROMO.debut}, le soir</option>
        <option>Une prochaine promotion, le soir</option>
        <option>Une prochaine promotion, le samedi</option>
      </select></label>
      <label>As-tu un ordinateur ?<select name="pc">
        <option>Oui</option>
        <option>Non</option>
      </select></label>
      <label>Ton domaine et ton serveur <small>(non compris dans le prix)</small><select name="comptes">
        <option>Je les crée pendant la formation</option>
        <option>Je note, je les crée plus tard</option>
        <option>Je ne sais pas encore</option>
      </select></label>
      <label>Ton quartier ou ta ville <small>(facultatif)</small><input name="quartier" autocomplete="address-level2"></label>
      <button class="btn btn-gold" type="submit">Envoyer ma pré-inscription sur WhatsApp</button>
      <p class="form-note">Rien n'est enregistré sur le site : tes informations partent seulement dans le message WhatsApp que tu envoies. Sans WhatsApp, écris à <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
    </form>
  </section>
</div>`;
  return page({ title: `Formation Minta Academy en direct : début le ${PROMO.debut.replace(/^\S+ /, '')}, 15 places`, description: data.description, body: content, current: 'bamako' });
}

function anglais() {
  const { data, body } = frontMatter(fs.readFileSync(path.join(ROOT, 'pages', 'anglais.md'), 'utf8'));
  const html = markdown().render(body);
  const question = 'Bonjour, j’ai une question sur le cours Practical English.';
  const content = `
<div class="ent">
  <header class="ent-head">
    <h1>${escape(data.titre)}</h1>
    <ul class="facts">
      <li>Début : ${ANGLAIS.debut}</li>
      <li>3 mois, 36 leçons</li>
      <li>Google Meet le samedi et le dimanche, 10 h</li>
      <li>20 places par groupe</li>
      <li>${ANGLAIS.prix} par mois, sans frais d'inscription</li>
    </ul>
    <div class="actions">
      <a class="btn btn-gold" href="#inscription">Me pré-inscrire</a>
      <a class="btn btn-line" href="${wa(question)}" target="_blank" rel="noopener">Poser une question sur WhatsApp</a>
    </div>
  </header>
  <div class="prose prose-ent">
${html}
  </div>
  <section class="inscription" id="inscription" aria-labelledby="inscription-titre">
    <h2 id="inscription-titre">Pré-inscription</h2>
    <p>Sans engagement. Le formulaire prépare un message WhatsApp : tu n'as plus qu'à l'envoyer.</p>
    <form class="form" data-inscription="${WHATSAPP}" data-intro="Bonjour Minta Academy, je souhaite me pré-inscrire au cours Practical English.">
      <label>Nom et prénom<input name="nom" required autocomplete="name"></label>
      <label>Numéro WhatsApp<input name="tel" type="tel" required autocomplete="tel" inputmode="tel" placeholder="+223 …"></label>
      <label>Ton niveau en anglais<select name="niveau" required>
        <option>Je comprends un peu, mais je parle peu</option>
        <option>Je parle un peu, avec des fautes</option>
        <option>Je parle assez bien, je veux être plus à l'aise</option>
      </select></label>
      <label>Ton quartier ou ta ville <small>(facultatif)</small><input name="quartier" autocomplete="address-level2"></label>
      <button class="btn btn-gold" type="submit">Envoyer ma pré-inscription sur WhatsApp</button>
      <p class="form-note">Rien n'est enregistré sur le site : tes informations partent seulement dans le message WhatsApp que tu envoies. Sans WhatsApp, écris à <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
    </form>
  </section>
</div>`;
  return page({ title: 'Practical English : parler anglais avec confiance en 3 mois, Minta Academy', description: data.description, body: content, current: 'anglais' });
}

function legalPage(file) {
  const { data, body } = frontMatter(fs.readFileSync(path.join(ROOT, 'pages', file), 'utf8'));
  return page({ title: data.titre, description: data.description, body: `<article class="prose prose-ent">\n<h1>${escape(data.titre)}</h1>\n${markdown().render(body)}\n</article>`, current: '' });
}

fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.html')) fs.unlinkSync(path.join(OUT, f));
fs.writeFileSync(path.join(OUT, 'index.html'), home());
fs.writeFileSync(path.join(OUT, 'entreprises.html'), entreprises());
fs.writeFileSync(path.join(OUT, 'bamako.html'), bamako());
fs.writeFileSync(path.join(OUT, 'anglais.html'), anglais());
fs.writeFileSync(path.join(OUT, 'conditions.html'), legalPage('conditions.md'));
fs.writeFileSync(path.join(OUT, 'remboursement.html'), legalPage('remboursement.md'));
// L'adresse courte mintaservices.com/academy/anglais mène au cours d'anglais.
fs.mkdirSync(path.join(OUT, 'anglais'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'anglais', 'index.html'), `<!doctype html><meta charset="utf-8"><title>Practical English, Minta Academy</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE_URL}anglais.html"><meta http-equiv="refresh" content="0; url=../anglais.html"><script>location.replace('../anglais.html' + location.hash)</script><a href="../anglais.html">Practical English, Minta Academy</a>\n`);
// L'adresse courte mintaservices.com/academy/bamako mène à la même page.
fs.mkdirSync(path.join(OUT, 'bamako'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'bamako', 'index.html'), `<!doctype html><meta charset="utf-8"><title>Formation Minta Academy en direct</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE_URL}bamako.html"><meta http-equiv="refresh" content="0; url=../bamako.html"><script>location.replace('../bamako.html' + location.hash)</script><a href="../bamako.html">Formation Minta Academy en direct</a>\n`);
// Les anciennes adresses des modules mènent à la formation tech : les supports sont réservés aux élèves inscrits.
for (const f of fs.readdirSync(path.join(ROOT, 'modules')).filter((n) => /^\d{2}-.+\.md$/.test(n))) {
  fs.writeFileSync(path.join(OUT, f.replace(/\.md$/, '.html')), `<!doctype html><meta charset="utf-8"><title>Formation tech Minta Academy</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE_URL}bamako.html"><meta http-equiv="refresh" content="0; url=bamako.html"><script>location.replace('bamako.html')</script><a href="bamako.html">Formation tech Minta Academy</a>\n`);
}
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'bamako.html', 'anglais.html', 'entreprises.html', 'conditions.html', 'remboursement.html'].map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log('Site généré dans site/ : accueil, formations, conditions, remboursements.');
