// Seul script chargé d'emblée sur l'accueil : le bouton « Commander » collant sur mobile,
// le mouvement (plus bas) et les dates réelles du Hero.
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
// Tout le mouvement est en CSS (global.css), sans GSAP ni défilement lissé :
// - entrées « une fois » : une classe .in posée ici quand l'élément arrive à l'écran, puis keyframes CSS ;
// - effets liés au défilement (points de craie, parallaxe, rue, épinglages) : animations CSS pilotées
//   par le défilement (animation-timeline), jouées par le compositeur, sans JavaScript à chaque image.
// Seul SplitText (découpe des titres en lignes, ≈ 7 Ko) est chargé, quand un titre approche.
// html.motion (et html.pin, épinglages sur grand écran) sont posées dans le <head> (Base.astro).
const root = document.documentElement;
if (root.classList.contains('motion')) {
  root.classList.add('motion-ready'); // désarme le filet de sécurité du <head>
  const $$ = (s: string, p: ParentNode = document) => [...p.querySelectorAll<HTMLElement>(s)];
  // Appelle fn une fois quand l'élément franchit la ligne (marge basse négative = « top 88 % »),
  // ou tout de suite s'il est déjà au-dessus (page ouverte défilée, ancre).
  const when = (els: Element[], margin: string, fn: (el: HTMLElement) => void) => {
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
        io.unobserve(e.target);
        fn(e.target as HTMLElement);
      }
    }, { rootMargin: `0px 0px ${margin} 0px` });
    els.forEach((el) => io.observe(el));
  };
  const play = (el: HTMLElement) => el.classList.add('in');

  // Entrée du Hero : la construction ne démarre que quand la maquette est à l'écran (sur mobile, plus bas)
  const fig = document.querySelector('[data-hero-fig]');
  if (fig) {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { fig.classList.add('play'); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(fig);
  }

  // Étiquettes et chapôs, fiche d'identité, colonnes de prix, volets de la démo, frise sans épinglage
  when($$('[data-reveal]'), '-10%', play);
  when($$('[data-fiche]'), '-15%', play);
  when($$('[data-stagger]'), '-20%', (el) => {
    [...el.children].forEach((c, k) => (c as HTMLElement).style.setProperty('--k', String(k)));
    play(el);
  });
  when($$('[data-demo]'), '-25%', play);
  when($$('[data-frise-line], [data-frise-step]'), '-15%', play);

  // Effet piloté par le scroll de la rue : une fois tracée, on la détache (.done) pour que le
  // navigateur cesse de la recalculer à chaque image. Elle reste dans son état final (allumée).
  const fini = (els: Element[], margin: string) => {
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.intersectionRatio < 0.99 && e.boundingClientRect.bottom > 0) continue;
        io.unobserve(e.target);
        e.target.classList.add('done');
      }
    }, { rootMargin: `0px 0px ${margin} 0px`, threshold: [0, 0.99, 1] });
    els.forEach((el) => io.observe(el));
  };
  fini($$('[data-rue]'), '-25%'); // fin du tracé : bas de la rue à 75 % de l'écran
  when($$('[data-chalk]'), '-20%', (el) => el.classList.add('chalk-in'));

  // Titres : découpés en lignes masquées (SplitText) quand ils approchent, puis chaque ligne monte
  const titres = $$('[data-reveal-lines]');
  if (titres.length) {
    let lib: Promise<typeof import('gsap/SplitText')> | undefined;
    const near = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
        const el = e.target as HTMLElement;
        near.unobserve(el);
        lib ??= import('gsap/SplitText');
        lib.then(({ SplitText }) => {
          SplitText.create(el, {
            type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
            onSplit(self) { self.lines.forEach((l, i) => (l as HTMLElement).style.setProperty('--i', String(i))); },
          });
          when([el], '-12%', (t) => { play(t); setTimeout(() => t.classList.add('done'), 2000); });
        }).catch(() => play(el));
      }
    }, { rootMargin: '0px 0px 60% 0px' });
    titres.forEach((t) => near.observe(t));
  }

  // Épinglages (grand écran) : la frise est en CSS seul ; la démo a besoin de ses mesures
  const pinMQ = matchMedia('(min-width: 1024px) and (min-height: 720px)');
  const scrollTl = CSS.supports('animation-timeline: view()');
  const wrap = document.querySelector<HTMLElement>('[data-pin-demo]');
  const demo = wrap?.querySelector<HTMLElement>('[data-demo]');
  const page = demo?.querySelector<HTMLElement>('.autoscroll-page');
  const hint = demo?.querySelector<HTMLElement>('[data-demo-hint]');
  const hintText = hint?.textContent ?? '';
  const pinDemo = () => {
    const on = scrollTl && pinMQ.matches;
    root.classList.toggle('pin', on);
    if (!wrap || !demo || !page) return;
    if (!on) {
      wrap.classList.remove('pinned');
      demo.dataset.autoscrollHost = '';
      if (hint) hint.textContent = hintText;
      return;
    }
    const d = page.scrollHeight - page.parentElement!.clientHeight;
    wrap.style.setProperty('--fh', `${demo.offsetHeight}px`);
    wrap.style.setProperty('--d', `${d}px`);
    wrap.style.setProperty('--t', `${Math.round(d * 1.4)}px`);
    wrap.classList.add('pinned');
    delete demo.dataset.autoscrollHost; // le survol laisse la main au défilement
    if (hint) hint.textContent = 'Continuez à défiler : la page suit';
  };
  const idle = (f: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 300));
  // document.fonts.ready seulement après le premier rendu : lu pendant l'évaluation du module, il forçait
  // la première mise en page complète de la page à l'intérieur du script (≈ 400 ms bloquants sur un téléphone lent).
  idle(() => { pinDemo(); document.fonts?.ready.then(() => idle(pinDemo)); });
  let rt = 0;
  addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(pinDemo, 200); }, { passive: true });
}

// ---------- Dates réelles dans la carte du Hero (sans JS : « 48 h », « 72 h ») ----------
const fmt = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
document.querySelectorAll<HTMLElement>('[data-date]').forEach((el) => {
  const d = new Date();
  d.setDate(d.getDate() + Number(el.dataset.date));
  el.textContent = fmt.format(d);
});
