# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Studio Antibes
**Generated:** 2026-12-14 12:47:56
**Category:** Hyperlocal Services
**Token files:** `tokens.json` (W3C Design Tokens Community Group JSON).
**CSS variables:** `tokens.css` (`:root` custom properties).
Token files are master-level only; `--page` overrides do not emit tokens.
**Design Dials:** Variance 4/10 (Balanced / Modern) | Motion 3/10 (Subtle) | Density 4/10 (Standard)

---

## Global Rules

### Color Palette

> Source de vérité : le bloc `@theme` de `src/styles/global.css`. La palette générée par ui-ux-pro-max (vert `#059669` + orange `#EA580C`, Inter) a été rejetée, voir `.design/decisions.md` : on garde la marque d'Issa.

| Rôle | Hex | CSS Variable |
|------|-----|--------------|
| Page (papier sable) | `#F5F0E6` | `--color-paper` |
| Carte | `#FBF8F2` | `--color-card` |
| Surface relevée / survol secondaire | `#EBE4D6` | `--color-raised` |
| Texte | `#1E1A15` | `--color-ink` |
| Texte secondaire | `#574E43` | `--color-ink-2` |
| Texte atténué | `#6E6457` | `--color-ink-3` |
| Bordure | `rgb(30 26 21 / 0.1)` | `--color-line` |
| Bleu Méditerranée (liens, chiffres clés, focus) | `#0B3D91` | `--color-med` |
| Bleu Méditerranée foncé | `#072A66` | `--color-med-dark` |
| Bleu Méditerranée doux | `#E6EBF3` | `--color-med-soft` |
| Corail (bouton d'action principal uniquement) | `#FF6B4A` | `--color-coral` |
| Corail survol | `#FF8A6E` | `--color-coral-hi` |
| Corail texte (lisible sur sable) | `#A8361C` | `--color-coral-ink` |
| Bleu nuit (section sombre, texte sur corail) | `#0B1430` | `--color-night` |
| Bleu nuit 2 | `#070D22` | `--color-night-2` |
| Bleu nuit 3 | `#131D3D` | `--color-night-3` |
| Brume (texte sur bleu nuit) | `#AAB4CC` | `--color-mist` |
| Ardoise (section tarifs) | `#18222F` | `--color-slate` |
| Craie (texte sur ardoise, 14:1) | `#F1ECE2` | `--color-chalk` |
| Craie atténuée (8:1) | `#B3B9C2` | `--color-chalk-2` |

**Color Notes:** Aplats pleine section : sable, bleu Méditerranée, ardoise, corail, bleu nuit. Le corail est réservé au bouton d'action principal (texte bleu nuit dessus, 6,6:1). Une seule section sombre (contact + pied de page). L'ardoise porte les tarifs.

### Typography

- **Heading Font:** Instrument Serif 400 (`--font-serif`, secours calé sur Times New Roman)
- **Body Font:** Instrument Sans Variable (`--font-sans`)
- **Mood:** commerçant, ardoise, éditorial, chaleureux
- **Source:** auto-hébergées via fontsource (pas de Google Fonts)

**CSS Import:**
```css
@import '@fontsource-variable/instrument-sans';
@import '@fontsource/instrument-serif/400.css';
```

### Spacing Variables

*Density: 4/10 — Standard*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #FF6B4A;          /* --color-coral */
  color: #0B1430;               /* --color-night, 6,6:1 */
  height: 48px;
  padding: 0 24px;
  border-radius: 12px;
  font-weight: 500;
  cursor: pointer;
}

.btn-primary:hover {
  /* aplat #FF8A6E (--color-coral-hi) qui balaie de gauche à droite */
  background-image: linear-gradient(#FF8A6E 0 0);
}

/* Secondary Button */
.btn-secondary {
  background: #FBF8F2;          /* --color-card */
  color: #1E1A15;               /* --color-ink */
  border: 1px solid rgb(30 26 21 / 0.15);
  height: 48px;
  padding: 0 24px;
  border-radius: 12px;
  font-weight: 500;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #FBF8F2;          /* --color-card */
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid rgb(30 26 21 / 0.1);  /* --color-line */
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus-visible {
  outline: 2px solid #0B3D91;   /* --color-med (corail sur fond sombre) */
  outline-offset: 3px;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Minimalism & Swiss Style

**Keywords:** Clean, simple, spacious, functional, white space, high contrast, geometric, sans-serif, grid-based, essential

**Best For:** Enterprise apps, dashboards, documentation sites, SaaS platforms, professional tools

**Key Effects:** Subtle hover (200-250ms), smooth transitions, sharp shadows if any, clear type hierarchy, fast loading

### Page Pattern

**Pattern Name:** Funnel (3-Step Conversion)

- **Conversion Strategy:** Progressive disclosure. Show only essential info per step. Use progress indicators. Multiple CTAs.
- **CTA Placement:** Each step: mini-CTA. Final: main CTA
- **Section Order:** Hero > Step 1 (problem) > Step 2 (solution) > Step 3 (action) > CTA progression

---

## Motion

**Scroll Reveal** (Subtle) — Trigger: scroll (viewport enter) | Duration: 300-400ms | Easing: `power1.out`

```js
gsap.from(el, { opacity: 0, y: 12, duration: 0.35, ease: 'power1.out', scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' } });
```

**Framework notes:** Requires the ScrollTrigger plugin registered once via gsap.registerPlugin(ScrollTrigger); Use matchMedia('(prefers-reduced-motion: reduce)') to skip non-essential motion and render the final state immediately

- ✅ Keep the y offset small (8-16px) so it reads as a fade, not a slide
- ❌ Don't reveal below-the-fold content needed for SEO/crawlers as invisible-by-default without a no-JS fallback
- ⚡ toggleActions 'play none none reverse' avoids re-triggering on every scroll direction change

---

## Anti-Patterns (Do NOT Use)

- ❌ No map
- ❌ Hidden reviews

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
