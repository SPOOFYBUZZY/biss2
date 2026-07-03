export type Product = {
  slug: string;
  group: "Testing Machines & Systems" | "Components & Instrumentation" | "Software & Calibration";
  name: string;
  eyebrow: string;
  overview: string;
  features: string[];
  applications: string[];
  industries: string[];
  spec?: Array<[string, string]>;
};

export const products: Product[] = [
  {
    slug: "universal-testing-machines",
    group: "Testing Machines & Systems",
    name: "Universal Testing Machines",
    eyebrow: "Servo-hydraulic UTM · 1 N – 2 MN",
    overview:
      "BISS Universal Testing Machines deliver precision tensile, compression, flexural and shear testing across the widest capacity range in India, from micro-Newton load cells to 2000 kN frames.",
    features: [
      "Servo-hydraulic and electromechanical configurations",
      "Closed-loop control at 5 kHz sampling",
      "Modular grip and fixture interface",
      "Test-by-Wire / Test-by-WiFi / Test-by-Net connectivity",
      "Automated ASTM and ISO test sequences",
    ],
    applications: ["Tensile", "Compression", "Bend / Flexural", "Shear", "Peel"],
    industries: ["Automotive", "Aerospace", "Composites", "Research"],
    spec: [
      ["Capacity range", "1 N – 2000 kN"],
      ["Frames", "Single & twin-column, floor-standing"],
      ["Control loop", "5 kHz closed-loop servo"],
      ["Data acquisition", "24-bit, up to 100 kS/s"],
      ["Standards", "ASTM E4, E8, E9, E21 · ISO 6892, 7500"],
    ],
  },
  {
    slug: "damper-test-systems",
    group: "Testing Machines & Systems",
    name: "Damper Test Systems",
    eyebrow: "Ride & handling · characterisation",
    overview:
      "Full-cycle characterisation of automotive shock absorbers and dampers — force-velocity, force-displacement, indexing and endurance protocols on a servo-hydraulic linear actuator.",
    features: [
      "Sinusoidal, triangular and custom drive profiles",
      "Force-velocity and F-D plots with automatic reporting",
      "Temperature-controlled test chamber option",
      "Endurance and dyno-mode sequences",
    ],
    applications: ["Ride & handling", "NVH validation", "Endurance"],
    industries: ["Automotive", "Motorsport"],
  },
  {
    slug: "structural-test-systems",
    group: "Testing Machines & Systems",
    name: "Structural Test Systems",
    eyebrow: "Multi-actuator · durability rigs",
    overview:
      "Multi-channel servo-hydraulic rigs for full-scale structural qualification — up to 15 coordinated actuators from 10 kN to 150 kN driving complex load spectra on real vehicle and aerospace sub-assemblies.",
    features: [
      "Up to 15 synchronised actuators",
      "10 kN – 150 kN per channel",
      "Real-time distributed control",
      "Fatigue, static and combined loading",
    ],
    applications: ["Chassis durability", "Aerostructure qualification", "EV battery pack testing"],
    industries: ["Automotive", "Aerospace", "EV"],
  },
  {
    slug: "upgrades-and-retrofits",
    group: "Testing Machines & Systems",
    name: "Upgrades & Retrofits",
    eyebrow: "Extend the life of legacy frames",
    overview:
      "Retrofit legacy testing machines with modern BISS controllers, servo-valves and software — reclaiming decades of mechanical life with contemporary data acquisition and safety systems.",
    features: [
      "Controller and DAQ modernisation",
      "Servo-valve replacement and tuning",
      "Software migration to BISS test suite",
      "Full re-calibration & re-certification",
    ],
    applications: ["Legacy UTM upgrades", "Servo controller replacement"],
    industries: ["Manufacturing", "Research", "Defence"],
  },
  {
    slug: "controllers",
    group: "Components & Instrumentation",
    name: "Controllers",
    eyebrow: "Digital servo control",
    overview:
      "Multi-axis digital servo controllers engineered for hydraulic and electromechanical test systems — deterministic control loops, rich I/O and native integration with BISS test software.",
    features: ["Up to 16 control channels", "Deterministic 5 kHz loop", "Function generator per channel", "PID + adaptive control"],
    applications: ["UTM control", "Structural rigs", "Custom test benches"],
    industries: ["All"],
  },
  {
    slug: "actuators",
    group: "Components & Instrumentation",
    name: "Actuators",
    eyebrow: "Servo-hydraulic linear · rotary",
    overview:
      "Precision servo-hydraulic actuators from bench-scale to 150 kN with matched servo-valves, LVDTs and swivel joints for demanding structural and fatigue applications.",
    features: ["10 kN – 150 kN range", "Integrated LVDT", "Low-friction seals", "Matched servo-valves"],
    applications: ["Structural rigs", "Damper test", "Custom benches"],
    industries: ["Automotive", "Aerospace"],
  },
  {
    slug: "grips-and-fixtures",
    group: "Components & Instrumentation",
    name: "Grips & Fixtures",
    eyebrow: "Standards-compliant tooling",
    overview:
      "A complete library of grips and fixtures for tensile, compression, flexural and composite testing — hydraulic wedge, pneumatic, screw-side and specialised composite fixtures.",
    features: ["Hydraulic wedge grips", "Pneumatic side-action", "Composite IITRI, Combined Loading Compression", "Custom fixture design"],
    applications: ["Tensile", "Compression", "Composite testing"],
    industries: ["Composites", "Metals", "Polymers"],
  },
  {
    slug: "load-cells",
    group: "Components & Instrumentation",
    name: "Load Cells",
    eyebrow: "1 N – 2 MN · Class 0.5",
    overview:
      "Precision load cells calibrated to Class 0.5 across a range from 1 N to 2 MN, delivering traceable force measurement for every BISS test frame and third-party retrofit.",
    features: ["Class 0.5 accuracy", "Traceable NABL calibration", "Fatigue-rated variants", "Tension / compression / universal"],
    applications: ["All test systems"],
    industries: ["All"],
  },
  {
    slug: "extensometers",
    group: "Components & Instrumentation",
    name: "Extensometers",
    eyebrow: "Contact & non-contact strain",
    overview:
      "Clip-on, averaging and video extensometers for accurate strain measurement across metals, composites and elastomers — including high-temperature and DIC-compatible options.",
    features: ["Clip-on & averaging", "High-temp variants to 1000 °C", "Digital Image Correlation (DIC) integration", "Full-field 3D strain mapping"],
    applications: ["Tensile", "LCF", "Creep", "Fracture"],
    industries: ["Metals", "Composites", "Aerospace"],
  },
  {
    slug: "accessories",
    group: "Components & Instrumentation",
    name: "Accessories",
    eyebrow: "Environmental chambers · furnaces",
    overview:
      "Environmental chambers, high-temperature furnaces (up to 1000 °C), cryogenic conditioning (down to −150 °C) and specimen preparation tooling to complete any test lab.",
    features: ["Environmental chambers", "High-temp furnaces to 1000 °C", "Cryogenic conditioning to −150 °C", "Specimen preparation tooling"],
    applications: ["Temperature-controlled testing", "Conditioning"],
    industries: ["Aerospace", "Energy", "Research"],
  },
  {
    slug: "testing-software",
    group: "Software & Calibration",
    name: "Testing Software",
    eyebrow: "Test-by-Wire · Test-by-Net",
    overview:
      "The BISS test software suite delivers a unified environment for method authoring, execution, analysis and reporting — with IoT-native Test-by-Wire, Test-by-WiFi and Test-by-Net connectivity.",
    features: ["Method authoring & execution", "Real-time analysis", "Automated PDF & CSV reporting", "Remote monitoring (IoT)"],
    applications: ["All BISS test frames", "3rd-party retrofits"],
    industries: ["All"],
  },
  {
    slug: "calibration-equipment",
    group: "Software & Calibration",
    name: "Calibration Equipment",
    eyebrow: "Traceable · NABL",
    overview:
      "Reference load cells, calibration frames and full on-site calibration services traceable to national standards — keeping every test frame within Class 0.5 accuracy.",
    features: ["Reference load cells to 2 MN", "On-site calibration service", "NABL traceable", "Extensometer & displacement calibration"],
    applications: ["Force", "Displacement", "Strain"],
    industries: ["All"],
  },
];

export const productGroups = [
  {
    title: "Testing Machines & Systems",
    items: products.filter((p) => p.group === "Testing Machines & Systems"),
  },
  {
    title: "Components & Instrumentation",
    items: products.filter((p) => p.group === "Components & Instrumentation"),
  },
  {
    title: "Software & Calibration",
    items: products.filter((p) => p.group === "Software & Calibration"),
  },
];
