// Seul script chargé d'emblée (quelques lignes) :
// 1. le bouton « Commander » collant sur mobile ;
// 2. le mouvement. html.motion est posée dans le <head> (Base.astro) quand le visiteur accepte
//    le mouvement : l'entrée du Hero est alors jouée en CSS dès la première image.
//    GSAP (≈ 50 Ko gzip) n'est chargé qu'à la première interaction (scroll, clic, touche), ou tout
//    de suite si la page s'ouvre déjà défilée : son évaluation ne bloque pas le chargement (TBT).
//    S'il ne charge pas, html.motion saute et tout s'affiche.
// ---------- Bouton « Commander » collant sur mobile (inchangé) ----------
const sticky = document.querySelector<HTMLElement>('[data-sticky-cta]');
const zones = ['[data-hero]', '#contact'].map((s) => document.querySelector(s)).filter(Boolean) as Element[];
if (sticky) {
  if (!zones.length) sticky.dataset.show = 'true';
  else {
    const visibles = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
      sticky.dataset.show = String(visibles.size === 0);
    });
    zones.forEach((z) => io.observe(z));
  }
}

// ---------- Mouvement ----------
const root = document.documentElement;
if (root.classList.contains('motion')) {
  root.classList.add('motion-ready'); // désarme le filet de sécurité du <head>
  // Entrée du Hero : la construction ne démarre que quand la maquette est à l'écran (sur mobile, plus bas)
  const fig = document.querySelector('[data-hero-fig]');
  if (fig) {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { fig.classList.add('play'); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(fig);
  }
  let loaded = false;
  const evts = ['scroll', 'wheel', 'pointerdown', 'keydown', 'touchstart'] as const;
  const load = () => {
    if (loaded) return;
    loaded = true;
    evts.forEach((e) => removeEventListener(e, load));
    import('./anim').catch(() => root.classList.remove('motion'));
  };
  if (scrollY > 0 || location.hash) load();
  else evts.forEach((e) => addEventListener(e, load, { passive: true, once: true }));
}

// ---------- Dates réelles dans la carte du Hero (sans JS : « 48 h », « 72 h ») ----------
const fmt = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
document.querySelectorAll<HTMLElement>('[data-date]').forEach((el) => {
  const d = new Date();
  d.setDate(d.getDate() + Number(el.dataset.date));
  el.textContent = fmt.format(d);
});
