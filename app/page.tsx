import Link from "next/link";
import { TEMPLATES } from "@/lib/templates";
import { CATEGORY_LABEL } from "@/lib/types";

const PILLARS = [
  {
    title: "Design & planning",
    body: "Lock the constraints that actually change the design — budget, tools, skill, power, environment — then work the geometry and the load path before you cut metal.",
    icon: <path d="M3 21h18M6 21V9l6-5 6 5v12M10 21v-6h4v6" />,
  },
  {
    title: "Parts & BOM",
    body: "A real bill of materials: quantity, unit price, supplier, part number, and a status per line so you know what is ordered, what arrived and what is still missing.",
    icon: <path d="M4 6h16M4 12h16M4 18h10" />,
  },
  {
    title: "Assembly sequence",
    body: "Ordered steps with the tools each one needs, a realistic time estimate, and the safety call-out for that step — not a generic warning at the bottom of the page.",
    icon: (
      <path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    ),
  },
  {
    title: "Build documentation",
    body: "Wiring schedules, weld procedures, inspection checklists and design intent — written down while you build, so the second unit is easier than the first.",
    icon: (
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5" />
    ),
  },
];

const DISCIPLINES = [
  { name: "Robotics", detail: "Drivetrains, actuators, control, power budgets" },
  { name: "Vehicles", detail: "Chassis, suspension, drivetrain, braking" },
  { name: "Welding & fabrication", detail: "Joint design, jigs, distortion control" },
  { name: "Electronics", detail: "Power, wiring, protection, enclosures" },
  { name: "Mechanical", detail: "Tolerances, fits, fasteners, DFM" },
  { name: "Unbuilt / R&D", detail: "Decompose, prototype the riskiest part first" },
];

export default function HomePage() {
  return (
    <div className="space-y-24">
      {/* ---------------- Hero ---------------- */}
      <section className="animate-rise pt-6 sm:pt-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-forge-500/25 bg-forge-500/[0.07] px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-forge-500" />
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-forge-400">
            Idea → assembled object
          </span>
        </div>

        <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
          Build real things,
          <br />
          <span className="text-steel-500">the way they are</span>{" "}
          <span className="text-forge-500">actually built.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-steel-400">
          JagX &amp; Jrilicense is a build platform for engineers, developers,
          roboticists, car builders and fabricators. Take a build from idea to
          assembled object: constraints, design, bill of materials, ordered
          assembly steps and the documentation that makes it repeatable.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/builds/new" className="btn-primary px-5 py-2.5">
            Start a build
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <Link href="/templates" className="btn-ghost px-5 py-2.5">
            Open a template
          </Link>
          <Link
            href="/method"
            className="px-2 py-2.5 text-[13px] font-medium text-steel-400 underline-offset-4 hover:text-white hover:underline"
          >
            How the method works
          </Link>
        </div>

        {/* Discipline strip */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-3 lg:grid-cols-6">
          {DISCIPLINES.map((d) => (
            <div key={d.name} className="bg-ink-900 px-4 py-4">
              <p className="text-[12px] font-semibold text-white">{d.name}</p>
              <p className="mt-1 text-[11px] leading-snug text-steel-500">
                {d.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Pillars ---------------- */}
      <section>
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-forge-500">
            The four things every build needs
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            A build is not a mood board.
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-steel-400">
            Most project pages stop at a render and a parts list. A build that
            actually gets made needs four things wired together, and this
            platform keeps them in one place.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {PILLARS.map((p, i) => (
            <div key={p.title} className="panel panel-hover p-6">
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-forge-500/25 bg-forge-500/[0.08]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-forge-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {p.icon}
                  </svg>
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="mono text-steel-600">
                      0{i + 1}
                    </span>
                    <h3 className="text-[15px] font-semibold text-white">
                      {p.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-steel-400">
                    {p.body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Templates ---------------- */}
      <section>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-forge-500">
              Start from something real
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Three worked builds, not three empty forms.
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-steel-400">
              Each template opens as a full build — constraints, BOM with
              suppliers and prices, ordered assembly steps with tools and safety
              notes, risks and documentation. Edit it, or use it as the pattern
              for your own.
            </p>
          </div>
          <Link href="/templates" className="btn-ghost">
            All templates
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {TEMPLATES.map((t) => (
            <Link
              key={t.id}
              href={`/templates#${t.id}`}
              className="panel panel-hover group flex flex-col p-5"
            >
              <span className="chip w-fit">{CATEGORY_LABEL[t.category]}</span>
              <h3 className="mt-4 text-[15px] font-semibold text-white group-hover:text-forge-400">
                {t.name}
              </h3>
              <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-steel-400">
                {t.blurb}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-forge-500">
                Open template
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- Never built before ---------------- */}
      <section className="panel relative overflow-hidden p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-forge-500/[0.07] blur-3xl" />
        <div className="relative max-w-3xl">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-forge-500">
            Things that have never been built
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Novel work is an R&amp;D program, not a guess.
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-steel-400">
            When there is no reference design, the platform pushes you into the
            only process that works: decompose the idea into subsystems, find the
            one part that could kill the project, prototype that first, and write
            down a measurable success criterion before you spend money.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              {
                n: "01",
                t: "Decompose",
                d: "Split the idea into subsystems with defined interfaces. If you cannot name the interface, you do not understand the subsystem yet.",
              },
              {
                n: "02",
                t: "Find the killer risk",
                d: "Which single unknown, if it fails, ends the project? That is what you build first — not the easy part.",
              },
              {
                n: "03",
                t: "Prototype the risk",
                d: "Cheapest possible rig that answers the question. Ugly is fine. Measurable is mandatory.",
              },
              {
                n: "04",
                t: "Define success",
                d: "A number, a test and a pass condition. 'It seems to work' is not a result.",
              },
            ].map((s) => (
              <div
                key={s.n}
                className="rounded-lg border border-white/[0.07] bg-ink-900/60 p-4"
              >
                <div className="flex items-baseline gap-2">
                  <span className="mono text-forge-500">{s.n}</span>
                  <p className="text-[13px] font-semibold text-white">{s.t}</p>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-steel-500">
                  {s.d}
                </p>
              </div>
            ))}
          </div>

          <Link href="/builds/new" className="btn-primary mt-8">
            Start an R&amp;D build
          </Link>
        </div>
      </section>

      {/* ---------------- Honesty note ---------------- */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="panel p-5">
          <p className="label">Prices</p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-steel-400">
            Every price in the library is a rounded planning estimate, not a
            quote. Suppliers change prices and part numbers constantly.
          </p>
        </div>
        <div className="panel p-5">
          <p className="label">Specifications</p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-steel-400">
            Each library entry carries a &ldquo;verify&rdquo; line telling you
            exactly what to confirm against the datasheet before you buy.
          </p>
        </div>
        <div className="panel p-5">
          <p className="label">Safety</p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-steel-400">
            High voltage, high current, hot work, pressurised and rotating
            systems are flagged in plain language on the step where they apply.
          </p>
        </div>
      </section>
    </div>
  );
}
