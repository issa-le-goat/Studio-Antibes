// Seul script de la page d'accueil : le bouton « Commander » collant sur mobile,
// visible entre le hero et la section Contact (qui a son propre bouton : un seul
// appel principal par écran). Les animations sont en CSS et respectent prefers-reduced-motion.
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
