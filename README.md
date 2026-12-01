# JagX & Jrilicense — Build Platform

A build platform for engineers, developers, roboticists, car builders and
fabricators. Take a build from idea to assembled object: constraints, design,
bill of materials, ordered assembly steps, build documentation and risk
register — for robots, vehicles, welded frames, electronics and mechanical
assemblies, including things that have never been built before.

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**. Deploys to
Vercel with no configuration and no environment variables.

---

## What is in it

| Route | What it does |
|---|---|
| `/` | Landing page — the four pillars of a build, disciplines, templates, R&D method |
| `/builds` | Your workspace: search, filter by discipline and status |
| `/builds/new` | Create a build (blank) |
| `/builds/[id]` | The build workspace — five tabs, described below |
| `/templates` | Three fully worked builds you can open and edit |
| `/library` | Component library with typical prices and "verify before buying" notes |
| `/method` | The six-phase build method plus the non-negotiable safety section |

### The build workspace (`/builds/[id]`)

- **Overview** — the constraints that actually change a design (budget, tools,
  skill, power source, environment, timeline), status, tags, progress.
- **Parts & BOM** — editable table: part, spec, qty, unit price, line total,
  supplier, part number, status (needed / ordered / received). Live cost total,
  budget over/under warning, add from the component library, **export CSV**.
- **Assembly** — ordered steps with tools, time estimate and a per-step safety
  call-out. Tick steps off, reorder, edit inline.
- **Documentation** — multiple documents per build (wiring schedules, weld
  procedures, inspection checklists, design intent).
- **Risks** — hazard / severity / mitigation register, sorted high-first.

Every build can be **exported as JSON** from the header.

### The three templates

1. **Differential-drive rover** — 2× NEMA 17, TMC2209 drivers, ESP32, 3S LiPo,
   ultrasonic stop-on-obstacle. 11 BOM lines, 9 assembly steps, 4 risks.
2. **Welded tube kart chassis** — 25×25×1.6 mm mild steel SHS, jig-first
   workflow, weld sequence and distortion control, inspection checklist.
3. **Sensor + relay control module** — 12 V in, fused, buck-regulated 5 V logic,
   protected sensor input, relay output, wiring schedule.

These are real worked examples, not placeholders — the BOMs carry suppliers,
part numbers and prices, and the steps carry the checks that tell you a step is
right before you move on.

---

## Run it locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Other scripts:

```bash
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
```

Requires Node **18.17+** (Node 20 recommended).

---

## Deploy to Vercel

### Option A — from GitHub (recommended)

1. Push this repo to GitHub (see below).
2. Go to <https://vercel.com/new> and import the repository.
3. Vercel detects Next.js automatically. Leave **Build Command** (`next build`),
   **Output Directory** (`.next`) and **Install Command** (`npm install`) at
   their defaults.
4. **No environment variables are required.** Click **Deploy**.

### Option B — from the CLI

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

### Push to GitHub

```bash
git init
git add .
git commit -m "JagX & Jrilicense build platform"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

---

## Data storage — read this before you rely on it

Builds are stored in the **browser's `localStorage`** under the key
`jagx.builds.v1`. That means:

- Data survives reloads and browser restarts **on the same browser and device**.
- Data does **not** sync between devices, browsers or people.
- Clearing site data deletes the builds.
- A build link opened on another device will show "Build not found".

This is deliberate for v0.1: it means the app deploys to Vercel with zero
backend, zero database and zero secrets. Use **Export JSON** to keep a copy of
any build.

### Adding a database

When you want builds to persist across devices and be shareable, the cleanest
path on Vercel is Postgres (Vercel Postgres, Neon or Supabase) plus Prisma:

1. Create the database and copy its connection string.
2. Add it to `.env.local` **and** to Vercel → Project → Settings → Environment
   Variables as `DATABASE_URL`. Never commit it.
3. Add Prisma, define a `Build` model mirroring `lib/types.ts`, and replace the
   `read()` / `write()` functions in `lib/store.ts` with API calls to route
   handlers under `app/api/builds/`.

`lib/store.ts` is the only file that touches storage, so that swap is contained.

---

## Project structure

```
jagx-platform/
├── app/
│   ├── layout.tsx              # shell, metadata, background grid
│   ├── page.tsx                # landing
│   ├── globals.css             # Tailwind + design tokens
│   ├── builds/
│   │   ├── page.tsx            # workspace list + search/filter
│   │   ├── new/page.tsx        # create build
│   │   └── [id]/page.tsx       # build workspace shell (5 tabs)
│   ├── templates/page.tsx
│   ├── library/page.tsx
│   ├── method/page.tsx
│   └── not-found.tsx
├── components/
│   ├── site-header.tsx
│   ├── site-footer.tsx
│   ├── build-card.tsx
│   ├── ui.tsx                  # badges, progress, stats, empty states
│   └── build-tabs/
│       ├── overview-tab.tsx    # constraints, status, tags, progress
│       ├── bom-tab.tsx         # editable BOM + library + CSV export
│       ├── assembly-tab.tsx    # ordered steps, tools, safety, reorder
│       ├── docs-tab.tsx        # per-build documents
│       └── risks-tab.tsx       # hazard / severity / mitigation
├── lib/
│   ├── types.ts                # Build, BomItem, BuildStep, Risk, …
│   ├── store.ts                # localStorage persistence + hooks
│   ├── templates.ts            # the three worked builds
│   ├── library.ts              # component library
│   └── format.ts               # money / duration / date helpers
├── tailwind.config.ts
├── next.config.mjs
└── .env.example
```

---

## Honesty rules baked into the content

- **Prices are planning estimates**, rounded, in USD. They are not quotes.
- **Every library part carries a `verify` field** naming exactly what to confirm
  against the supplier datasheet before buying.
- **Safety call-outs sit on the step where the hazard is**, not in a footer.
- The method page states plainly that a structure carrying a person is
  safety-critical and must be load-tested before use.

If you add content, keep those rules. A build platform that invents
specifications is worse than no platform.

---

## Roadmap

- [ ] Postgres + Prisma so builds sync across devices
- [ ] Shareable read-only build links
- [ ] Import JSON (export already exists)
- [ ] Print / PDF build pack (BOM + steps + docs in one document)
- [ ] CAD and PCB file attachments per build
- [ ] Supplier price refresh
