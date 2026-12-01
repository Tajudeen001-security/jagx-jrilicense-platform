import type { Build, BuildCategory, BuildStatus, Constraints } from "./types";
import { newId } from "./store";

export const DEFAULT_CONSTRAINTS: Constraints = {
  budget: 0,
  currency: "USD",
  tools: "",
  skill: "",
  power: "",
  environment: "",
  deadline: "",
};

export function emptyBuild(
  name: string,
  category: BuildCategory,
  summary = ""
): Build {
  const now = new Date().toISOString();
  return {
    id: newId("build"),
    name: name.trim() || "Untitled build",
    category,
    summary,
    status: "concept",
    tags: [],
    createdAt: now,
    updatedAt: now,
    constraints: { ...DEFAULT_CONSTRAINTS },
    bom: [],
    steps: [],
    docs: [],
    risks: [],
  };
}

export interface Template {
  id: string;
  name: string;
  category: BuildCategory;
  blurb: string;
  build: () => Build;
}

function step(
  title: string,
  detail: string,
  tools: string[],
  durationMin: number,
  safety = ""
) {
  return {
    id: newId("step"),
    title,
    detail,
    tools,
    durationMin,
    safety,
    done: false,
  };
}

function part(
  name: string,
  spec: string,
  qty: number,
  unitPrice: number,
  supplier: string,
  partNumber: string,
  category: string,
  notes = ""
) {
  return {
    id: newId("part"),
    name,
    spec,
    qty,
    unitPrice,
    supplier,
    partNumber,
    category,
    status: "needed" as const,
    notes,
  };
}

function risk(hazard: string, severity: "low" | "medium" | "high", mitigation: string) {
  return { id: newId("risk"), hazard, severity, mitigation };
}

function doc(title: string, body: string) {
  return {
    id: newId("doc"),
    title,
    body,
    updatedAt: new Date().toISOString(),
  };
}

function base(
  name: string,
  category: BuildCategory,
  summary: string,
  status: BuildStatus,
  tags: string[],
  constraints: Partial<Constraints>
): Build {
  const b = emptyBuild(name, category, summary);
  b.status = status;
  b.tags = tags;
  b.constraints = { ...DEFAULT_CONSTRAINTS, ...constraints };
  return b;
}

/* ------------------------------------------------------------------ */
/* Template 1 — differential-drive rover                              */
/* ------------------------------------------------------------------ */
function roverTemplate(): Build {
  const b = base(
    "Differential-drive rover",
    "robot",
    "Two-wheel differential drive with a caster, ESP32 control, and a 3S LiPo pack. A first real robot: it moves, it senses, it stops when told.",
    "design",
    ["rover", "esp32", "differential-drive", "beginner"],
    {
      budget: 320,
      tools: "Soldering iron, multimeter, M3/M4 hex keys, drill, hacksaw or angle grinder",
      skill: "Beginner — comfortable soldering and basic wiring",
      power: "3S LiPo (11.1 V nominal)",
      environment: "Indoor, flat floor",
      deadline: "4 weekends",
    }
  );

  b.bom = [
    part("ESP32 DevKitC", "WROOM-32, 3.3 V logic", 1, 9, "Espressif / reseller", "ESP32-DEVKITC-32D", "Electronics", "Verify strapped pins before assigning GPIO."),
    part("NEMA 17 stepper", "1.8°/step, 0.45 N·m", 2, 14, "StepperOnline / Amazon", "17HS4401", "Motion", "Check shaft diameter — 5 mm vs 6.35 mm changes your coupler."),
    part("TMC2209 driver module", "UART, ~2 A RMS", 2, 8, "BigTreeTech / reseller", "TMC2209 v1.3", "Motion", "Set current limit before first move."),
    part("Wheel, 100 mm rubber", "6 mm bore or matched hub", 2, 7, "RobotShop / Amazon", "—", "Motion", "Match bore to your shaft or print a coupler."),
    part("Caster wheel, 50 mm", "Swivel, ball bearing", 1, 5, "Hardware store", "—", "Motion"),
    part("Buck converter 5 A", "Set to 5.0 V output", 1, 7, "Pololu / Amazon", "D24V50F5 (verify)", "Power", "Set output with a meter before connecting the ESP32."),
    part("LiPo 3S 5000 mAh", "11.1 V, 30C+", 1, 45, "Hobby shop", "—", "Power", "LiPo safety rules apply — see risks."),
    part("Inline fuse holder + 5 A fuses", "ATO blade", 1, 8, "Auto parts store", "—", "Power", "Fuse close to battery positive."),
    part("Aluminium plate 3 mm", "300×200 mm, 6061", 1, 18, "Metal supplier", "—", "Structure", "Or 18 mm plywood for a first prototype."),
    part("M3/M4 bolt & standoff kit", "Assorted", 1, 20, "Hardware store", "—", "Fasteners"),
    part("HC-SR04 ultrasonic sensor", "5 V, ~2 cm–4 m", 1, 3, "Reseller", "HC-SR04", "Sensors", "5 V device — use a divider on the echo line into a 3.3 V ESP32."),
  ];

  b.steps = [
    step("Define the drivetrain geometry", "Wheelbase and track width set your turning behaviour. For a differential drive, put the drive wheels on a common axis and the caster behind or ahead. Sketch it at 1:1 on paper before cutting anything.", ["Paper", "Ruler", "Pencil"], 45),
    step("Cut and drill the chassis plate", "Mark out motor mounts, caster mount and electronics footprint. Drill pilot holes first, then open to size. Deburr every hole — burrs crack printed parts and cut wires.", ["Drill", "Hacksaw or angle grinder", "File", "Centre punch"], 90, "Eye protection and gloves when cutting metal. Clamp the workpiece."),
    step("Mount motors and wheels", "Bolt the steppers to the plate with the shaft square to the plate. Fit wheels and check both are parallel and touch the floor evenly with the caster fitted.", ["Hex keys", "Square", "Tape measure"], 60),
    step("Wire power: battery → fuse → buck → ESP32", "Battery positive to fuse, fuse to buck input, buck output to the ESP32 5 V/VIN pin. Common ground everywhere. Do NOT connect the ESP32 until you have measured 5.0 V at the buck output.", ["Multimeter", "Soldering iron", "Wire strippers"], 60, "LiPo: no shorts, no reverse polarity. Check polarity twice before connecting."),
    step("Wire the stepper drivers", "Motor coils to driver outputs (A1/A2/B1/B2), driver logic to ESP32, driver power to the battery rail through the fuse. Identify coil pairs with a multimeter — continuity between the two wires of one coil.", ["Multimeter", "Screwdriver", "Ferrule crimper"], 90, "Power off while wiring. Never hot-plug a stepper — it can kill the driver."),
    step("Set driver current and test one motor", "Set the TMC2209 current to the motor's rated current (start at 70% of rated). Upload a slow single-step test. Confirm direction, then invert in firmware if needed.", ["USB cable", "Arduino IDE / PlatformIO", "Small screwdriver"], 60),
    step("Add the ultrasonic sensor", "Mount forward-facing at ~15 cm height. Power from 5 V, echo through a divider into a 3.3 V-safe GPIO.", ["Soldering iron", "Resistors for divider"], 45),
    step("Write the stop-on-obstacle loop", "Read distance, drive forward, stop and turn when below threshold. Add a hard timeout so a sensor failure cannot leave it driving.", ["Laptop"], 120),
    step("Floor test and tune", "Test on a clear floor at low speed. Check for skipped steps (a clicking motor means current too low or acceleration too high). Tune acceleration before raising top speed.", ["Tape measure", "Chalk"], 60, "Keep hands and cables clear of wheels while powered."),
  ];

  b.risks = [
    risk("LiPo fire from short circuit, over-discharge or punctured cell", "high", "Fuse at the battery, never charge unattended, balance-charge only, store in a LiPo bag, discard any puffed cell."),
    risk("Stepper driver overheating", "medium", "Fit heatsinks, set current to motor rating, add airflow, check driver temperature after 10 minutes of running."),
    risk("Rover drives into something or off a step", "medium", "Hard-coded timeout in firmware, physical kill switch on the battery lead, test at low speed first."),
    risk("5 V sensor into 3.3 V GPIO", "medium", "Voltage divider on the echo line; verify with a meter before connecting."),
  ];

  b.docs = [
    doc("Design intent", "A first real robot. Success = it drives forward, stops before an obstacle, and survives a 20-minute run without a thermal shutdown.\n\nNon-goals: autonomy, mapping, payload. Those come after the drivetrain is proven."),
    doc("Wiring notes", "Power: LiPo + → 5 A fuse → buck IN+; LiPo − → buck IN− and common ground.\nBuck OUT 5.0 V → ESP32 5V pin.\nDrivers: VMOT from fused battery rail, GND common, STEP/DIR/EN to ESP32 GPIOs.\nSensor: HC-SR04 VCC 5 V, TRIG direct GPIO, ECHO through divider."),
  ];

  return b;
}

/* ------------------------------------------------------------------ */
/* Template 2 — welded tube chassis                                   */
/* ------------------------------------------------------------------ */
function chassisTemplate(): Build {
  const b = base(
    "Welded tube kart chassis",
    "structure",
    "A 25×25×1.6 mm mild-steel spaceframe for a small kart or buggy. Jig-first, weld-second: the jig is what keeps it square.",
    "design",
    ["welding", "chassis", "mig", "spaceframe"],
    {
      budget: 900,
      tools: "MIG welder (min 100 A), angle grinder, tube notcher or hole saw, welding table or flat floor, clamps, square, digital angle finder",
      skill: "Intermediate — you can run a consistent MIG bead on 1.6 mm wall",
      power: "Mains 230 V for the welder",
      environment: "Ventilated workshop, fire-safe floor",
      deadline: "6–8 weekends",
    }
  );

  b.bom = [
    part("Steel SHS 25×25×1.6", "Mild steel, 6 m lengths", 4, 36, "Steel merchant", "SHS 25x25x1.6", "Structure", "Buy 10% extra for test cuts and mistakes."),
    part("MIG wire ER70S-6 0.8 mm", "5 kg spool", 1, 22, "Welding supplier", "ER70S-6 0.8", "Fabrication"),
    part("Shielding gas, Ar/CO2 mix", "Cylinder rental + fill", 1, 90, "Gas supplier", "—", "Fabrication", "Cylinder rental terms vary — confirm before budgeting."),
    part("Cutting discs 115 mm", "1 mm, pack of 10", 2, 12, "Hardware store", "—", "Fabrication"),
    part("Grinding discs 115 mm", "6 mm, pack of 5", 1, 14, "Hardware store", "—", "Fabrication"),
    part("Welding table or 18 mm ply jig base", "Flat, true surface", 1, 120, "Supplier / DIY", "—", "Tooling", "Flatness matters more than the table's brand."),
    part("M8 bolts, nuts, washers", "Grade 8.8, assorted", 1, 30, "Hardware store", "—", "Fasteners"),
    part("Rivnuts M6 + tool", "For mounting brackets to tube", 1, 30, "Hardware store", "—", "Fasteners"),
    part("Anti-spatter spray", "500 ml", 1, 10, "Welding supplier", "—", "Fabrication"),
    part("Auto-darkening welding helmet", "EN 379, shade 9–13", 1, 70, "Welding supplier", "—", "Safety", "Non-negotiable. Do not weld without one."),
    part("Leather gloves, apron, respirator", "Welding-grade", 1, 60, "Welding supplier", "—", "Safety"),
  ];

  b.steps = [
    step("Draw the frame at 1:1", "Full-size layout on the floor or a sheet of ply. Mark every node. This drawing is your jig reference — if it is wrong, the chassis is wrong.", ["Ply sheet", "Chalk/marker", "Tape measure", "Square"], 120),
    step("Build the jig", "Screw blocks to the ply along the outside of each tube run so tubes drop into place and stay. The jig holds geometry; clamps hold the tube.", ["Drill", "Screws", "Offcut blocks"], 180),
    step("Cut tubes to length", "Cut square within 0.5 mm. Label every piece with its position. Deburr both ends.", ["Angle grinder", "Tape measure", "Marker", "File"], 240, "Full face shield, gloves, hearing protection. Clamp every cut."),
    step("Notch the tube ends", "Fish-mouth each joint with a tube notcher or hole saw so the tube sits on the mating tube with minimal gap. A gap over 1 mm will blow through on 1.6 mm wall.", ["Tube notcher / hole saw", "Grinder", "File"], 300, "Notching throws hot swarf — face shield and sleeves."),
    step("Tack the frame in the jig", "Tack in a cross pattern — opposite corners, then the middle. Check diagonals after every few tacks. Correct while tacks are small; once fully welded, correction means cutting.", ["MIG welder", "Square", "Tape measure", "Clamps"], 240, "Hot work: fire extinguisher within reach, clear the area, ventilate."),
    step("Check square and flatness", "Measure both diagonals — they must match within ~2 mm. Check the frame sits flat on the table with no rocking. Fix now, not later.", ["Tape measure", "Straight edge", "Feeler gauges"], 60),
    step("Weld out, alternating sides", "Weld short runs on opposite sides of the frame in rotation to balance heat and limit distortion. Let it cool between passes. Do not chase a full bead in one go.", ["MIG welder", "Wire brush", "Chipping hammer"], 480, "Ventilation, respirator for galvanised or painted stock, fire watch for 30 min after."),
    step("Dress welds and inspect", "Grind only where needed for fitment. Inspect every weld for undercut, porosity and lack of fusion. Re-weld anything suspect — a chassis is a structure, not a cosmetic part.", ["Grinder", "Wire brush", "Flashlight", "Magnifier"], 180, "Grinding sparks: shield, no flammables nearby."),
    step("Fit mounts and brackets", "Rivnut or weld bungs for engine/motor mounts, seat mounts and suspension pickups. Drill through the tube only where the load path allows — never through a highly loaded node.", ["Drill", "Rivnut tool", "Bolts"], 240),
    step("Prime and paint", "Degrease, scuff, prime with an etch or epoxy primer, then topcoat. Paint is corrosion protection, not decoration.", ["Degreaser", "Primer", "Paint", "Respirator"], 240, "Solvent and paint fumes: respirator, ventilation, no ignition sources."),
  ];

  b.risks = [
    risk("Fire from hot work and sparks", "high", "Clear a 10 m radius of flammables, extinguisher at hand, fire watch for 30 minutes after the last weld, no welding near fuel or solvent."),
    risk("Fume inhalation (metal fume fever, galvanised zinc)", "high", "Forced ventilation, respirator, never weld galvanised or painted steel without stripping and extraction."),
    risk("Structural failure of a weld in service", "high", "Full penetration on loaded joints, no undercut, inspect every weld, and load-test the finished frame before it carries a person."),
    risk("Distortion making the frame unusable", "medium", "Jig first, tack in a cross pattern, weld in short alternating runs, check diagonals throughout."),
    risk("Grinder kickback and disc burst", "high", "Guard on, correct disc for the job, never exceed rated RPM, full face shield, both hands on the tool."),
  ];

  b.docs = [
    doc("Weld procedure notes", "Material: SHS 25×25×1.6 mild steel.\nProcess: MIG, ER70S-6 0.8 mm, Ar/CO2.\nSettings starting point: ~60–80 A, wire feed to suit, on 1.6 mm wall. Tune on offcuts of the SAME thickness before touching the frame.\nJoint prep: fish-mouth notch, gap under 1 mm, clean bare metal within 25 mm of the weld.\nSequence: tack cross-pattern → check diagonals → weld in short alternating runs."),
    doc("Inspection checklist", "[ ] Both diagonals within 2 mm\n[ ] Frame sits flat, no rocking\n[ ] No undercut on any weld\n[ ] No visible porosity\n[ ] All nodes fully welded\n[ ] Mounts drilled away from loaded nodes\n[ ] Primer + topcoat complete"),
  ];

  return b;
}

/* ------------------------------------------------------------------ */
/* Template 3 — custom electronics module                             */
/* ------------------------------------------------------------------ */
function electronicsTemplate(): Build {
  const b = base(
    "Sensor + relay control module",
    "electronics",
    "A DIN-rail style control module: 12 V input, fused, buck-regulated 5 V logic, relay output, and a sensor input with proper protection. The pattern behind most real control boxes.",
    "design",
    ["electronics", "relay", "power", "enclosure"],
    {
      budget: 140,
      tools: "Soldering iron, multimeter, wire strippers, crimpers, drill or step drill",
      skill: "Beginner–intermediate soldering",
      power: "12 V DC supply, 2 A minimum",
      environment: "Bench",
      deadline: "2 weekends",
    }
  );

  b.bom = [
    part("Enclosure, IP65 ABS", "~150×100×70 mm", 1, 14, "Electrical supplier", "—", "Enclosure", "Size it around the relay and terminal blocks, not the PCB."),
    part("DIN terminal blocks", "2.5 mm², screw", 10, 1, "Electrical supplier", "—", "Wiring"),
    part("Buck converter 5 A", "12 V in, 5 V out", 1, 7, "Pololu / Amazon", "—", "Power", "Set output before connecting logic."),
    part("Relay module, 5 V, 10 A", "Opto-isolated, 1 channel", 1, 6, "Reseller", "—", "Output", "Check the contact rating for your actual load, especially inductive loads."),
    part("Flyback diode 1N4007", "For DC inductive loads", 5, 0.2, "Reseller", "1N4007", "Output", "Across the coil/load, cathode to positive."),
    part("Inline fuse holder + 2 A fuses", "ATO blade", 1, 8, "Auto parts store", "—", "Power"),
    part("ESP32 DevKitC", "3.3 V logic", 1, 9, "Reseller", "ESP32-DEVKITC-32D", "Electronics"),
    part("Sensor (e.g. inductive proximity)", "12 V, NPN or PNP — pick one", 1, 18, "Industrial supplier", "—", "Sensors", "NPN vs PNP changes your input circuit. Decide before wiring."),
    part("Resistor kit", "1/4 W, assorted", 1, 8, "Reseller", "—", "Electronics"),
    part("Cable gland M12", "IP68", 3, 2, "Electrical supplier", "—", "Enclosure"),
    part("Wire, 0.75 mm²", "Red/black/blue, 5 m each", 1, 15, "Electrical supplier", "—", "Wiring"),
  ];

  b.steps = [
    step("Draw the wiring diagram before you cut wire", "Every connection on one page: 12 V in, fuse, buck, ESP32, relay coil, relay contacts, sensor, terminals. Label every wire. This drawing is the build.", ["Paper", "Pencil", "Ruler"], 60),
    step("Lay out the enclosure", "Place every component inside the box on the bench. Check clearance for the relay, terminal blocks and cable glands. Mark and drill mounting holes.", ["Marker", "Drill / step drill", "Deburring tool"], 60, "Drilling plastic: clamp it, low speed, eye protection."),
    step("Mount components", "Screw or DIN-mount everything. Keep mains-class separation if any part of the box ever touches mains — for 12 V only, keep power and signal wiring physically apart anyway.", ["Screwdriver", "M3 screws"], 45),
    step("Wire the power path", "12 V + → fuse → buck IN+ → relay module VCC. 12 V − → buck IN− → common ground bus. Measure 5.0 V at the buck output before connecting the ESP32.", ["Wire strippers", "Crimper", "Multimeter"], 60, "Check polarity twice. A reversed 12 V kills the buck and the ESP32."),
    step("Wire the sensor input", "NPN sensor: open collector to ground — use a pull-up to 3.3 V and a series resistor into the GPIO. PNP sensor: it switches +12 V — use a divider to bring it to 3.3 V. Never feed 12 V into a GPIO.", ["Soldering iron", "Resistors", "Multimeter"], 60),
    step("Wire the relay output", "ESP32 GPIO → relay IN. Relay COM/NO to the load circuit. Flyback diode across any DC inductive load, cathode to positive.", ["Screwdriver", "Soldering iron"], 45),
    step("Bench test with no load", "Power up with the load disconnected. Confirm 5 V rail, confirm the relay clicks on command, confirm the sensor input reads correctly when triggered.", ["Multimeter", "Laptop"], 45),
    step("Test with the real load", "Connect the load through the relay. Check the relay does not chatter and the contacts do not get hot. Measure current draw against the fuse rating.", ["Clamp meter", "Multimeter"], 45, "Inductive loads can arc — do not open the enclosure while energised."),
    step("Strain relief and close up", "Fit cable glands, strain-relieve every cable, label every terminal, close the lid. Label the box with input voltage and fuse rating.", ["Cable glands", "Labels", "Screwdriver"], 45),
  ];

  b.risks = [
    risk("Reverse polarity destroying the electronics", "medium", "Fuse on the input, keyed connectors, and a series diode or ideal-diode on the 12 V input if the box may be wired by others."),
    risk("Relay contact welding on an inductive load", "medium", "Flyback diode on DC loads, snubber on AC, and a relay rated well above the load current."),
    risk("12 V into a 3.3 V GPIO", "high", "Divider or opto-isolation on every input that can see more than 3.3 V. Verify with a meter before connecting."),
    risk("Mains voltage inside the same enclosure", "high", "If any mains is involved, use a proper mains-rated enclosure, maintain creepage/clearance, earth-bond the metal parts, and have it checked by a qualified person. Do not improvise mains wiring."),
  ];

  b.docs = [
    doc("Wiring schedule", "Terminal 1: 12 V in +\nTerminal 2: 12 V in − (0 V)\nTerminal 3: fused 12 V to buck IN+\nTerminal 4: buck OUT 5 V → ESP32 5V\nTerminal 5: 0 V bus\nTerminal 6: sensor +12 V\nTerminal 7: sensor signal → divider → GPIO\nTerminal 8: relay COM\nTerminal 9: relay NO → load +\nTerminal 10: load − → 0 V"),
  ];

  return b;
}

export const TEMPLATES: Template[] = [
  {
    id: "tpl_rover",
    name: "Differential-drive rover",
    category: "robot",
    blurb: "Two steppers, a caster, an ESP32 and a 3S LiPo. A complete first robot with BOM, wiring and a stop-on-obstacle loop.",
    build: roverTemplate,
  },
  {
    id: "tpl_chassis",
    name: "Welded tube kart chassis",
    category: "structure",
    blurb: "25×25×1.6 mm mild steel spaceframe. Jig-first workflow, weld sequence, distortion control and an inspection checklist.",
    build: chassisTemplate,
  },
  {
    id: "tpl_electronics",
    name: "Sensor + relay control module",
    category: "electronics",
    blurb: "12 V in, fused, buck-regulated 5 V logic, protected sensor input and a relay output — the pattern behind most control boxes.",
    build: electronicsTemplate,
  },
];
