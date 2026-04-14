# AGENTS.md

## Cursor Cloud specific instructions

This is a **Next.js 16** single-page landing page for SolumData (agtech startup). No backend, no database, no Docker, no environment variables required.

### Quick reference

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (Turbopack, port 3000) |
| Lint | `npm run lint` |
| Type check | `npm run typecheck` |
| Format | `npm run format` |
| Build | `npm run build` |

### Notes

- The dev server uses **Turbopack** and starts on port **3000** by default.
- Dark/light theme can be toggled with the **`d`** hotkey in the browser.
- The only external resource is an Unsplash hero image configured in `next.config.mjs`; the page renders fine without it.
- There are no automated tests (no test runner configured). Validation relies on `lint`, `typecheck`, and `build`.
