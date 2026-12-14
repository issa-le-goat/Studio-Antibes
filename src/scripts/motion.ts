// Animations du site. Principe : tout est lisible SANS ce script.
// - Le hero s'anime en CSS + un peu de JS natif (rien à télécharger, rien qui bloque).
// - GSAP, ScrollTrigger et Lenis ne servent qu'au reste de la page : ils sont chargés
//   quand le navigateur est inactif, pour ne pas peser sur le premier affichage.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---------- Toujours actif (pas du mouvement) ----------

// Reflet des cartes : un dégradé qui suit la souris
if (finePointer) {
  document.querySelectorAll<HTMLElement>('[data-glare]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

// Bouton « Commander » collant sur mobile, visible une fois le hero dépassé
const sticky = document.querySelector<HTMLElement>('[data-sticky-cta]');
const hero = document.querySelector('[data-hero]');
if (sticky) {
  if (!hero) sticky.dataset.show = 'true';
  else new IntersectionObserver(([e]) => { sticky.dataset.show = String(!e.isIntersecting); }).observe(hero);
}

if (!reduce) {
  document.documentElement.classList.add('motion');
  initHero();
  if (finePointer) initPointer();
  const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 300));
  const start = () => idle(() => { void initScroll(); }, { timeout: 2000 });
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
}

// ---------- Hero (natif) ----------
function initHero() {
  // Compteurs 48 h, 72 h, 390 €
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el, i) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? '';
    const start = performance.now() + 350 + i * 120;
    const dur = 1400;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / dur));
      el.textContent = `${Math.round(target * (1 - Math.pow(1 - t, 3)))}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  // La timeline et le titre s'animent en CSS (voir Hero.astro)

  // Mockup : alterne boulangerie / fleuriste (fondu CSS)
  const swap = document.querySelector<HTMLElement>('[data-swap]');
  if (swap) {
    const slides = [...swap.querySelectorAll<HTMLElement>('[data-slide]')];
    let i = 0;
    setInterval(() => {
      if (document.hidden) return;
      slides[i].dataset.state = 'out';
      slides[i].setAttribute('aria-hidden', 'true');
      i = (i + 1) % slides.length;
      slides[i].dataset.state = 'in';
      slides[i].removeAttribute('aria-hidden');
    }, 4500);
  }
}

// ---------- Souris : inclinaison 3D, boutons magnétiques, curseur ----------
function initPointer() {
  const tilt = document.querySelector<HTMLElement>('[data-tilt]');
  const zone = tilt?.closest<HTMLElement>('[data-hero]');
  if (tilt && zone) {
    zone.addEventListener('pointermove', (e) => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / innerWidth;
      const y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      tilt.style.transform = `perspective(1200px) rotateX(${clamp(-y * 14, 8)}deg) rotateY(${clamp(x * 18, 10)}deg)`;
    });
    zone.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
  }

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - (r.left + r.width / 2)) * 0.25}px ${(e.clientY - (r.top + r.height / 2)) * 0.35}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });

  // Curseur discret : le curseur natif reste visible
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.append(cursor);
  let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
  const loop = () => {
    cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
    cursor.style.translate = `${cx}px ${cy}px`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
  };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    cursor.classList.add('on');
    cursor.classList.toggle('link', !!(e.target as Element).closest?.('a, button, summary, label, [data-magnetic]'));
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('on'));
}

const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v)).toFixed(2);

// ---------- Défilement (GSAP + ScrollTrigger + Lenis, chargés en différé) ----------
async function initScroll() {
  const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
    import('gsap'), import('gsap/ScrollTrigger'), import('lenis'),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  // Rend la main au CSS après chaque apparition (ex. carte Vitrine agrandie en CSS)
  const CLEAR = 'transform,translate,rotate,scale,opacity';

  const lenis = new Lenis({ anchors: { offset: -72 }, lerp: 0.12 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // On n'anime que ce qui n'a pas encore été vu : rien ne disparaît sous les yeux du visiteur
  const below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.9;

  document.querySelectorAll<HTMLElement>('[data-split]').forEach((h) => {
    if (!below(h)) return;
    splitWords(h);
    gsap.from(h.querySelectorAll('.w > span'), {
      yPercent: 115, duration: 0.9, ease: 'expo.out', stagger: 0.05,
      scrollTrigger: { trigger: h, start: 'top 88%' },
    });
  });
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    if (!below(group)) return;
    gsap.from(group.children, {
      y: 28, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, clearProps: CLEAR,
      scrollTrigger: { trigger: group, start: 'top 85%' },
    });
  });
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (!below(el)) return;
    gsap.from(el, { y: 28, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: CLEAR, scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  // Démo fleuriste : la page défile dans le navigateur au survol
  if (finePointer) {
    document.querySelectorAll<HTMLElement>('[data-autoscroll]').forEach((vp) => {
      let tween: ReturnType<typeof gsap.to> | undefined;
      const host = vp.closest<HTMLElement>('[data-autoscroll-host]') ?? vp;
      host.addEventListener('mouseenter', () => {
        const max = vp.scrollHeight - vp.clientHeight;
        tween?.kill();
        tween = gsap.to(vp, { scrollTop: max, duration: Math.max(2, (max - vp.scrollTop) / 160), ease: 'none' });
      });
      host.addEventListener('mouseleave', () => {
        tween?.kill();
        tween = gsap.to(vp, { scrollTop: 0, duration: 0.9, ease: 'power3.inOut' });
      });
    });
  }
}

// Découpe un titre en mots enveloppés (<span class="w"><span>mot</span></span>).
// Un élément enfant (ex. <em>Google</em>) reste un seul bloc ; l'espace insécable
// (« Google ? ») colle au mot précédent. Le texte lu par les lecteurs d'écran est inchangé.
function splitWords(h: HTMLElement) {
  const nodes = [...h.childNodes];
  h.textContent = '';
  const wrap = (content: Node) => {
    const outer = document.createElement('span');
    outer.className = 'w';
    const inner = document.createElement('span');
    inner.append(content);
    outer.append(inner);
    h.append(outer);
  };
  for (const n of nodes) {
    if (n.nodeType === Node.TEXT_NODE) {
      const parts = (n.textContent ?? '').split(/([ \t\n\r]+)/);
      for (const p of parts) {
        if (!p) continue;
        const last = h.lastChild as HTMLElement | null;
        if (/^[ \t\n\r]+$/.test(p)) h.append(document.createTextNode(' '));
        else if (p.startsWith(' ') && last?.classList?.contains('w')) last.firstElementChild!.append(p);
        else wrap(document.createTextNode(p));
      }
    } else if (n.nodeName === 'BR') {
      h.append(n);
    } else {
      wrap(n);
    }
  }
}
