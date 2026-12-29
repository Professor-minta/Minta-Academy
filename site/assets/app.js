(() => {
  const KEY = 'ma-progres';
  const root = document.documentElement;
  root.classList.add('js');

  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const write = (data) => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} };

  function paintProgress() {
    const done = read();
    document.querySelectorAll('[data-module]').forEach((el) => {
      if (el.tagName === 'ARTICLE') return;
      el.classList.toggle('is-done', Boolean(done[el.dataset.module]));
    });
    const steps = [...document.querySelectorAll('.step')];
    const line = document.querySelector('.progress-line');
    const resume = document.querySelector('[data-resume]');
    if (steps.length && line) {
      const count = steps.filter((s) => done[s.dataset.module]).length;
      line.hidden = count === 0;
      line.textContent = count === steps.length ? 'Bravo, tu as terminé les 10 modules.' : `Ta progression : ${count} module${count > 1 ? 's' : ''} terminé${count > 1 ? 's' : ''} sur ${steps.length}.`;
      const next = steps.find((s) => !done[s.dataset.module]);
      if (resume && count > 0 && next) {
        resume.href = next.querySelector('a').getAttribute('href');
        resume.textContent = `Continuer avec le module ${next.querySelector('.step-num').textContent}`;
      }
    }
    document.querySelectorAll('[data-done]').forEach((button) => {
      const on = Boolean(done[button.dataset.done]);
      button.setAttribute('aria-pressed', String(on));
      button.textContent = on ? 'Module terminé' : 'J’ai terminé ce module';
    });
  }

  document.querySelectorAll('[data-done]').forEach((button) => {
    button.addEventListener('click', () => {
      const done = read();
      if (done[button.dataset.done]) delete done[button.dataset.done];
      else done[button.dataset.done] = new Date().toISOString().slice(0, 10);
      write(done);
      paintProgress();
    });
  });
  paintProgress();

  document.querySelectorAll('.copy').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = button.parentElement.querySelector('code').innerText;
      try { await navigator.clipboard.writeText(text); button.textContent = 'Copié'; }
      catch { button.textContent = 'Sélectionne le texte'; }
      setTimeout(() => { button.textContent = 'Copier'; }, 1800);
    });
  });

  const inscription = document.querySelector('[data-inscription]');
  if (inscription) inscription.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(inscription);
    const value = (name) => String(data.get(name) || '').trim();
    const lines = [
      inscription.dataset.intro || 'Bonjour Minta Academy, je souhaite me pré-inscrire à la formation tech en présentiel.',
      '',
      `Nom : ${value('nom')}`,
      `WhatsApp : ${value('tel')}`
    ];
    for (const [name, label] of [['formule', 'Formule'], ['niveau', 'Niveau en anglais'], ['dispo', 'Disponibilités'], ['pc', 'Ordinateur portable'], ['comptes', 'Domaine et serveur']]) {
      if (value(name)) lines.push(`${label} : ${value(name)}`);
    }
    if (value('quartier')) lines.push(`Quartier ou ville : ${value('quartier')}`);
    const cible = `https://wa.me/${inscription.dataset.inscription}?text=${encodeURIComponent(lines.join('\n'))}`;
    const formule = value('formule');
    const offre = value('niveau') ? 'practical-english' : /étudiant/i.test(formule) ? 'formation-etudiant' : /atelier/i.test(formule) ? 'formation-atelier' : /entreprise/i.test(formule) ? 'formation-entreprise' : 'formation-tech';
    const attente = (ms) => new Promise((ok) => { setTimeout(ok, ms); });
    const envoi = fetch('https://ia.mintaservices.com/api/demandes', {
      method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ offre, nom: value('nom'), whatsapp: value('tel'), ville: value('quartier'), note: lines.slice(4).join('\n'), source: 'Minta Academy' })
    }).catch(() => {});
    if (typeof window.mintaPixel === 'function') window.mintaPixel('Lead', { content_name: formule || 'formation-tech', currency: 'XOF' });
    const bouton = inscription.querySelector('button[type="submit"]');
    bouton.disabled = true;
    Promise.all([attente(350), Promise.race([envoi, attente(2500)])]).then(() => { bouton.disabled = false; window.location.href = cible; });
  });

  const theme = document.querySelector('.theme');
  if (theme) theme.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('ma-theme', root.dataset.theme); } catch {}
  });

  const typed = document.querySelector('.t-type');
  if (typed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const full = typed.dataset.text;
    const lines = [...document.querySelectorAll('.t-line')];
    typed.textContent = '';
    typed.classList.add('caret');
    let i = 0;
    const tick = () => {
      typed.textContent = full.slice(0, ++i);
      if (i < full.length) return setTimeout(tick, 38 + Math.random() * 40);
      typed.classList.remove('caret');
      lines.forEach((line, n) => setTimeout(() => line.classList.add('is-on'), 600 + n * 1100));
    };
    setTimeout(tick, 500);
  } else {
    document.querySelectorAll('.t-line').forEach((line) => line.classList.add('is-on'));
  }
})();

(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const groupes = new Map();
  document.querySelectorAll('.pro, .ollama-in, .ph-facts li, .sign-img, .sign-in > div, .ensemble h2, .link-card, .ent-head, .prose > h2, .prose > .table, .inscription, .facts li, .v-head, .v-tile, .v-price, .v-steps li, .v-week, .v-band, .v-cta, .v-faq details, .v-weeks li').forEach((el) => {
    const rang = groupes.get(el.parentElement) || 0;
    groupes.set(el.parentElement, rang + 1);
    el.style.setProperty('--d', `${Math.min(rang, 5) * 0.08}s`);
    el.classList.add('reveal');
  });
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
})();

(() => {
  const el = document.querySelector('.v-countdown[data-deadline]');
  if (!el) return;
  const fin = new Date(`${el.dataset.deadline}T23:59:59Z`);
  const reste = fin - Date.now();
  const jours = Math.ceil(reste / 86400000);
  if (reste < 0) { el.innerHTML = '<strong>Inscriptions closes</strong> pour cette promotion. Pré-inscris-toi pour la prochaine.'; return; }
  const texte = jours <= 1 ? 'Dernier jour' : `Plus que ${jours} jours`;
  el.innerHTML = `<strong>${texte}</strong> pour t'inscrire. ${el.textContent}`;
})();


(() => {
  const bar = document.querySelector('.scroll-bar');
  const top = document.querySelector('.top');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    if (top) top.classList.toggle('is-scrolled', scrollY > 8);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

(() => {
  const hero = document.querySelector('.ph-hero');
  if (!hero) return;
  const imgs = [...hero.querySelectorAll('.ph-slides img')];
  const bars = [...hero.querySelectorAll('.ph-bars i')];
  imgs.forEach((img) => { if (img.dataset.src) { const load = () => { img.src = img.dataset.src; }; 'requestIdleCallback' in window ? requestIdleCallback(load) : setTimeout(load, 1500); } });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || imgs.length < 2) return;
  let i = 0;
  const show = (n) => {
    bars.forEach((b, k) => { b.classList.remove('on'); b.classList.toggle('done', k < n); });
    imgs[i].classList.remove('on');
    i = n;
    imgs[i].classList.add('on');
    void bars[i].offsetWidth;
    bars[i].classList.add('on');
  };
  let timer = setInterval(() => show((i + 1) % imgs.length), 6000);
  bars.forEach((b, k) => b.addEventListener('click', () => { clearInterval(timer); show(k); timer = setInterval(() => show((i + 1) % imgs.length), 6000); }));
})();
