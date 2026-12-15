// Rue cliquable : chaque boutique ouvre la fenêtre de son site d'exemple (Exemples.astro).
// Sans JS, la rue reste une illustration (role="img") et rien ne fait semblant d'être cliquable.
const svg = document.querySelector<SVGSVGElement>('[data-rue]');
if (svg) {
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', 'Rue commerçante : choisissez une boutique pour voir un exemple de site');
  svg.classList.add('rue-on');
  document.querySelector<HTMLElement>('[data-rue-hint]')?.removeAttribute('hidden');

  svg.querySelectorAll<SVGGElement>('[data-commerce]').forEach((g) => {
    const dlg = document.getElementById(`exemple-${g.dataset.commerce}`) as HTMLDialogElement | null;
    if (!dlg) return;
    g.setAttribute('role', 'button');
    g.setAttribute('tabindex', '0');
    g.setAttribute('aria-label', `Voir un exemple de site : ${g.dataset.label}`);
    const open = () => {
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
  document.querySelectorAll<HTMLDialogElement>('dialog.exemple').forEach((d) =>
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); }),
  );
}
