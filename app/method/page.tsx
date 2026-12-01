import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Build method",
  description:
    "The build method: constraints, design, bill of materials, assembly sequence, documentation and safety — the process behind every real physical build.",
};

const PHASES = [
  {
    n: "01",
    title: "Constraints",
    body: "Write down the things that actually change the design: budget, tools you own, skill level, power source, environment and deadline. A design that ignores these is a drawing, not a build.",
    checks: [
      "Budget with a number, not a feeling",
      "Tools you actually have access to",
      "Skill level per discipline (welding ≠ electronics)",
      "Power source and its limits",
      "Where it will be used and stored",
    ],
  },
  {
    n: "02",
    title: "Design",
    body: "Work the geometry and the load path before you cut material. Sketch at 1:1 where you can. Every dimension you do not decide becomes a decision made badly at the bench.",
    checks: [
      "Overall dimensions and mass target",
      "Load path — what carries the force to the ground",
      "Material and section chosen for that load path",
      "Interfaces between subsystems defined",
      "Tolerances and fits that matter called out",
    ],
  },
  {
    n: "03",
    title: "Bill of materials",
    body: "A BOM is a purchasing document, not a wish list. Quantity, unit price, supplier, part number and a status per line. If you cannot name the part number, you have not finished designing.",
    checks: [
      "Every line has a quantity and a unit price",
      "Part numbers recorded, not just descriptions",
      "Status tracked: needed / ordered / received",
      "Consumables included (wire, discs, gas, fasteners)",
      "10% contingency on material",
    ],
  },
  {
    n: "04",
    title: "Assembly sequence",
    body: "Write the order you will actually work in, with the tools for each step and the check that proves the step is right before you move on. Sequence errors cost more than part errors.",
    checks: [
      "Steps in real working order",
      "Tools listed per step",
      "A verification check per step",
      "Safety call-out on the step where the hazard is",
      "Realistic time estimate, including setup",
    ],
  },
  {
    n: "05",
    title: "Documentation",
    body: "Wiring schedules, weld procedures, torque values, inspection checklists. Written while you build, so the second unit is faster and the failure is diagnosable.",
    checks: [
      "Wiring schedule with terminal numbers",
      "Weld procedure and settings used",
      "Torque values for critical fasteners",
      "Inspection checklist signed off",
      "What changed from the drawing, and why",
    ],
  },
  {
    n: "06",
    title: "Test & verify",
    body: "Define the pass condition before you test. 'It seems to work' is not a result. A number, a test and a threshold is.",
    checks: [
      "Measurable success criterion written first",
      "Test at low power / low speed first",
      "Failure mode identified and bounded",
      "Results recorded against the criterion",
      "Iteration planned from what failed",
    ],
  },
];

const SAFETY = [
  {
    title: "High voltage & mains",
    body: "Anything above 50 V AC or 120 V DC can kill. Use a proper enclosure, maintain clearance and creepage, earth-bond metal parts, and have mains work checked by a qualified person. Do not improvise.",
  },
  {
    title: "High current & batteries",
    body: "Lithium packs fail violently when shorted, over-discharged or punctured. Fuse at the battery, never charge unattended, balance-charge only, store in a fire-resistant bag, discard any puffed cell.",
  },
  {
    title: "Hot work",
    body: "Welding, cutting and grinding throw sparks 10 m. Clear flammables, keep an extinguisher at hand, ventilate, wear a proper helmet and respirator, and keep a fire watch for 30 minutes after the last weld.",
  },
  {
    title: "Rotating & stored energy",
    body: "Motors, springs, pressurised lines and raised loads store energy. Lock out, discharge, bleed down and mechanically block before putting hands anywhere near.",
  },
  {
    title: "Structures that carry people",
    body: "A chassis, a lift or a platform that carries a person is a safety-critical structure. Full penetration on loaded joints, inspect every weld, and load-test well above the expected service load before use.",
  },
  {
    title: "Fumes & dust",
    body: "Metal fume, paint solvent, resin dust and silica are all harmful. Forced ventilation, correct respirator, and never weld galvanised or painted steel without stripping and extraction.",
  },
];

export default function MethodPage() {
  return (
    <div className="space-y-16">
      <section className="max-w-3xl">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-forge-500">
          Method
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          How a build actually gets made
        </h1>
        <p className="mt-4 text-[14.5px] leading-relaxed text-steel-400">
          Six phases, in order. Skipping one does not save time — it moves the
          cost to a later phase where it is more expensive. This is the same
          sequence used for a rover, a welded chassis or a control box.
        </p>
      </section>

      <section className="space-y-4">
        {PHASES.map((p) => (
          <div key={p.n} className="panel p-6">
            <div className="grid gap-6 md:grid-cols-[1fr_320px]">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="mono text-forge-500">{p.n}</span>
                  <h2 className="text-lg font-semibold tracking-tight text-white">
                    {p.title}
                  </h2>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-steel-400">
                  {p.body}
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.07] bg-ink-900/60 p-4">
                <p className="label mb-2.5">Checklist</p>
                <ul className="space-y-1.5">
                  {p.checks.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2 text-[12px] leading-snug text-steel-400"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-forge-500/70" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section id="safety" className="scroll-mt-24">
        <div className="mb-6 max-w-2xl">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-red-400">
            Safety
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Non-negotiable
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-steel-400">
            These are the hazards that end builds and injure people. They are not
            disclaimers — they are the reason the step order exists.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {SAFETY.map((s) => (
            <div
              key={s.title}
              className="rounded-xl border border-red-500/15 bg-red-500/[0.03] p-5"
            >
              <h3 className="text-[13.5px] font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-steel-400">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel p-8">
        <h2 className="text-xl font-semibold tracking-tight text-white">
          Put it to work
        </h2>
        <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-steel-400">
          Open a template to see the method applied end to end, or start a blank
          build and work the six phases yourself.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/templates" className="btn-primary">
            Open a template
          </Link>
          <Link href="/builds/new" className="btn-ghost">
            Start a build
          </Link>
        </div>
      </section>
    </div>
  );
}
