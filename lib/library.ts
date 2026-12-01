import type { LibraryPart } from "./types";

/**
 * Component library.
 *
 * IMPORTANT: prices are TYPICAL street prices in USD at time of writing and are
 * deliberately rounded. They are planning estimates, not quotes. Every entry
 * carries a `verify` field telling you exactly what to confirm against the
 * supplier datasheet before you buy — part numbers and specs change.
 */
export const LIBRARY: LibraryPart[] = [
  // ---- Motion / actuators ----
  {
    id: "lib_nema17",
    name: "NEMA 17 stepper motor",
    category: "Motion",
    spec: "1.8°/step, 42×42 mm frame, 0.4–0.6 N·m holding torque (typical 40 mm body)",
    typicalPrice: 14,
    unit: "each",
    notes: "Pair with a current-controlled driver. Torque falls off fast with speed — check the torque/speed curve, not just holding torque.",
    verify: "Holding torque, rated current per phase, shaft diameter (5 mm vs 6.35 mm) and body length.",
  },
  {
    id: "lib_tmc2209",
    name: "TMC2209 stepper driver module",
    category: "Motion",
    spec: "Up to ~2 A RMS with heatsink, 4.75–29 V motor supply, UART configurable, stealthChop",
    typicalPrice: 8,
    unit: "each",
    notes: "Set the current limit BEFORE first move. Too high cooks the motor, too low causes skipped steps.",
    verify: "Continuous current rating with your cooling, and whether the board has a UART pin broken out.",
  },
  {
    id: "lib_servo_mg996",
    name: "Hobby servo (MG996R class)",
    category: "Motion",
    spec: "~10 kg·cm stall torque at 6 V, 180° travel, plastic/metal gear variants",
    typicalPrice: 9,
    unit: "each",
    notes: "Stall current spikes to ~2.5 A each. Never power servos from the microcontroller's 5 V rail.",
    verify: "Stall current, gear material, and whether it is genuine or a clone (clones vary wildly).",
  },
  {
    id: "lib_bldc_5065",
    name: "BLDC outrunner (50 mm class)",
    category: "Motion",
    spec: "~5065 size, 270–350 KV typical, used with a matched ESC or FOC driver",
    typicalPrice: 45,
    unit: "each",
    notes: "Needs a real controller (VESC-class or FOC driver) for smooth low-speed torque. Sensorless startup is rough under load.",
    verify: "KV rating, max continuous current, shaft and mounting pattern, hall sensor availability.",
  },

  // ---- Structure ----
  {
    id: "lib_2020_extrusion",
    name: "2020 aluminium extrusion",
    category: "Structure",
    spec: "20×20 mm T-slot, 6 mm slot, 6063-T5, sold per metre",
    typicalPrice: 9,
    unit: "per metre",
    notes: "Cut square within 0.5 mm or frames go out of true. Use corner brackets plus a gusset on loaded joints.",
    verify: "Slot width (6 mm vs 8 mm) and wall thickness — cheap extrusion is thin-walled and flexes.",
  },
  {
    id: "lib_steel_tube_25",
    name: "Steel tube, 25×25×1.6 mm SHS",
    category: "Structure",
    spec: "Square hollow section, 1.6 mm wall, mild steel (S275/S355)",
    typicalPrice: 6,
    unit: "per metre",
    notes: "For chassis work. Weld with MIG on 1.6 mm wall at ~60–80 A; practice on offcuts first.",
    verify: "Actual wall thickness (nominal vs measured) and steel grade from the supplier's mill certificate.",
  },
  {
    id: "lib_plywood_18",
    name: "Birch plywood 18 mm",
    category: "Structure",
    spec: "18 mm, 9-ply birch, 1220×2440 mm sheet",
    typicalPrice: 55,
    unit: "per sheet",
    notes: "Good stiffness-to-cost for jigs, decks and prototype chassis. Seal edges against moisture.",
    verify: "Ply count and whether it is void-free — voids ruin screw holding and CNC edges.",
  },

  // ---- Electronics ----
  {
    id: "lib_esp32_devkit",
    name: "ESP32 DevKitC (WROOM-32)",
    category: "Electronics",
    spec: "Dual-core 240 MHz, Wi-Fi + BLE, 3.3 V logic, ~20 usable GPIO",
    typicalPrice: 9,
    unit: "each",
    notes: "3.3 V logic only — a 5 V sensor signal will damage pins. Budget current per pin (~40 mA absolute max, far less in practice).",
    verify: "Which GPIOs are strapped/boot pins on your exact board revision before assigning them.",
  },
  {
    id: "lib_arduino_nano",
    name: "Arduino Nano (ATmega328P)",
    category: "Electronics",
    spec: "16 MHz, 5 V logic, 14 digital / 8 analog pins, 32 KB flash",
    typicalPrice: 6,
    unit: "each",
    notes: "5 V logic, robust and simple. No Wi-Fi. Good for a dedicated motor/sensor controller.",
    verify: "Whether it is a genuine ATmega328P or a CH340 clone board (driver differences).",
  },
  {
    id: "lib_buck_5a",
    name: "Buck converter module, 5 A",
    category: "Electronics",
    spec: "Adjustable output, ~5 A continuous with cooling, wide input (e.g. 8–36 V)",
    typicalPrice: 7,
    unit: "each",
    notes: "Set the output voltage with a meter BEFORE connecting the load. Add a fuse on the input.",
    verify: "Continuous current with your heatsinking and the minimum input-output differential.",
  },
  {
    id: "lib_lipo_3s",
    name: "LiPo pack, 3S 5000 mAh",
    category: "Power",
    spec: "11.1 V nominal, 12.6 V full, 30–50 C discharge typical",
    typicalPrice: 45,
    unit: "each",
    notes: "SAFETY: never charge unattended, never discharge below ~3.3 V/cell, use a balance charger and a LiPo-safe bag.",
    verify: "Continuous C rating, connector type, and that the pack has a balance lead.",
  },
  {
    id: "lib_fuse_holder",
    name: "Inline blade fuse holder + fuses",
    category: "Power",
    spec: "ATO/ATC blade, 1–30 A assortment",
    typicalPrice: 8,
    unit: "kit",
    notes: "Size the fuse at ~1.25× expected continuous current, and place it as close to the battery positive as possible.",
    verify: "Holder current rating — cheap holders are rated far below the fuse they accept.",
  },

  // ---- Fasteners / joining ----
  {
    id: "lib_m5_bolts",
    name: "M5 socket-head bolt assortment",
    category: "Fasteners",
    spec: "M5×10 to M5×60, grade 8.8, with nyloc nuts and washers",
    typicalPrice: 25,
    unit: "kit",
    notes: "M5 is the workhorse for 2020 extrusion and light chassis. Use nyloc or threadlocker anywhere that vibrates.",
    verify: "Grade marking on the head (8.8 vs unmarked soft steel).",
  },
  {
    id: "lib_rivet_nut",
    name: "Rivnut / blind rivet nut kit",
    category: "Fasteners",
    spec: "M4–M8 aluminium or steel rivnuts with setting tool",
    typicalPrice: 30,
    unit: "kit",
    notes: "The clean way to put a threaded hole in thin tube or sheet without welding a bung.",
    verify: "Grip range of the rivnut against your actual material thickness.",
  },

  // ---- Fabrication consumables ----
  {
    id: "lib_mig_wire",
    name: "MIG wire ER70S-6, 0.8 mm",
    category: "Fabrication",
    spec: "0.8 mm solid wire, 5 kg spool, for mild steel with CO2/Ar mix",
    typicalPrice: 22,
    unit: "spool",
    notes: "Match wire diameter to material thickness: 0.8 mm is right for ~1.5–3 mm steel.",
    verify: "Wire diameter matches your liner and drive rolls.",
  },
  {
    id: "lib_cutting_discs",
    name: "Cutting & grinding disc set (115 mm)",
    category: "Fabrication",
    spec: "1 mm cutting discs + 6 mm grinding discs, 115 mm, for a 4.5-inch angle grinder",
    typicalPrice: 18,
    unit: "pack",
    notes: "SAFETY: full face shield, never remove the guard, never exceed the disc's rated RPM.",
    verify: "Disc max RPM is above your grinder's no-load RPM.",
  },
];

export const LIBRARY_CATEGORIES = Array.from(
  new Set(LIBRARY.map((p) => p.category))
).sort();
