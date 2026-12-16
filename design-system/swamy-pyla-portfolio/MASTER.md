# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Swamy Pyla Portfolio
**Updated:** 2026-12-14
**Direction:** Dark Mode (OLED) + Bento Box Grid + Swiss Editorial Precision
**Token files:** `tokens.json` (W3C Design Tokens Community Group JSON) & `tokens.css`

---

## Global Rules

### Color Palette

| Role | Value | CSS Variable |
|------|-------|--------------|
| Background | `#080a0f` | `--color-bg` |
| Background Elevated | `#0e121a` | `--color-bg-elevated` |
| Surface (Bento Card) | `#111622` | `--color-surface` |
| Primary / Accent CTA | `#22c55e` | `--color-primary` |
| On Primary | `#052e16` | `--color-on-primary` |
| Secondary Accent | `#38bdf8` | `--color-secondary` |
| Foreground | `#f8fafc` | `--color-foreground` |
| Secondary Text | `#cbd5e1` | `--color-text-secondary` |
| Muted Text | `#94a3b8` | `--color-muted-foreground` |
| Border Subtle | `rgba(148, 163, 184, 0.14)` | `--color-border` |
| Border Strong | `rgba(34, 197, 94, 0.42)` | `--color-border-strong` |
| Focus Ring | `#4ade80` | `--color-ring` |

### Typography

- **Heading Font:** `Space Grotesk`
- **Body Font:** `IBM Plex Sans`
- **Monospace / Telemetry Font:** `JetBrains Mono`
- **Google Fonts:** `https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap`

### Key Principles Applied

1. **Accessibility:** >= 4.5:1 text contrast (`#052e16` on `#22c55e` primary buttons, `#f8fafc` / `#cbd5e1` on `#080a0f`), 44px+ touch targets, visible focus rings, `useDialogAccessibility` focus trapping, `prefers-reduced-motion` support.
2. **Hierarchy:** Single primary emerald CTA per section with subordinate secondary actions; numbered Swiss section headers (`01 / BACKGROUND` through `06 / GET IN TOUCH`).
3. **Bento Architecture:** Hairline-bordered `#111622` bento surfaces replacing blur-heavy neon gradient cards.
