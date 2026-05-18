# Slide Editor — Engineering Constitution

Coding rules, style, patterns, and non-negotiable principles for this project. Every implementation plan must pass a constitution check before implementation begins.

---

## Articles

### Article I — Test-First Development

No implementation code is written before:

1. Unit tests are written for the behaviour being implemented
2. Tests are confirmed to fail (red)
3. Implementation is written to make the tests pass (green)

If a spec requires behaviour that is untestable as written, the spec must be revised before implementation begins.

### Article II — No Backend

This is a client-only SPA. No server, no API routes, no database. All persistence uses localStorage. No user data leaves the browser.

### Article III — Minimal Dependencies

Add dependencies only when they provide significant value over a hand-written solution. No state management libraries, no CSS-in-JS, no data fetching libraries. React built-ins (`useState`, `useReducer`, `useRef`) are sufficient for client state.

---

## Code Style

- **Formatter/Linter**: Biome (not ESLint/Prettier). Pre-commit hooks run via Husky + lint-staged
- **Quotes**: Double quotes for JS/TS strings
- **Imports**: Use `@/` path alias (maps to `./src/*`). Biome auto-organizes imports
- **Naming**: PascalCase for components (`Editor.tsx`), camelCase for utils (`parse-slides.ts`), kebab-case for directories
- **Errors**: Must use `throw new Error()` (Biome enforces `useThrowNewError` and `useThrowOnlyError`)
- **Types**: Strict mode with `noUncheckedIndexedAccess`. Use `import type` where possible

## UI and Styling

- **Styling**: Tailwind CSS v4
- **Font**: System font stack (user slides may load Google Fonts independently)
- **Content**: All copy is hardcoded English. No i18n system

## State Management

- **No state library**. Use React `useState`/`useReducer` for client state
- **Persistence**: localStorage only. Single key for slide content

## Testing

- **Framework**: Vitest + Testing Library
- **Coverage**: Unit tests for utility functions and component behaviour
- **No E2E tests** in v1 — manual browser verification sufficient for single-user SPA

---

## Technology Constraints

| Purpose | Approved | Forbidden | Notes |
|---|---|---|---|
| Build tool | Vite | Webpack, Parcel | |
| Framework | React 19 | Next.js, Remix, etc. | SPA only, no SSR |
| Formatter/Linter | Biome | ESLint, Prettier | Pre-commit hooks via Husky + lint-staged |
| Styling | Tailwind CSS v4 | CSS-in-JS, CSS modules | |
| Testing | Vitest + Testing Library | Jest, Mocha | |
| State management | React useState/useReducer | Redux, Zustand, Jotai, etc. | |
| Imports | `@/` path alias | Relative paths beyond parent | Maps to `./src/*` |

## Forbidden Patterns

- Backend code, API routes, server-side rendering
- State management libraries
- CSS-in-JS, CSS modules, or inline `style={}` — use Tailwind classes
- Relative imports beyond parent directory (use `@/`)
- Client-side data fetching libraries (SWR, React Query, etc.)
- Feature flags

## Security Requirements

- Iframes in user slides sandboxed with appropriate `sandbox` attribute
- No user data transmitted to any server
- No eval() or Function() on user input outside of controlled rendering contexts

---

## Deviation Process

When a feature cannot satisfy a constitutional principle:

1. Document the deviation in `{feature-name}-plan.md` under the constitution check
2. State the principle being deviated from, why it cannot be met, and the mitigation
3. Get sign-off before proceeding
