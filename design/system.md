# Design system — Portafolio Hilario

Synced from `src/index.css` (Tailwind v4 `@theme`) and usage in `src/*.jsx`.
Palette: Solarized Osaka (source `src/index.css`).

## Colors (source: `src/index.css`)

| Token | Value | Usage |
|---|---|---|
| `--color-void` | `#001419` | Page background, code placeholders |
| `--color-shell` | `#00202b` | Section surfaces, list container, stack cards |
| `--color-panel` | `#002b36` | Cards, terminal window, hover rows, status bar |
| `--color-line` | `#073541` | Borders, dividers, section separators |
| `--color-line2` | `#0e4a58` | Stronger borders: terminal frame, outlined buttons, placeholders |
| `--color-body` | `#9eacad` | Body and secondary text |
| `--color-muted` | `#586e75` | Decorative metadata only (below AA for body text) |
| `--color-paper` | `#fdf6e3` | Primary text, document surfaces |
| `--color-blue` | `#268bd2` | Links ("ver código"), terminal functions |
| `--color-cyan` | `#2aa198` | Primary action, hero outline, active tab, terminal strings |
| `--color-green` | `#859900` | `~/` prompt, availability, stack group titles, status mode |
| `--color-yellow` | `#b58900` | Tags, hover accents, focus ring, CV button |
| `--color-orange` | `#cb4b16` | Featured project tag |
| `--color-red` | `#d8322f` | Terminal window dot |
| `--color-magenta` | `#d33682` | Terminal permission highlight, progress gradient |
| `--color-violet` | `#6c71c4` | Terminal `const` keyword |

## Typography (source: `src/index.css`)

| Token | Stack | Usage |
|---|---|---|
| `--font-display` | "Syne", ui-sans-serif, sans-serif | Headings, name |
| `--font-body` | "Instrument Sans", ui-sans-serif, system-ui, sans-serif | Body |
| `--font-mono` | "JetBrains Mono", ui-monospace, monospace | Eyebrows, labels, tags, terminal, links |

Artboards cannot load remote fonts, so they render the fallback stacks (`ui-sans-serif`, `system-ui`, `ui-monospace`).

## Spacing and radius (source: Tailwind classes in `src/*.jsx`)

- Section rhythm: `py-20`; content width `max-w-6xl`; card padding `p-5`–`p-6`.
- Radius: cards and terminal `rounded-xl` / `rounded-2xl` (12–16px), controls `rounded-lg` (8px), tags `rounded-md` (6px), status mode `rounded` (4px).
- Status bar: fixed bottom, `px-4 py-1.5`, body reserves `padding-bottom: 2.25rem`.

## Shadows (source: `src/*.jsx`)

| Source | Value | Usage |
|---|---|---|
| Hero portrait | `shadow-[0_20px_44px_-24px_rgb(0_0_0/0.95)]` | Portrait frame |
| Terminal window | `shadow-[0_30px_70px_-34px_rgb(0_0_0/0.95)]` | Terminal depth |

## Motion (source: `src/motion.jsx`, `src/Background.jsx`, `src/Hero.jsx`)

- Easing `[0.22, 1, 0.36, 1]`; hero enter `0.7s` staggered `0`/`0.1`/`0.2`/`0.3`.
- Terminal scale-in `0.9s` at `0.25`; `Reveal` fade+lift `0.8s`; `Stagger` step `0.04`–`0.1`.
- Header scroll progress bar `0.5s` spring (`stiffness 120`, `damping 20`), gradient `cyan → blue → green`.
- Background orbs drift `20s`/`24s`; `useReducedMotion` disables drift, caret pulse and pointer tilts.
- `prefers-reduced-motion: reduce` also turns off smooth scrolling (`src/index.css`).

## Components (source: `src/*.jsx`)

- **Eyebrow** (`src/motion.jsx`): mono `~/` in green, label in body color.
- **Primary button**: cyan fill, void text, `rounded-lg`, `min-h-[46px]`.
- **Secondary button**: line2 border, paper text, hover cyan.
- **Header** (`src/header.jsx`): brand `~/hilario.nava` mono, mono nav links, yellow-outlined `Título`, cyan `Descargar CV`.
- **Status bar** (`src/StatusBar.jsx`): fixed bottom, `NORMAL` pill in green, theme name in cyan.
- **Terminal** (`src/Terminal.jsx`): panel window, red/yellow/green dots, mono tabs (active cyan on base), green prompt, green caret.
- **Project row** (`src/Proyectos.jsx`): base surface, line separators, 16:10 thumbnail (placeholder `sin captura` when missing), yellow tag, blue "ver código →".
- **Certificate** (`src/Imgenes.jsx`): base card, image on paper surface (`aspect-[4/3] object-contain`), mono caption with label + source.
- **Contact channel** (`src/Contacto.jsx`): panel row, `min-h-14`, hover yellow.
- **Background** (`src/Background.jsx`): `.bg-grid` cyan blueprint grid plus cyan and blue blurred orbs.
