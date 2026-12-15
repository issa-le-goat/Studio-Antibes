// Moteur des animations au scroll (GSAP), chargé à la demande par motion.ts.
// Quatre gestes (.design/direction.md, « Mouvement v3 ») : lignes découpées, rideau,
// tracé à la craie, le scroll pilote. L'entrée du Hero, elle, est en CSS (global.css).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type Lenis from 'lenis';

// ---------- Animations ----------
gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'expo.out', duration: 1.1 });
const root = document.documentElement;
const $$ = <T extends Element = HTMLElement>(s: string, p: ParentNode = document) => [...p.querySelectorAll<T>(s)];
const show = (el: Element) => gsap.set(el, { opacity: 1, visibility: 'visible' });

const mm = gsap.matchMedia();
mm.add(
  {
    motion: '(prefers-reduced-motion: no-preference)',
    desktop: '(min-width: 768px)',
    pin: '(min-width: 1024px) and (min-height: 720px)',
  },
  (ctx) => {
    const { motion, desktop, pin } = ctx.conditions as Record<string, boolean>;
    if (!motion) {
      root.classList.remove('motion');
      return;
    }

    let lenis: Lenis | undefined;
    let tick: ((t: number) => void) | undefined;
    let alive = true;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        section(e.target as HTMLElement, pin, ctx, () => alive);
      }
    }, { rootMargin: '0px 0px 60% 0px' });

    // Performances : rien de lourd d'un bloc. Le Hero tout de suite, les épinglages dans une
    // tâche à part, puis chaque section seulement quand elle approche de l'écran.
    if (desktop) heroParallax();
    setTimeout(() => {
      if (!alive) return;
      // Sections listées avant les épinglages : un épinglage enveloppe sa section (.pin-spacer),
      // qui n'est alors plus « main > section » et ne serait jamais animée (titre de Méthode resté invisible).
      const sections = $$('main > section:not([data-hero])');
      ctx.add(() => { if (pin) { pinnedDemo(); pinnedFrise(); } });
      sections.forEach((sec) => io.observe(sec));
    }, 0);
    // Lenis (défilement lissé) : desktop seulement, chargé à part
    if (desktop) {
      import('lenis').then(({ default: L }) => {
        if (!alive) return;
        lenis = new L({ lerp: 0.1, anchors: { offset: -64 }, prevent: () => !!document.querySelector('dialog[open]') });
        lenis.on('scroll', ScrollTrigger.update);
        tick = (t) => lenis!.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      });
    }

    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh());

    return () => {
      alive = false;
      io.disconnect();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      root.classList.remove('motion');
    };
  },
);

// Parallaxe légère du Hero : la maquette remonte plus vite que le titre et chevauche la section bleue
function heroParallax() {
  const h = document.querySelector<HTMLElement>('[data-hero]');
  const fig = h?.querySelector<HTMLElement>('[data-hero-fig]');
  const title = h?.querySelector<HTMLElement>('h1');
  if (!h || !fig || !title) return;
  const st = { trigger: h, start: 'top top', end: 'bottom top', scrub: true };
  gsap.to(fig, { yPercent: -12, ease: 'none', scrollTrigger: st });
  gsap.to(title, { yPercent: 18, ease: 'none', scrollTrigger: st });
}

// Toutes les animations d'une section, créées quand elle approche de l'écran
// Chaque geste dans sa propre tâche : sur un téléphone lent, aucun bloc ne dépasse une image ou deux
function section(sec: HTMLElement, pin: boolean, ctx: gsap.Context, alive: () => boolean) {
  const gestes = [revealLines, curtains, chalk, (s: HTMLElement) => !pin && s.matches('[data-frise]') && friseSimple(s), rue];
  gestes.forEach((g) => setTimeout(() => alive() && ctx.add(() => g(sec)), 0));
}

// Geste 1 : titres en lignes découpées
function revealLines(scope: ParentNode) {
  $$('[data-reveal-lines]', scope).forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
      onSplit(self) {
        show(el);
        return gsap.from(self.lines, {
          yPercent: 115, stagger: 0.09, duration: 1.2,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
  });
  // Ce qui accompagne un titre (étiquette, chapô) monte juste après lui
  $$('[data-reveal]', scope).forEach((el) => {
    show(el);
    gsap.from(el, { y: 24, autoAlpha: 0, duration: 0.9, delay: 0.15, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}

// Geste 2 : rideau de bas en haut, le contenu dézoome
function curtains(scope: ParentNode) {
  $$('[data-clip]', scope).forEach((el) => {
    show(el);
    const st = { trigger: el, start: 'top 82%', once: true };
    gsap.from(el, { clipPath: 'inset(100% 0% 0% 0% round 16px)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: st });
    const inner = el.querySelector('[data-clip-inner]') ?? el.firstElementChild;
    if (inner) gsap.from(inner, { scale: 1.1, duration: 1.6, scrollTrigger: st });
  });
  // Geste 2 bis : tranches (principe emprunté à Floema) : les volets se lèvent en décalé
  $$('[data-slices]', scope).forEach((el) => {
    gsap.to(el.children, {
      scaleY: 0, transformOrigin: 'top', duration: 1.1, ease: 'expo.inOut', stagger: 0.09,
      scrollTrigger: { trigger: el.parentElement, start: 'top 75%', once: true },
      onComplete: () => el.remove(),
    });
  });
  // La fiche d'identité se pose sur son œillet
  $$('[data-fiche]', scope).forEach((el) => {
    show(el);
    gsap.from(el, { rotation: -7, y: 60, autoAlpha: 0, transformOrigin: '1.5rem 50%', duration: 1.4, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
}

// Geste 3a : les points de conduite de l'ardoise se tracent à la craie, au rythme du scroll
function chalk(scope: ParentNode) {
  $$('[data-chalk]', scope).forEach((block) => {
    const dots = $$('.leader-dots', block);
    if (!dots.length) return;
    gsap.fromTo(dots, { scaleX: 0 }, {
      scaleX: 1, transformOrigin: 'left center', ease: 'none', stagger: 0.25,
      scrollTrigger: { trigger: block, start: 'top 85%', end: 'top 35%', scrub: 0.6 },
    });
  });
  // Les colonnes de prix arrivent l'une après l'autre
  $$('[data-stagger]', scope).forEach((list) => {
    const items = [...list.children];
    items.forEach(show);
    gsap.from(items, { y: 48, autoAlpha: 0, stagger: 0.12, duration: 1.1, scrollTrigger: { trigger: list, start: 'top 80%', once: true } });
  });
}

// Geste 4a : la page du fleuriste défile dans son navigateur, piloté par le scroll
function pinnedDemo() {
  const fig = document.querySelector<HTMLElement>('[data-demo]');
  const page = fig?.querySelector<HTMLElement>('.autoscroll-page');
  const vp = page?.parentElement;
  if (!fig || !page || !vp) return;
  delete fig.dataset.autoscrollHost; // le survol CSS laisse la main au scroll
  const hint = fig.querySelector<HTMLElement>('[data-demo-hint]');
  if (hint) hint.textContent = 'Continuez à défiler : la page suit';
  const bar = fig.querySelector<HTMLElement>('[data-demo-bar]');
  const dist = () => page.scrollHeight - vp.clientHeight;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: fig, start: 'center center+=32', end: () => `+=${dist() * 1.4}`,
      scrub: 0.8, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
    },
  });
  tl.to(page, { y: () => -dist() }, 0);
  if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center' }, 0);
}

// Geste 4b : la frise des trois jours se trace, chaque jour s'allume quand le trait l'atteint
function pinnedFrise() {
  const sec = document.querySelector<HTMLElement>('[data-frise]');
  if (!sec) return;
  const line = sec.querySelector<HTMLElement>('[data-frise-line]');
  const steps = $$('[data-frise-step]', sec);
  if (!line || !steps.length) return;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sec, start: 'top top+=64', end: '+=110%', scrub: 0.6, pin: true, anticipatePin: 1 },
  });
  tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', duration: 3 }, 0);
  steps.forEach((s, i) => {
    const big = s.querySelector('[data-frise-day]');
    tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.4 }, i * 1.05);
    if (big) tl.fromTo(big, { yPercent: 40 }, { yPercent: 0, duration: 0.6, ease: 'expo.out' }, i * 1.05);
  });
  tl.to({}, { duration: 0.4 }); // petit temps de lecture avant de lâcher la section
}

// Sans épinglage (tablette, petits écrans) : chaque jour monte à son tour
function friseSimple(sec: HTMLElement) {
  const line = sec.querySelector<HTMLElement>('[data-frise-line]');
  if (line) gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left center', duration: 1.6, scrollTrigger: { trigger: line, start: 'top 85%', once: true } });
  $$('[data-frise-step]', sec).forEach((s) => {
    gsap.from(s, { y: 40, autoAlpha: 0, duration: 1.1, scrollTrigger: { trigger: s, start: 'top 85%', once: true } });
  });
}

// Geste 3 : la rue se dessine au trait, se remplit, puis les vitrines s'allument une à une (scrub)
function rue(scope: ParentNode) {
  const svg = scope.querySelector<SVGSVGElement>('[data-rue]');
  if (!svg) return;
  const traits = $$<SVGElement>('.t', svg);
  const lits = $$<SVGElement>('.lit', svg);
  // Départs explicites, sans rendu immédiat : l'état initial est déjà en CSS (global.css).
  // Sinon GSAP lit puis réécrit le style de chaque trait d'un bloc (≈ 300 ms sur un téléphone lent).
  const tl = gsap.timeline({
    defaults: { ease: 'none', immediateRender: false },
    scrollTrigger: { trigger: svg, start: 'top 95%', end: 'bottom 80%', scrub: 0.6 },
  });
  tl.fromTo(traits, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: { amount: 1 } })
    .fromTo(traits, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.6, stagger: { amount: 0.6 } }, 1)
    .fromTo($$('.rue-txt', svg), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.5)
    .fromTo(lits, { fill: '#0e1838' }, { fill: '#ffcf7a', duration: 0.3, stagger: { amount: 1, from: 'random' } }, 1.7)
    .fromTo(traits, { strokeOpacity: 0.9 }, { strokeOpacity: 0.18, duration: 0.5 }, 2.4);
}
