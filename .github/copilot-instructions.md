# Copilot Instructions for Dynamic Portfolio

## Project Overview

This is a modern, fully customizable portfolio template built with React 18, TypeScript, and styled-components. It generates an interactive resume website with dark/light theme support, multi-format export (PDF, Word, PowerPoint), and smooth animations using Framer Motion.

The portfolio is data-driven—all content is defined in `/src/data/resumeData.ts`, making it easy to customize without modifying components.

## Quick Commands

### Development
```bash
npm run dev              # Start dev server (http://localhost:5173)
npm run build            # Build production-optimized bundle
npm run preview          # Preview production build locally
npm run lint             # Run ESLint (fails on any warnings)
```

### Maintenance
```bash
npm run clean            # Remove node_modules, package-lock.json, dist
npm run reinstall        # Clean install (clean + npm install)
```

**Note:** Deployments to GitHub Pages run automatically on `main` branch push via GitHub Actions (`.github/workflows/deploy.yml`).

## Architecture & Key Patterns

### Component Organization

- **`/src/components/sections/`** – Main content sections (Hero, Experience, Skills, Projects, Certifications, Contact). Each is a self-contained module with styled components.
- **`/src/components/layout/`** – Layout wrappers (containers, grids).
- **`/src/components/shared/`** – Reusable UI primitives (buttons, cards, gradients).
- **`/src/components/animations/`** – Animation utilities.
- **`/src/components/print/`** – Print-specific components (used for PDF/Word/PowerPoint export).

### Styling

- **Framework:** styled-components (CSS-in-JS)
- **Theming:** TypeScript theme object with light/dark color schemes (`/src/styles/theme.ts`)
- **Global Styles:** Defined in `/src/styles/globalStyles.ts` and applied in `App.tsx`
- **Pattern:** Each component defines its styled elements alongside the component logic
  ```typescript
  const HeroSection = styled.section`...`;
  const HeroContent = styled(motion.div)`...`;
  ```
- **Theme Colors:** All dynamic colors are accessed via `${({ theme }) => theme.primary}` to enable light/dark mode switching

### Data Management

- **Single Source of Truth:** `/src/data/resumeData.ts` contains all portfolio content
- **Types:** Strict TypeScript interfaces in `/src/data/types.ts` (ResumeData, Experience, Project, Skill, Certification, etc.)
- **Context API:** ThemeContext (`/src/context/ThemeContext.tsx`) manages theme state; ResumeContext provides resume data globally
- **No Backend:** Data is static—changes require code updates

### Export Functionality

- **Format Support:** PDF (A4), Word (DOCX), PowerPoint (16:9)
- **Libraries:** `docx` for Word, `pptxgenjs` for PowerPoint, browser's print API for PDF
- **Export Logic:** In `/src/utils/exportHelpers.ts`
- **Print Components:** `/src/components/print/` contains print-optimized layouts for each export format

### Theme System

- **Themes:** aurora, pastel, neon (configurable in `/src/data/themeConfig.ts`)
- **Configuration Structure:**
  ```typescript
  export const themeConfig = {
    light: { primary: '...', secondary: '...', text: '...', ... },
    dark: { primary: '...', secondary: '...', text: '...', ... }
  };
  ```
- **Fonts:** JetBrains Mono (primary), Fira Code (secondary) preloaded in `index.html`

### Animations

- **Library:** Framer Motion (v10.12.8)
- **Pattern:** Components use `motion.div`, `motion.p` etc. with `initial`, `animate`, `transition` props
- **Example:** Hero section fades in on mount; sections animate on scroll (Intersection Observer)

## Development Guidelines

### Adding New Sections

1. Create component in `/src/components/sections/YourSection.tsx`
2. Add styled components within the same file
3. Add data types to `/src/data/types.ts` if needed
4. Add data to `/src/data/resumeData.ts`
5. Import and render in `App.tsx`
6. If exportable, add print variant in `/src/components/print/`

### Theme Customization

- Edit `/src/data/themeConfig.ts` to change colors
- Use theme object in styled components: `${({ theme }) => theme.primary}`
- Both light and dark modes must be defined

### Type Safety

- Always export types from `/src/data/types.ts`
- Use `interface` for object shapes, `type` for unions
- Leverage strict TypeScript config (`tsconfig.json`) — all files are strictly typed

### Icon Usage

- **React-icons:** Used for most section icons (Family prefix: `Fa*`, `Bs*`, `Bi*`, etc.)
- **Lucide-react:** Used for UI icons (ArrowRight, Github, etc.)
- Icons are typed as `IconType` in interfaces

### ESLint

- Config: `eslint.config.js` (ESLint flat config)
- Rules enforce React Hooks best practices, React Refresh compatibility
- Runs on `npm run lint` — must pass with zero warnings before commit
- TypeScript ESLint parser enables `.tsx` support

## Common Tasks

### Updating Portfolio Content

Edit `/src/data/resumeData.ts` — no component changes needed. Structure:
```typescript
export const resumeData: ResumeData = {
  personal: { name, role, summary, email, phone, ... },
  experience: [...],
  projects: [...],
  skills: [...],
  certifications: [...],
  social: [...]
};
```

### Adding Custom Fonts

1. Add font URLs to `fontConfig.preloadUrls` in `/src/data/themeConfig.ts`
2. Update `fontConfig.primary` or `fontConfig.secondary`
3. Update `globalStyles.ts` font-family declarations

### Debugging Builds

If build fails:
```bash
npm run clean && npm run reinstall  # Clean slate
npm run build                        # Detailed error output
```

For development, type errors show in terminal during `npm run dev`.

## Deployment

- **Platform:** GitHub Pages
- **Setup:** Automated via `.github/workflows/deploy.yml` on push to `main`
- **Base URL:** Repository is deployed to `https://username.github.io/resume/` (base URL set in `vite.config.ts`)
- **Build Output:** `dist/` directory (generated by `npm run build`)

## Browser Support

- Development: Latest Chrome, Firefox, Safari
- Production: >0.2% market share (from `browserslist` in `package.json`)

## Dependencies Worth Knowing

- **framer-motion:** Animation library (used in nearly all components)
- **styled-components:** CSS-in-JS with theming support
- **react-type-animation:** Typewriter effect for hero role
- **docx / pptxgenjs:** Export formatting libraries (large, used only for export)
- **zod:** Schema validation (available but not heavily used currently)

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Build fails with TS errors | `npm run lint` to see ESLint issues, or check `tsconfig.app.json` |
| Dev server won't start | `npm run reinstall` (clean install) |
| Theme colors not updating | Verify `themeConfig.ts` has all required ColorScheme properties; check ThemeContext apply logic |
| Export broken | Verify print components in `/src/components/print/` match your data structure |
| GitHub Pages deployment fails | Check Actions tab, verify Settings > Pages uses "GitHub Actions" source, verify workflow permissions |
