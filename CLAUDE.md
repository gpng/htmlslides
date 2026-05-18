# CLAUDE.md

Slide Editor — personal webapp for creating and presenting AI-generated slides. Vite + React 19 SPA, TypeScript, Tailwind CSS v4, localStorage persistence.

## Finding Documentation

- **Feature specs (source of truth)**: `specs/features/`
- **Implementation plans and tasks**: `specs/plans/` (numbered chronologically)
- **Coding rules and style**: `specs/CONSTITUTION.md`
- **Spec workflow**: `specs/CLAUDE.md`

## Development Workflow

1. Make changes
2. Typecheck with `pnpm typecheck`
3. Run tests with `pnpm test`
4. If needed, run development server with `pnpm dev` and verify in browser. Stop when done

### Worktree Setup

When working in a git worktree (e.g., `.claude/worktrees/<branch>/`), the worktree is a separate checkout without `node_modules`. Before running any commands:

1. **Install dependencies**: `pnpm install`

## Common Commands

```bash
pnpm dev                  # Start dev server (Vite, port 5173)
pnpm build                # Production build
pnpm typecheck            # TypeScript type checking
pnpm lint                 # Biome lint check
pnpm lint:fix             # Auto-fix lint issues
pnpm test                 # Run unit tests (Vitest)
```

## Architecture

- **No backend**. All data lives in localStorage
- **No accounts or auth**. Single-user browser app
- **No feature flags**. No gating logic
- **Slide format**: Raw HTML with `<section>` elements as slide delimiters
- **Presentation**: reveal.js (1280x720 canvas, auto-scaled), Fullscreen API, keyboard/click/touch navigation
- **Editor preview**: Same reveal.js renderer as presentation (one instance per slide, stacked vertically)
- **Key dependency**: reveal.js v5 for slide rendering/scaling in both editor and presentation
