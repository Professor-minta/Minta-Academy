#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { Marked } = require('marked');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'site');
const SITE_URL = 'https://mintaservices.com/academy/';
const WHATSAPP = '22377295259';
const EMAIL = 'contact@mintaservices.com';
const VERSION = '19';
const C = require('./contenu');

const jour = (iso, opts = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('fr-FR', { ...opts, timeZone: 'UTC' });
const plusJours = (iso, n) => { const d = new Date(`${iso}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const sansJour = (texte) => texte.replace(/^\S+ /, '');

const seancesISO = [0, 1, 2, 3].flatMap((w) => [0, 1].map((d) => plusJours(C.PROMO.debut, w * 7 + d)));
const DERNIERE = seancesISO.length - 1;
const PROMO = {
  ...C.PROMO,
  debutISO: C.PROMO.debut,
  debut: jour(C.PROMO.debut),
  fin: jour(seancesISO[DERNIERE]),
  finInscriptions: jour(C.PROMO.finInscriptions),
  finInscriptionsISO: C.PROMO.finInscriptions,
};
const ANGLAIS = { ...C.ANGLAIS, debutISO: C.ANGLAIS.debut, debut: jour(C.ANGLAIS.debut), fin: jour(C.ANGLAIS.fin) };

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
  const nav = [['index.html', 'Accueil', 'cours'], ['bamako.html', 'Formation tech', 'bamako'], ['entreprises.html', 'Entreprises', 'entreprises']]
    .map(([href, label, key]) => `<a href="${prefix}${href}"${current === key ? ' aria-current="page"' : ''}>${label.replace(' tech', '<span class="nav-long"> tech</span>')}</a>`).join('') + '<a href="/developers/dashboard/">Développeurs</a>';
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
<meta property="og:image" content="${SITE_URL}assets/partage-formations.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Logo de Minta Academy : formation tech en présentiel">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE_URL}assets/partage-formations.jpg">
<link rel="icon" href="${prefix}assets/minta-academy-192.png" type="image/png">
<link rel="apple-touch-icon" href="${prefix}assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=JetBrains+Mono:wght@400&display=swap">
<link rel="stylesheet" href="${prefix}assets/style.css?v=${VERSION}">
<link rel="stylesheet" href="/assets/css/acces-developpeur.css?v=1">
<script>document.documentElement.classList.add('js');try{var t=localStorage.getItem('ma-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
</head>
<body>
<div class="scroll-bar" aria-hidden="true"></div>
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
    <p class="foot-brand">${logo(prefix)}<span>Minta Academy, par Minta Services, Mali.</span></p>
    <a class="foot-minta" href="https://mintaservices.com"><span>Une initiative de</span><img src="/assets/images/logo-minta-horizontal.webp" alt="Minta Services, African Technology Solution" width="722" height="120" loading="lazy"></a>
    <p>Les supports de cours sont réservés aux élèves inscrits. © 2026 Minta Services.</p>
    <p><a href="${wa('Bonjour, j’ai une question sur Minta Academy.')}" target="_blank" rel="noopener">WhatsApp +223 77 29 52 59</a> <a href="mailto:${EMAIL}">${EMAIL}</a> <a href="https://ia.mintaservices.com" target="_blank" rel="noopener">Mande-IA</a> <a href="/developers/dashboard/">Developer Dashboard</a> <a href="https://mintaservices.com" target="_blank" rel="noopener">mintaservices.com</a> <a href="${prefix}conditions.html">Conditions d’utilisation</a> <a href="${prefix}remboursement.html">Politique de remboursement</a></p>
  </div>
</footer>
<script src="${prefix}assets/app.js?v=${VERSION}" defer></script>
<script src="/assets/js/mande-ia-bulle.js?v=4" defer></script>
<script src="/assets/js/acces-developpeur.js?v=1" defer></script>
<script src="/assets/js/pixel.js?v=1" defer></script>
</body>
</html>
`;
}

function home() {
  const body = `
<section class="pf-hero" aria-labelledby="hero-titre">
  <div class="pf-in">
    <div class="pf-text">
      <p class="pf-kick">Formation tech, cloud &amp; IA • 100 % pratique</p>
      <h1 id="hero-titre">Votre site, votre serveur et <span class="ph-gold">votre IA</span>, de A à Z.</h1>
      <p class="pf-lead">Un parcours immersif et pratique en petit groupe pour maîtriser l’ensemble de la chaîne numérique moderne : de la sécurité de vos accès (Gmail, double authentification et paiements en ligne) jusqu'à la mise en production complète de vos projets.</p>
      <div class="actions">
        <a class="btn btn-gold btn-shine" href="bamako.html#inscription">Réserver ma place</a>
        <a class="btn btn-glass" href="bamako.html">Voir le programme</a>
      </div>
    </div>
    <figure class="pf-photo">
      <img src="assets/photos/issa-minta-formation.webp" srcset="assets/photos/issa-minta-formation-720.webp 720w, assets/photos/issa-minta-formation.webp 1080w" sizes="(min-width: 980px) 640px, 100vw" alt="Issa Minta debout devant l'écran Minta Academy, dans la salle de formation" width="1080" height="607" fetchpriority="high">
      <figcaption class="ph-pill"><span aria-hidden="true"></span>Prochaine promotion : ${PROMO.debut}</figcaption>
    </figure>
    <div class="pf-etapes">
      <h2>Ce que vous construisez étape par étape :</h2>
      <ul>
        <li><b>Sécurité &amp; Identité numérique</b>Verrouillage avancé Gmail, gestion des accès et bonnes pratiques.</li>
        <li><b>Domaine &amp; Serveur Cloud</b>Réservation sur Namecheap, déploiement de serveur Linux VPS sur DigitalOcean et tunnels sécurisés (3X-UI / VLESS).</li>
        <li><b>Administration &amp; Web</b>Configuration complète avec aaPanel, mise en ligne de site web (HTTPS/SSL) et e-mails professionnels.</li>
        <li><b>Développement &amp; IA Moderne</b>Gestion de code sur GitHub, déploiement d’applications Node.js, automatisation WhatsApp Business et intégration d’intelligence artificielle (Claude, MCP, Claude Code &amp; Mande-IA en local).</li>
      </ul>
      <p class="pf-lieu">En présentiel (Ségou / Bamako) • Places limitées par promotion.</p>
    </div>
  </div>
</section>

<ul class="ph-facts" aria-label="La formation en bref">
  <li><b>8 séances de 2 h</b><span>en présentiel, le week-end</span></li>
  <li><b>${PROMO.places} places</b><span>un petit groupe, suivi de près</span></li>
  <li><b>${PROMO.prix}</b><span>${PROMO.prixEtudiant} pour les étudiants</span></li>
  <li><b>1 attestation</b><span>après votre projet final</span></li>
</ul>

<div class="ticker" aria-hidden="true"><div>${(() => { const m = ['Nom de domaine', 'Serveur VPS', 'aaPanel', 'Node.js', 'GitHub', 'IA locale', 'Claude Code', 'MCP', 'WhatsApp Business', 'OSINT éthique']; return [...m, ...m].map((t) => `<span>${t}</span>`).join(''); })()}</div></div>

<section class="sign" aria-labelledby="bamako-titre">
  <div class="sign-in">
    <figure class="sign-img">
      <img src="/assets/images/photos/solutions-informatiques.webp" alt="Une technicienne avec un ordinateur portable devant des serveurs" width="1200" height="675" loading="lazy">
      <figcaption class="sign-badge">Début le ${sansJour(PROMO.debut)}<small>${PROMO.places} places seulement</small></figcaption>
    </figure>
    <div>
      <p class="sign-kick">Formation tech et informatique</p>
      <h2 id="bamako-titre">8 séances pratiques, <em>en 4 semaines</em>.</h2>
      <p>8 séances pratiques de 2 heures en présentiel, en petit groupe : Gmail, sécurité et paiement en ligne, votre domaine, votre serveur et votre VPN, aaPanel et Node.js, GitHub, l'IA locale avec <strong>Claude, MCP et Claude Code</strong>, WhatsApp Business, l'OSINT éthique et votre projet final.</p>
      <ul class="sign-list"><li>Du ${PROMO.debut} au ${PROMO.fin}</li><li>${PROMO.horaire}</li><li>${PROMO.prix}, ${PROMO.prixEtudiant} pour les étudiants</li></ul>
      <div class="actions"><a class="btn btn-gold" href="bamako.html">Voir le programme et se pré-inscrire</a></div>
    </div>
  </div>
</section>

${promoVideo()}

<section class="ollama" aria-labelledby="ollama-titre">
  <div class="ollama-in ollama-duo">
    <div>
    <h2 id="ollama-titre">Essayez Mande-IA sur votre ordinateur</h2>
    <p>Installez <a href="https://ollama.com/download" target="_blank" rel="noopener">Ollama</a>, puis tapez la commande qui convient à votre machine. Le modèle se télécharge une fois et répond ensuite sans internet.</p>
    <p><strong>Mande-IA v4</strong>, la plus récente et la plus forte : environ 5 Go à télécharger, 8 Go de mémoire au minimum, 16 Go conseillés.</p>
    <div class="code code-hero"><pre><code>ollama run professor-minta/mande-ia.v4</code></pre><button class="copy" type="button">Copier</button></div>
    <p><strong>Mande-IA v3</strong>, la version légère : environ 2 Go à télécharger, pour les ordinateurs modestes.</p>
    <div class="code code-hero"><pre><code>ollama run professor-minta/mande-ia.v3</code></pre><button class="copy" type="button">Copier</button></div>
    <p class="small">Fiches des modèles sur Hugging Face : <a href="https://huggingface.co/Professorminta/mande-ia.v4" target="_blank" rel="noopener">Mande-IA v4</a> et <a href="https://huggingface.co/Professorminta/mande-ia.v3" target="_blank" rel="noopener">Mande-IA v3</a>.</p>
    <p class="small">L'IA locale, Ollama et l'interface dans le navigateur sont expliqués pas à pas à la séance 6 de la formation tech.</p>
    </div>
    <figure class="terminal" aria-label="Exemple : Mande-IA v4 qui répond sur un ordinateur, sans internet">
      <div class="term-bar"><i></i><i></i><i></i><span>PowerShell</span></div>
      <pre class="term"><span class="t-prompt">PS C:\\Users\\Awa&gt;</span> <span class="t-type" data-text="ollama run professor-minta/mande-ia.v4">ollama run professor-minta/mande-ia.v4</span>
<span class="t-line" data-delay="1"><span class="t-ai">&gt;&gt;&gt;</span> I ni ce ! C'est quoi un serveur VPS ?</span>
<span class="t-line t-answer" data-delay="2">I ni ce ! Un VPS est un ordinateur qui tourne jour et nuit dans un centre de données. Tu t'y connectes avec SSH et tu y installes ton site ou ton application. On le voit à la séance 3 de la formation.</span></pre>
      <figcaption><span class="dot" aria-hidden="true"></span>Réponse calculée sur ce PC, sans connexion</figcaption>
    </figure>
  </div>
</section>

<section class="pro pro-sobre" aria-labelledby="anglais-titre">
  <div>
    <h2 id="anglais-titre">Practical English</h2>
    <p>Un cours d'anglais parlé de 3 mois, en présentiel le samedi et le dimanche. ${ANGLAIS.prix} par mois, sans frais d'inscription. Début le ${ANGLAIS.debut}.</p>
  </div>
  <a class="btn btn-line" href="anglais.html">En savoir plus</a>
</section>

<section class="pro" aria-labelledby="pro-titre">
  <div>
    <h2 id="pro-titre">Pour les entreprises, écoles et administrations</h2>
    <p>Nous installons Mande-IA dans vos locaux, avec une interface pour toute l'équipe et vos propres documents. Il fonctionne sans internet et vos données ne sortent pas de chez vous.</p>
  </div>
  <a class="btn btn-gold" href="entreprises.html">Découvrir le pack entreprise</a>
</section>

<section class="da" id="developer-dashboard" aria-labelledby="da-titre">
  <div class="da-in">
    <div class="da-texte">
      <h2 id="da-titre">Developer Dashboard&nbsp;: construisez nos outils avec nous.</h2>
      <p>Vous créez déjà des sites web, ou vous avez commencé à apprendre ? Entrez dans l'équipe : de vrais projets, des tâches à prendre, vos idées, nos réunions et votre carte de membre avec QR code.</p>
      <form class="da-forme" action="/developers/dashboard/#inscription" data-acces-developpeur>
        <label for="da-email">Votre e-mail</label>
        <div class="da-ligne"><input id="da-email" type="email" autocomplete="email" placeholder="nom@gmail.com"><button type="submit">Créer mon compte</button></div>
        <p class="da-erreur" role="alert"></p>
        <p class="da-regle">Pour entrer, créez votre compte, remplissez votre profil, puis réglez le droit d'entrée. L'espace s'ouvre quand le paiement est confirmé. Déjà membre ? <a href="/developers/dashboard/#connexion">Me connecter</a></p>
        <p class="da-prix"><strong>4 500 FCFA</strong> par personne, une seule fois</p>
      </form>
    </div>
    <figure class="da-carte">
      <img src="/assets/images/photos/carte-developpeur-exemple.webp" alt="Carte développeur Minta Services avec le nom, le numéro de membre et le QR code" width="700" height="1114" loading="lazy">
      <figcaption>Exemple de carte de membre</figcaption>
    </figure>
  </div>
</section>

<section class="ensemble" aria-labelledby="ensemble-titre">
  <h2 id="ensemble-titre">Nous contacter</h2>
  <div class="ensemble-grid">
    <a class="link-card" href="${wa('Bonjour Minta Academy, j’ai une question sur vos formations.')}" target="_blank" rel="noopener"><strong>Posez votre question sur WhatsApp</strong><span>Programme, prix, inscription : écrivez-nous au +223 77 29 52 59.</span></a>
    <a class="link-card" href="mailto:${EMAIL}"><strong>Écrivez-nous par e-mail</strong><span>${EMAIL}</span></a>
    <a class="link-card" href="https://ia.mintaservices.com" target="_blank" rel="noopener" data-mande-ia=""><strong>Demandez à Mande-IA</strong><span>L'assistant en ligne répond en bambara, en français et en anglais.</span></a>
  </div>
</section>`;
  return page({ title: 'Minta Academy : formation tech, cloud et IA, 100 % pratique', description: 'Votre site, votre serveur et votre IA, de A à Z : sécurité Gmail, domaine, serveur VPS, aaPanel, GitHub, Node.js, WhatsApp Business, Claude et Mande-IA en local.', body, current: 'cours' });
}

const tete = (sur, titre, texte = '', id = '') => `<div class="v-head">${sur ? `<p class="v-eyebrow">${sur}</p>` : ''}<h2${id ? ` id="${id}"` : ''}>${titre}</h2>${texte ? `<p>${texte}</p>` : ''}</div>`;

const chiffres = (liste) => `<ul class="v-stats" aria-label="En chiffres">${liste.map(([n, t]) => `<li><strong>${escape(n)}</strong><span>${escape(t)}</span></li>`).join('')}</ul>`;

const carteInfos = (titre, lignes, pied = '') => `<aside class="v-card-info" aria-label="${escape(titre)}">
  <p class="v-card-title"><span class="dot" aria-hidden="true"></span>${escape(titre)}</p>
  <dl>${lignes.map(([k, v]) => `<div><dt>${escape(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>
  ${pied}
</aside>`;

const vHero = ({ sur, accroche, intro, actions, carte }) => `<section class="v-hero">
  <div class="v-hero-in">
    <div class="v-hero-text">
      <p class="kicker"><span aria-hidden="true"></span>${sur}</p>
      <h1>${accroche}</h1>
      <p class="lead">${intro}</p>
      <div class="actions">${actions}</div>
    </div>
    ${carte}
  </div>
</section>`;

const faq = (liste) => `<section class="v-sec" aria-labelledby="faq-titre">
  ${tete('Questions fréquentes', 'Vous vous demandez peut-être…', '', 'faq-titre')}
  <div class="v-faq">${liste.map(([q, r]) => `<details><summary>${escape(q)}</summary><p>${escape(r)}</p></details>`).join('')}</div>
</section>`;

const etapes = (liste) => `<ol class="v-steps">${liste.map(([t, d], i) => `<li><span class="v-step-n">${i + 1}</span><strong>${escape(t)}</strong><span>${escape(d)}</span></li>`).join('')}</ol>`;

const remplace = (texte, vals) => texte.replace(/\{(\w+)\}/g, (_, k) => vals[k] ?? '');

const formulaire = ({ intro, champs }) => `<section class="inscription v-inscription" id="inscription" aria-labelledby="inscription-titre">
  <div>
    <p class="v-eyebrow">Pré-inscription</p>
    <h2 id="inscription-titre">Réservez votre place</h2>
    <p>Sans engagement. Le formulaire prépare un message WhatsApp : vous n'avez plus qu'à l'envoyer.</p>
  </div>
  <form class="form" data-inscription="${WHATSAPP}"${intro ? ` data-intro="${escape(intro)}"` : ''}>
    <label>Nom et prénom<input name="nom" required autocomplete="name"></label>
    <label>Numéro WhatsApp<input name="tel" type="tel" required autocomplete="tel" inputmode="tel" placeholder="+223 …"></label>
    ${champs}
    <label>Votre quartier ou votre ville <small>(facultatif)</small><input name="quartier" autocomplete="address-level2"></label>
    <button class="btn btn-gold" type="submit">Envoyer ma pré-inscription sur WhatsApp</button>
    <p class="form-note">Minta Services reçoit votre pré-inscription pour vous recontacter, puis WhatsApp s'ouvre avec votre message. Vos informations ne sont visibles de personne d'autre. Sans WhatsApp, écrivez à <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
  </form>
</section>`;

const select = (nom, label, options, requis = false) => `<label>${label}<select name="${nom}"${requis ? ' required' : ''}>${options.map((o) => `<option>${escape(o)}</option>`).join('')}</select></label>`;

function entreprises() {
  const E = C.ENT;
  const message = 'Bonjour, je souhaite installer Mande-IA dans ma structure. Nous sommes ___ personnes.';
  const devis = `<a class="btn btn-gold btn-shine" href="${wa(message)}" target="_blank" rel="noopener">Demander un devis sur WhatsApp</a>`;
  const body = `
${vHero({
    sur: 'Pack Mande-IA pour entreprises, écoles et administrations',
    accroche: E.accroche,
    intro: escape(E.intro),
    actions: `${devis}<a class="btn btn-ghost" href="mailto:${EMAIL}?subject=${encodeURIComponent('Pack Mande-IA entreprise')}">Écrire à ${EMAIL}</a>`,
    carte: `<figure class="terminal v-term" aria-label="Exemple : Mande-IA qui répond dans les locaux d'une entreprise, sans internet">
    <div class="term-bar"><i></i><i></i><i></i><span>Mande-IA · réseau interne</span></div>
    <pre class="term"><span class="t-ai">Employé&gt;</span> Quelle est la procédure pour un congé ?
<span class="t-answer">D'après le règlement intérieur (article 12), la demande se fait par écrit au moins 15 jours avant, auprès de votre responsable direct…</span></pre>
    <figcaption><span class="dot" aria-hidden="true"></span>Réponse tirée de vos documents, sans connexion</figcaption>
  </figure>`,
  })}
<div class="v-wrap">
${chiffres(E.chiffres)}
<section class="v-sec" aria-labelledby="pack-titre">
  ${tete('Ce que comprend le pack', 'Tout est installé, réglé et expliqué', 'C\'est l\'installation que Minta Academy enseigne dans la formation tech, faite pour vous par l\'équipe de Minta Services.', 'pack-titre')}
  <div class="v-grid v-grid-3">${E.pack.map(([t, d], i) => `<article class="v-tile"><span class="v-tile-n">${String(i + 1).padStart(2, '0')}</span><h3>${escape(t)}</h3><p>${escape(d)}</p></article>`).join('')}</div>
</section>
<section class="v-sec" aria-labelledby="pourqui-titre">
  ${tete('Pour qui', 'Pensé pour les structures du Mali', '', 'pourqui-titre')}
  <div class="v-grid v-grid-4">${E.pourQui.map(([t, d]) => `<article class="v-tile v-tile-soft"><h3>${escape(t)}</h3><p>${escape(d)}</p></article>`).join('')}</div>
</section>
<section class="v-sec" aria-labelledby="etapes-titre">
  ${tete('Comment ça se passe', 'Cinq étapes, sans surprise', '', 'etapes-titre')}
  ${etapes(E.etapes)}
</section>
<section class="v-band" aria-labelledby="donnees-titre">
  <div><p class="v-eyebrow">Vos données</p><h2 id="donnees-titre">Rien ne quitte vos locaux.</h2><p>${escape(E.donnees)}</p></div>
  <ul class="v-checks"><li>Fonctionne sans internet</li><li>Aucun envoi vers un service étranger</li><li>Comptes et droits gérés par vous</li></ul>
</section>
<section class="v-sec v-duo" aria-label="Matériel et prix">
  <article class="v-tile v-tile-soft"><h3>Le matériel</h3><p>${escape(E.materiel)}</p></article>
  <article class="v-tile v-tile-soft"><h3>Le prix</h3><p>${escape(E.prix)}</p></article>
</section>
<section class="v-cta" aria-labelledby="cta-titre">
  <h2 id="cta-titre">Parlons de votre projet</h2>
  <p>Dites-nous combien de personnes utiliseront Mande-IA et ce que vous voulez lui confier. Nous répondons sur WhatsApp.</p>
  <div class="actions">${devis}</div>
</section>
</div>`;
  return page({ title: 'Pack Mande-IA entreprise : IA locale sans internet, Minta Academy', description: E.description, body, current: 'entreprises' });
}

function bamako() {
  const T = C.TECH;
  const question = 'Bonjour, j’ai une question sur la formation tech Minta Academy.';
  const court = (iso) => jour(iso, { day: 'numeric', month: 'long', year: 'numeric' });
  const description = remplace(T.description, { debutCourt: jour(PROMO.debutISO, { day: 'numeric', month: 'long' }), finCourt: court(seancesISO[DERNIERE]) });
  const semaines = [0, 1, 2, 3].map((w) => `<div class="v-week"><p class="v-week-name">Semaine ${w + 1}</p><ol>${[0, 1].map((d) => {
    const n = w * 2 + d;
    const iso = seancesISO[n];
    return `<li${n === DERNIERE ? ' class="is-final"' : ''}><time datetime="${iso}"><span>${escape(jour(iso, { weekday: 'short' }))}</span><strong>${escape(jour(iso, { day: 'numeric' }))}</strong><span>${escape(jour(iso, { month: 'short' }))}</span></time><p><b>Séance ${n + 1}</b>${escape(T.seances[n][0])}</p></li>`;
  }).join('')}</ol></div>`).join('');
  const body = `
<section class="ph-hero" aria-labelledby="hero-titre">
  <div class="ph-slides" aria-hidden="true">
    <img class="on" src="/assets/images/photos/formation.webp" alt="" width="1200" height="675" fetchpriority="high">
    <img data-src="/assets/images/photos/solutions-informatiques.webp" alt="" width="1200" height="675">
    <img data-src="/assets/images/photos/intelligence-artificielle.webp" alt="" width="1200" height="675">
    <img data-src="/assets/images/photos/sites-web.webp" alt="" width="1200" height="675">
  </div>
  <div class="ph-in">
    <p class="ph-pill"><span aria-hidden="true"></span>Prochaine promotion : ${PROMO.debut}</p>
    <h1 id="hero-titre">${T.accroche}</h1>
    <p class="ph-lead">${escape(remplace(T.intro, { places: PROMO.places }))}</p>
    <div class="actions">
      <a class="btn btn-gold btn-shine" href="#inscription">Me pré-inscrire</a>
      <a class="btn btn-glass" href="${wa(question)}" target="_blank" rel="noopener">Poser une question sur WhatsApp</a>
    </div>
    <div class="ph-bars" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div>
  </div>
</section>
<div class="v-wrap">
${chiffres(T.chiffres)}
<div class="v-promo">${carteInfos('Promotion de janvier', [
    ['Début', escape(PROMO.debut)],
    ['Fin', `${escape(PROMO.fin)}, avec les projets`],
    ['Horaire', escape(PROMO.horaire)],
    ['Lieu', 'En présentiel, adresse envoyée sur WhatsApp'],
    ['Prix', `<b>${PROMO.prix}</b> · étudiants ${PROMO.prixEtudiant}`],
  ], `<p class="v-countdown" data-deadline="${PROMO.finInscriptionsISO}">Inscriptions jusqu'au ${escape(PROMO.finInscriptions)}, ou dès que les ${PROMO.places} places sont prises.</p>`)}</div>
<section class="v-sec" aria-labelledby="programme-titre">
  ${tete('Le programme', '8 séances, du compte Gmail à votre projet final', 'Chaque élève reçoit un manuel avec une page par séance et les supports de cours.', 'programme-titre')}
  <ol class="v-grid v-grid-3 v-sessions">${T.seances.map(([t, d, tag], i) => `<li class="v-tile${tag === 'Nouveau' ? ' is-new' : ''}"><div class="v-tile-top"><span class="v-tile-n">${String(i + 1).padStart(2, '0')}</span><span class="v-tag">${escape(tag)}</span></div><h3>${escape(t)}</h3><p>${escape(d)}</p></li>`).join('')}</ol>
</section>
<section class="v-sec" aria-labelledby="calendrier-titre">
  ${tete('Le calendrier', `Du ${escape(PROMO.debut)} au ${escape(PROMO.fin)}`, `Deux séances par semaine, ${escape(PROMO.horaire)}, pendant quatre semaines.`, 'calendrier-titre')}
  <div class="v-cal">${semaines}</div>
</section>
<section class="v-band" aria-labelledby="acquis-titre">
  <div><p class="v-eyebrow">À la fin</p><h2 id="acquis-titre">Vous repartez avec des outils qui tournent vraiment.</h2><p>Pas seulement des notes : des comptes, des services et du code à votre nom.</p></div>
  <ul class="v-checks v-checks-2">${T.acquis.map(([t, d]) => `<li><b>${escape(t)}</b> ${escape(d)}</li>`).join('')}</ul>
</section>
<section class="v-sec" aria-labelledby="formules-titre">
  ${tete('Les formules', 'Un prix clair, payé une fois', `Le domaine et le serveur ne sont pas compris : vous les créez et les payez vous-même, à votre nom, si vous le souhaitez. <a href="${C.NAMECHEAP}" target="_blank" rel="sponsored noopener">Acheter votre domaine sur Namecheap</a> <small>(lien partenaire : Minta Academy peut recevoir une commission, sans frais pour vous)</small>.`, 'formules-titre')}
  <div class="v-grid v-grid-4 v-prices">${T.formules.map((f) => `<article class="v-price${f.vedette ? ' is-star' : ''}">${f.vedette ? '<span class="v-ribbon">Le plus choisi</span>' : ''}<h3>${escape(f.nom)}</h3><p class="v-amount"><strong>${escape(f.prix)}</strong> ${escape(f.unite)}</p><p class="v-price-detail">${escape(f.detail)}</p><ul>${f.points.map((p) => `<li>${escape(p)}</li>`).join('')}</ul></article>`).join('')}</div>
</section>
<section class="v-sec" aria-labelledby="etapes-titre">
  ${tete('Comment ça se passe', 'De la pré-inscription à la première séance', '', 'etapes-titre')}
  ${etapes(T.etapes)}
</section>
${faq(T.faq)}
${formulaire({
    champs: [
      select('formule', 'Formule', T.formules.map((f) => f.option), true),
      select('dispo', 'Vos disponibilités', [`Promotion du ${PROMO.debut}, le week-end`, 'Une prochaine promotion, le week-end']),
      select('pc', 'Avez-vous un ordinateur ?', ['Oui', 'Non']),
      select('comptes', 'Votre domaine et votre serveur <small>(non compris dans le prix)</small>', ['Je les crée pendant la formation', 'Je note, je les crée plus tard', 'Je ne sais pas encore']),
    ].join('\n    '),
  })}
</div>`;
  return page({ title: `Formation tech Minta Academy en présentiel : début le ${sansJour(PROMO.debut)}, ${PROMO.places} places`, description, body, current: 'bamako' });
}

function anglais() {
  const A = C.EN;
  const question = 'Bonjour, j’ai une question sur le cours Practical English.';
  const description = remplace(A.description, { debutCourt: sansJour(ANGLAIS.debut) });
  const pause = ANGLAIS.pause ? ` Pause des fêtes du ${jour(ANGLAIS.pause.du, { day: 'numeric', month: 'long' })} au ${jour(ANGLAIS.pause.au, { day: 'numeric', month: 'long' })}.` : '';
  const body = `
${vHero({
    sur: `Prochain groupe : ${ANGLAIS.debut}`,
    accroche: A.accroche,
    intro: escape(A.intro),
    actions: `<a class="btn btn-gold btn-shine" href="#inscription">Me pré-inscrire</a><a class="btn btn-ghost" href="${wa(question)}" target="_blank" rel="noopener">Poser une question sur WhatsApp</a>`,
    carte: carteInfos('Prochain groupe', [
      ['Début', escape(ANGLAIS.debut)],
      ['Fin', escape(ANGLAIS.fin)],
      ['En salle', 'Samedi et dimanche à 10 h, en présentiel'],
      ['Chaque jour', 'Leçon et défis sur WhatsApp'],
      ['Prix', `<b>${ANGLAIS.prix}</b> par mois, sans frais d'inscription`],
    ], `<p class="v-countdown">${ANGLAIS.places} places par groupe, attribuées dans l'ordre des paiements.${escape(pause)}</p>`),
  })}
<div class="v-wrap">
${chiffres(A.chiffres)}
<section class="v-sec" aria-labelledby="semaine-titre">
  ${tete('Ta semaine', 'Un rythme simple, qui tient sur un téléphone', '', 'semaine-titre')}
  <div class="v-grid v-grid-4">${A.semaine.map(([j, o, d]) => `<article class="v-tile v-tile-soft"><p class="v-day">${escape(j)}</p><span class="v-tag">${escape(o)}</span><p>${escape(d)}</p></article>`).join('')}</div>
</section>
<section class="v-sec" aria-labelledby="mois-titre">
  ${tete('Ce que tu sauras faire', 'Trois mois, trois paliers', '', 'mois-titre')}
  <div class="v-grid v-grid-3">${A.mois.map(([m, t, d]) => `<article class="v-tile"><div class="v-tile-top"><span class="v-tile-n">${escape(m)}</span></div><h3>${escape(t)}</h3><p>${escape(d)}</p></article>`).join('')}</div>
</section>
<section class="v-sec" aria-labelledby="programme-titre">
  ${tete('Le programme', '12 semaines de thèmes concrets', '', 'programme-titre')}
  <ol class="v-weeks">${A.programme.map((t, i) => { const [titre, reste] = t.split(' : '); return `<li><span>Semaine ${i + 1}</span><strong>${escape(titre)}</strong><em>${escape(reste || '')}</em></li>`; }).join('')}</ol>
</section>
<section class="v-band" aria-labelledby="pourqui-titre">
  <div><p class="v-eyebrow">Pour qui</p><h2 id="pourqui-titre">Pour ceux qui ont des bases et veulent parler</h2><p>${escape(A.pourQui)}</p></div>
</section>
<section class="v-sec v-duo" aria-labelledby="prix-titre">
  <article class="v-price is-star"><h3 id="prix-titre">Cours complet, 3 mois</h3><p class="v-amount"><strong>${escape(ANGLAIS.prix.replace(' FCFA', ''))}</strong> FCFA / mois</p><p class="v-price-detail">Soit ${escape(ANGLAIS.total)} au total. Aucun frais d'inscription.</p><ul><li>36 leçons en salle et sur WhatsApp</li><li>Paiement mois par mois, sans prélèvement automatique</li><li>Orange Money, Moov Money ou Wave</li><li>Attestation de participation</li></ul></article>
  <article class="v-tile v-tile-soft"><h3>Ce qu'il te faut</h3><ul class="v-list">${A.materiel.map((m) => `<li>${escape(m)}</li>`).join('')}</ul><p class="v-note">Paie seulement sur un numéro envoyé par le WhatsApp officiel +223 77 29 52 59 : nous ne demandons jamais ton code secret.</p></article>
</section>
${faq(A.faq)}
${formulaire({
    intro: 'Bonjour Minta Academy, je souhaite me pré-inscrire au cours Practical English.',
    champs: select('niveau', 'Ton niveau en anglais', ['Je comprends un peu, mais je parle peu', 'Je parle un peu, avec des fautes', 'Je parle assez bien, je veux être plus à l\'aise'], true),
  })}
</div>`;
  return page({ title: 'Practical English : parler anglais avec confiance en 3 mois, Minta Academy', description, body, current: 'anglais' });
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
fs.writeFileSync(path.join(OUT, 'bamako', 'index.html'), `<!doctype html><meta charset="utf-8"><title>Formation tech Minta Academy</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE_URL}bamako.html"><meta http-equiv="refresh" content="0; url=../bamako.html"><script>location.replace('../bamako.html' + location.hash)</script><a href="../bamako.html">Formation tech Minta Academy</a>\n`);
// Les anciennes adresses des modules mènent à la formation tech : les supports sont réservés aux élèves inscrits.
for (const f of fs.readdirSync(path.join(ROOT, 'modules')).filter((n) => /^\d{2}-.+\.md$/.test(n))) {
  fs.writeFileSync(path.join(OUT, f.replace(/\.md$/, '.html')), `<!doctype html><meta charset="utf-8"><title>Formation tech Minta Academy</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE_URL}bamako.html"><meta http-equiv="refresh" content="0; url=bamako.html"><script>location.replace('bamako.html')</script><a href="bamako.html">Formation tech Minta Academy</a>\n`);
}
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'bamako.html', 'anglais.html', 'entreprises.html', 'conditions.html', 'remboursement.html'].map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log('Site généré dans site/ : accueil, formations, conditions, remboursements.');
