# Cloud Agent Starter Skill: Run and Test This Repo

Use this when you need to get productive quickly in this codebase.

## What this repo is

- Framework: Next.js 16 (App Router) + React 19 + TypeScript
- Package manager: npm (`package-lock.json` is present)
- Current test posture: no unit/integration test runner configured yet; validation relies on lint, typecheck, build, and smoke checks

---

## 1) Fast setup (first commands to run)

```bash
# from repo root
npm ci
npm run dev -- --hostname 0.0.0.0 --port 3000
```

If port `3000` is busy:

```bash
npm run dev -- --hostname 0.0.0.0 --port 3001
```

Quick smoke check without a browser:

```bash
curl -sSf http://127.0.0.1:3000 >/tmp/home.html
rg "SolumData|Inteligencia de datos" /tmp/home.html
```

---

## 2) Environment variables and feature-flag mocking

There are currently no feature flags wired in code (`process.env` is not used in app logic yet), but agents should still use this pattern for new work:

1. Add local env values in `.env.local` (do not commit secrets):

```bash
cat > .env.local <<'EOF'
NEXT_PUBLIC_EXPERIMENTAL_HERO=false
FEATURE_ENABLE_CONTACT_CTA=true
EOF
```

2. For one-off flag overrides in a command, prefix the command:

```bash
NEXT_PUBLIC_EXPERIMENTAL_HERO=true npm run dev -- --hostname 0.0.0.0 --port 3000
```

3. Flag naming rules:
   - `NEXT_PUBLIC_*`: exposed to browser code
   - non-prefixed vars: server-only

Safe defaulting pattern in code:

```ts
const showExperimentalHero =
  process.env.NEXT_PUBLIC_EXPERIMENTAL_HERO === "true"
```

---

## 3) Codebase areas and practical test workflows

### A) `app/` (route UI, metadata, page structure)

Typical edits:
- `app/page.tsx` marketing content/layout
- `app/layout.tsx` root HTML/body wrappers and metadata

Run this after changes:

```bash
npm run lint
npm run typecheck
npm run build
```

Smoke workflow:
1. Start dev server.
2. `curl -sSf http://127.0.0.1:3000 >/tmp/home.html`
3. Verify changed copy/markup appears with `rg`.

### B) `components/` (shared UI and client behavior)

Key files right now:
- `components/ui/button.tsx`
- `components/fade-in.tsx`
- `components/theme-provider.tsx` (theme toggle hotkey behavior)

Run this after component logic/styling changes:

```bash
npm run lint
npm run typecheck
npm run build
```

Manual behavior checks:
- Confirm no hydration/runtime errors in `npm run dev` output.
- If touching theme hotkey logic, verify pressing `d` toggles light/dark when not focused in input-like elements.

### C) `lib/` (shared helpers)

Current helper:
- `lib/utils.ts` (`cn` class-merging utility)

Validation workflow:

```bash
npm run lint
npm run typecheck
```

If utility behavior affects rendering, also run:

```bash
npm run build
```

### D) Root config/tooling (`next.config.mjs`, ESLint/TS config)

When editing config files:
- `next.config.mjs`
- `eslint.config.mjs`
- `tsconfig.json`
- `components.json`

Use this full gate:

```bash
npm run lint
npm run typecheck
npm run build
```

Special note:
- If you add new remote image hosts, update `next.config.mjs -> images.remotePatterns` or Next.js image rendering may fail.

---

## 4) Standard Cloud-agent workflow for this repo

1. Install deps with `npm ci`.
2. Implement change in the relevant area above.
3. Run the area-specific checks first.
4. Before handing off, run the full gate:

```bash
npm run lint && npm run typecheck && npm run build
```

5. Include exact commands and outcomes in your handoff summary.

---

## 5) Keeping this skill current (when new runbook knowledge appears)

Update this skill immediately when you discover:
- a faster/smarter test command,
- a recurring failure mode (and its fix),
- a required env var or feature-flag convention,
- a new codebase area that needs its own workflow.

How to update:
1. Add the new command/trick under the relevant area section.
2. Keep instructions command-first and copy/paste-ready.
3. Prefer concrete examples over generic advice.
4. Remove obsolete steps to keep this starter skill minimal.
