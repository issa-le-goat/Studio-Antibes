// Rue cliquable : chaque boutique ouvre la fenêtre de son site d'exemple (Exemples.astro).
// Sans JS, la rue reste une illustration (role="img") et rien ne fait semblant d'être cliquable.
const svg = document.querySelector<SVGSVGElement>('[data-rue]');
if (svg) {
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', 'Rue commerçante : choisissez une boutique pour voir un exemple de site');
  svg.classList.add('rue-on');
  document.querySelector<HTMLElement>('[data-rue-hint]')?.removeAttribute('hidden');

  // Le contenu des fenêtres attend dans un <template> (page plus légère au chargement). Il est créé
  // une fenêtre à la fois pendant les temps morts quand la rue approche, sinon à l'ouverture.
  const fill = (d: HTMLDialogElement) => {
    const tpl = d.querySelector('template');
    if (tpl) d.replaceChildren(tpl.content);
  };
  const dialogs = [...document.querySelectorAll<HTMLDialogElement>('dialog.exemple')];
  const idle = (f: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(f, { timeout: 2000 }) : setTimeout(f, 200));
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const next = () => { const d = dialogs.find((x) => x.querySelector('template')); if (d) { fill(d); idle(next); } };
    idle(next);
  }, { rootMargin: '100% 0px' });
  io.observe(svg);

  svg.querySelectorAll<SVGGElement>('[data-commerce]').forEach((g) => {
    const dlg = document.getElementById(`exemple-${g.dataset.commerce}`) as HTMLDialogElement | null;
    if (!dlg) return;
    g.setAttribute('role', 'button');
    g.setAttribute('tabindex', '0');
    g.setAttribute('aria-label', `Voir un exemple de site : ${g.dataset.label}`);
    const open = () => {
      fill(dlg);
      dlg.showModal();
      // rejoue la construction du site à chaque ouverture
      const host = dlg.querySelector<HTMLElement>('[data-build-host]');
      host?.classList.remove('play');
      void host?.offsetWidth;
      host?.classList.add('play');
    };
    g.addEventListener('click', open);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  // Clic sur le fond assombri : ferme
  dialogs.forEach((d) =>
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); }),
  );
}
