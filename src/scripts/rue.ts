// Rue cliquable : chaque boutique ouvre la fenêtre de son site d'exemple (Exemples.astro).
// Sans JS, la rue reste une illustration (role="img") et rien ne fait semblant d'être cliquable.
const svg = document.querySelector<SVGSVGElement>('[data-rue]');
if (svg) {
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', 'Rue commerçante : choisissez une boutique pour voir un exemple de site');
  svg.classList.add('rue-on');
  document.querySelector<HTMLElement>('[data-rue-hint]')?.removeAttribute('hidden');

  // Le cadre des fenêtres attend dans un <template> (page plus légère au chargement). Il est créé
  // une fenêtre à la fois pendant les temps morts quand la rue approche, sinon à l'ouverture.
  // Le site d'exemple lui-même (≈ 900 éléments) reste dans un second <template data-page> : il n'entre
  // dans la fenêtre qu'une fois celle-ci affichée, et en ressort à la fermeture. Le clic ne calcule
  // ainsi que le cadre et s'affiche tout de suite (réactivité), le site arrive avec sa construction.
  const fill = (d: HTMLDialogElement) => {
    const tpl = d.querySelector(':scope > template') as HTMLTemplateElement | null;
    if (tpl) d.replaceChildren(tpl.content);
  };
  const dialogs = [...document.querySelectorAll<HTMLDialogElement>('dialog.exemple')];
  const idle = (f: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(f, { timeout: 2000 }) : setTimeout(f, 200));
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const next = () => { const d = dialogs.find((x) => x.querySelector(':scope > template')); if (d) { fill(d); idle(next); } };
    idle(next);
  }, { rootMargin: '100% 0px' });
  io.observe(svg);
  const after = (f: () => void) => requestAnimationFrame(() => requestAnimationFrame(f)); // après l'image du clic
  const rangés = new WeakMap<HTMLDialogElement, DocumentFragment>();
  // Ouverture en popover (couche supérieure, Échap et clic sur le fond ferment) plutôt qu'avec showModal :
  // showModal rend toute la page inerte, ce qui recalcule le style de ses ≈ 900 éléments pendant le clic.
  // La fenêtre reste modale pour le visiteur : fond assombri sur toute la page, page bloquée, focus gardé
  // dans la fenêtre, aria-modal, puis focus rendu à la boutique. Sans popover (anciens navigateurs) : showModal.
  const pop = 'showPopover' in HTMLElement.prototype;
  const isOpen = (d: HTMLDialogElement) => d.open || (pop && d.matches(':popover-open'));
  const close = (d: HTMLDialogElement) => (pop ? d.hidePopover() : d.close());
  const focusables = (d: HTMLElement) => [...d.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter((el) => el.getClientRects().length);
  let ouvreur: HTMLElement | null = null;

  svg.querySelectorAll<SVGGElement>('[data-commerce]').forEach((g) => {
    const dlg = document.getElementById(`exemple-${g.dataset.commerce}`) as HTMLDialogElement | null;
    if (!dlg) return;
    g.setAttribute('role', 'button');
    g.setAttribute('tabindex', '0');
    g.setAttribute('aria-label', `Voir un exemple de site : ${g.dataset.label}`);
    const open = () => {
      fill(dlg);
      ouvreur = g as unknown as HTMLElement;
      if (pop) { dlg.showPopover(); dlg.querySelector('button')?.focus(); } else dlg.showModal();
      // Page derrière bloquée : style en ligne sur <html> (un html:has(dialog[open]) recalculait tout le document)
      document.documentElement.style.overflow = 'hidden';
      const host = dlg.querySelector<HTMLElement>('[data-build-host]');
      host?.classList.remove('play');
      after(() => {
        if (!isOpen(dlg)) return;
        const scroll = dlg.querySelector<HTMLElement>('.demo-scroll');
        const tpl = scroll?.querySelector<HTMLTemplateElement>('template[data-page]');
        const page = tpl ? tpl.content : rangés.get(dlg);
        tpl?.remove();
        if (scroll && page) { scroll.scrollTop = 0; scroll.append(page); }
        host?.classList.add('play'); // rejoue la construction du site à chaque ouverture
      });
    };
    g.addEventListener('click', open);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });

  const fermée = (d: HTMLDialogElement) => {
    document.documentElement.style.removeProperty('overflow');
    if (pop) ouvreur?.focus();
    // Le site d'exemple sort de la page jusqu'à la prochaine ouverture
    const scroll = d.querySelector<HTMLElement>('.demo-scroll');
    if (!scroll?.firstElementChild || scroll.querySelector('template[data-page]')) return;
    const page = document.createDocumentFragment();
    page.append(...scroll.childNodes);
    rangés.set(d, page);
  };
  dialogs.forEach((d) => {
    if (pop) {
      d.popover = 'auto';
      d.setAttribute('aria-modal', 'true');
      d.addEventListener('toggle', (e) => { if ((e as ToggleEvent).newState === 'closed') fermée(d); });
      // Bouton « Fermer » (form method="dialog") : ferme le popover
      d.addEventListener('submit', (e) => { e.preventDefault(); close(d); });
      // Le focus reste dans la fenêtre (Tab et Maj+Tab bouclent)
      d.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;
        const f = focusables(d);
        if (!f.length) return;
        const [first, last] = [f[0], f[f.length - 1]];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
    } else d.addEventListener('close', () => fermée(d));
    // Clic sur le fond assombri : ferme
    d.addEventListener('click', (e) => { if (e.target === d) close(d); });
  });
  if (pop) document.addEventListener('focusin', (e) => {
    const d = dialogs.find(isOpen);
    if (d && !d.contains(e.target as Node)) focusables(d)[0]?.focus();
  });
}
