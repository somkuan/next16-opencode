# AGENTS.md

This file contains guidelines and commands for agentic coding agents working in this Next.js 16 repository.

## Project Overview

This is a Next.js 16 project using:
- React 19.2.3
- TypeScript 5
- Tailwind CSS 4
- ESLint with Next.js configuration
- App Router architecture

## Build/Lint/Test Commands

### Development
```bash
npm run dev          # Start development server on localhost:3000
```

### Production
```bash
npm run build        # Build production application
npm run start        # Start production server
```

### Code Quality
```bash
npm run lint         # Run ESLint
```

### Testing
Currently no test framework is configured. To add testing:
1. Install preferred testing framework (Jest, Vitest, etc.)
2. Add test scripts to package.json
3. Update this section with test commands

## Code Style Guidelines

### TypeScript Configuration
- Strict mode enabled
- Target: ES2017
- JSX: react-jsx
- Path alias: `@/*` maps to project root
- Module resolution: bundler

### Import Organization
1. React/Next.js imports first
2. Third-party libraries
3. Local imports (using `@/` path alias)
4. Type-only imports use `import type`

Example:
```typescript
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
```

### Component Structure
- Use functional components with TypeScript
- Props interface: `Readonly<{ children: React.ReactNode }>`
- Default exports for components
- Named exports for utilities/types

### Styling Conventions
- Tailwind CSS classes only
- Use CSS variables for theme colors
- Dark mode support via `prefers-color-scheme`
- Font variables: `--font-geist-sans`, `--font-geist-mono`

### Naming Conventions
- Components: PascalCase
- Files: kebab-case for utilities, PascalCase for components
- Variables: camelCase
- Constants: UPPER_SNAKE_CASE
- CSS variables: kebab-case with `--` prefix

### ESLint Rules
- Uses Next.js recommended configuration
- Core Web Vitals rules enabled
- TypeScript rules enabled
- Global ignores: `.next/**`, `out/**`, `build/**`

### File Structure
```
app/
├── layout.tsx          # Root layout
├── page.tsx           # Home page
├── globals.css        # Global styles
└── favicon.ico        # Site icon
```

### Error Handling
- Use TypeScript for type safety
- Implement proper error boundaries
- Handle async operations with try/catch
- Validate props and environment variables

### Performance Guidelines
- Use Next.js Image component for optimization
- Implement proper loading strategies
- Optimize bundle size with dynamic imports
- Use React.memo for expensive components

### Accessibility
- Semantic HTML elements
- Proper ARIA labels
- Keyboard navigation support
- Color contrast compliance

## Development Workflow

1. Always run `npm run lint` before committing
2. Use TypeScript for all new code
3. Follow existing component patterns
4. Test responsive design with Tailwind breakpoints
5. Ensure dark mode compatibility

## Notes for Agents

- This project uses the App Router (not Pages Router)
- No test framework currently configured
- Tailwind CSS 4 with PostCSS
- Geist font family configured
- Path alias `@/` available for imports
- ESLint configuration is in `eslint.config.mjs`

When making changes:
1. Check existing patterns in `app/` directory
2. Use established import order
3. Follow TypeScript strict mode requirements
4. Ensure responsive design with Tailwind
5. Test both light and dark modes