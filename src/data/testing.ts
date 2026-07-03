export type TestService = {
  slug: string;
  group: "Mechanical Testing" | "Composite Testing" | "Structural & Automotive" | "Medical Device Testing";
  name: string;
  eyebrow: string;
  overview: string;
  standards: Array<{ code: string; title: string }>;
  tempRange?: { min: number; max: number }; // °C
  capabilities: string[];
  related: string[];
};

export const testServices: TestService[] = [
  {
    slug: "tensile-testing",
    group: "Mechanical Testing",
    name: "Tensile Testing",
    eyebrow: "ASTM E8 / E8M · ISO 6892",
    overview:
      "Room-temperature and elevated-temperature tensile testing of metallic materials — yield, ultimate tensile strength, elongation and reduction of area — on servo-hydraulic UTMs from 5 kN to 2000 kN.",
    standards: [
      { code: "ASTM E8 / E8M", title: "Tension Testing of Metallic Materials" },
      { code: "ASTM E21", title: "Elevated Temperature Tension Tests of Metallic Materials" },
      { code: "ISO 6892-1", title: "Metallic materials — Tensile testing at room temperature" },
      { code: "ISO 6892-2", title: "Metallic materials — Tensile testing at elevated temperature" },
    ],
    tempRange: { min: -150, max: 1000 },
    capabilities: [
      "5 kN – 2000 kN capacity",
      "Contact & video extensometry",
      "Full stress-strain curve capture",
      "NABL accredited reporting",
    ],
    related: ["fracture-toughness", "low-cycle-fatigue", "high-strain-rate-dic"],
  },
  {
    slug: "fracture-toughness",
    group: "Mechanical Testing",
    name: "Fracture Toughness Testing",
    eyebrow: "ASTM E399 · E1820",
    overview:
      "Plane-strain fracture toughness (K_IC), J-integral and CTOD testing of metals and welds using pre-cracked SENB and CT specimens.",
    standards: [
      { code: "ASTM E399", title: "Linear-Elastic Plane-Strain Fracture Toughness K_IC" },
      { code: "ASTM E1820", title: "Measurement of Fracture Toughness" },
      { code: "ISO 12135", title: "Metallic materials — Unified method for fracture toughness" },
    ],
    tempRange: { min: -150, max: 600 },
    capabilities: ["K_IC, J_IC, CTOD", "SENB & CT specimens", "Fatigue pre-cracking", "Low-temperature testing"],
    related: ["tensile-testing", "low-cycle-fatigue"],
  },
  {
    slug: "low-cycle-fatigue",
    group: "Mechanical Testing",
    name: "Low Cycle Fatigue Testing",
    eyebrow: "ASTM E606 · ISO 12106",
    overview:
      "Strain-controlled low-cycle fatigue characterisation for lifing analysis of turbine discs, engine components and safety-critical structures.",
    standards: [
      { code: "ASTM E606", title: "Strain-Controlled Fatigue Testing" },
      { code: "ISO 12106", title: "Metallic materials — Axial-strain-controlled fatigue" },
    ],
    tempRange: { min: -50, max: 1000 },
    capabilities: ["Strain-controlled", "Isothermal & TMF", "High-temp extensometry", "Cyclic stress-strain analysis"],
    related: ["fatigue-sn", "creep-stress-rupture"],
  },
  {
    slug: "creep-stress-rupture",
    group: "Mechanical Testing",
    name: "Creep & Stress Rupture Testing",
    eyebrow: "ASTM E139 · E292",
    overview:
      "Long-duration creep and stress-rupture testing of high-temperature alloys — up to 1000 °C — for turbine, boiler and pressure-vessel qualification.",
    standards: [
      { code: "ASTM E139", title: "Conducting Creep, Creep-Rupture, and Stress-Rupture Tests" },
      { code: "ASTM E292", title: "Conducting Time-for-Rupture Notch Tension Tests" },
      { code: "ISO 204", title: "Metallic materials — Uniaxial creep testing" },
    ],
    tempRange: { min: 20, max: 1000 },
    capabilities: ["Constant load & constant stress", "Three-zone furnaces", "Extended-duration testing", "Rupture life prediction"],
    related: ["low-cycle-fatigue", "tensile-testing"],
  },
  {
    slug: "fatigue-sn",
    group: "Mechanical Testing",
    name: "Fatigue Testing (S-N Curve)",
    eyebrow: "ASTM E466 · ISO 1099",
    overview:
      "Load-controlled high-cycle fatigue testing to generate S-N curves and endurance limits for design allowables.",
    standards: [
      { code: "ASTM E466", title: "Force Controlled Constant Amplitude Axial Fatigue Tests" },
      { code: "ISO 1099", title: "Metallic materials — Fatigue testing — Axial force-controlled method" },
    ],
    tempRange: { min: -50, max: 600 },
    capabilities: ["Load-controlled HCF", "R-ratio programmable", "10⁷+ cycles", "S-N & Goodman diagrams"],
    related: ["low-cycle-fatigue", "tensile-testing"],
  },
  {
    slug: "high-strain-rate-dic",
    group: "Mechanical Testing",
    name: "High Strain Rate & DIC",
    eyebrow: "Dynamic testing · full-field strain",
    overview:
      "Dynamic tensile testing at strain rates up to 500 /s coupled with high-speed Digital Image Correlation for full-field strain mapping — essential for crash and impact modelling.",
    standards: [
      { code: "ISO 26203-2", title: "Metallic materials — Tensile testing at high strain rates" },
    ],
    capabilities: ["Strain rates up to 500 /s", "High-speed DIC", "Crash-relevant characterisation", "Constitutive model calibration"],
    related: ["tensile-testing"],
  },
  {
    slug: "gfrp-composite-testing",
    group: "Composite Testing",
    name: "GFRP Composite Testing",
    eyebrow: "ASTM D3039 · D3410 · ISO 14126",
    overview:
      "Glass-fibre reinforced polymer characterisation — tensile, compression, in-plane shear, flexural and open-hole testing — under NADCAP-accredited composite disciplines.",
    standards: [
      { code: "ASTM D3039", title: "Tensile Properties of Polymer Matrix Composites" },
      { code: "ASTM D3410", title: "Compressive Properties of Polymer Matrix Composites" },
      { code: "ISO 14126", title: "Fibre-reinforced plastic composites — Compressive properties" },
      { code: "ASTM D7078", title: "V-Notched Rail Shear" },
    ],
    tempRange: { min: -55, max: 200 },
    capabilities: ["NADCAP accredited", "Tension / compression / shear", "Open-hole & filled-hole", "Environmental conditioning"],
    related: ["cfrp-composite-testing"],
  },
  {
    slug: "cfrp-composite-testing",
    group: "Composite Testing",
    name: "CFRP Composite Testing",
    eyebrow: "Aerospace-grade characterisation",
    overview:
      "Carbon-fibre reinforced polymer testing for aerospace primary and secondary structures — including bearing, open-hole compression and interlaminar fracture toughness.",
    standards: [
      { code: "ASTM D3039", title: "Tensile Properties of PMC" },
      { code: "ASTM D6641", title: "Combined Loading Compression" },
      { code: "ASTM D5961", title: "Bearing Response of PMC" },
      { code: "ASTM D5528", title: "Mode I Interlaminar Fracture Toughness (G_IC)" },
    ],
    tempRange: { min: -55, max: 200 },
    capabilities: ["NADCAP accredited", "Aerospace allowables", "Interlaminar G_IC / G_IIC", "Bearing & bypass"],
    related: ["gfrp-composite-testing"],
  },
  {
    slug: "structural-testing",
    group: "Structural & Automotive",
    name: "Structural Testing",
    eyebrow: "Full-scale · multi-axis",
    overview:
      "Multi-actuator structural qualification of sub-assemblies — automotive chassis, aerospace panels, industrial structures — with synchronised load spectra and full instrumentation.",
    standards: [
      { code: "Custom protocols", title: "OEM-specific structural load cases" },
    ],
    capabilities: ["Up to 15 coordinated actuators", "10 – 150 kN per channel", "Real-time distributed control", "Strain-gauge instrumentation"],
    related: ["ev-structural-testing", "automotive-durability"],
  },
  {
    slug: "ev-structural-testing",
    group: "Structural & Automotive",
    name: "EV Structural Testing",
    eyebrow: "Battery pack · e-axle",
    overview:
      "Structural qualification of EV battery packs, e-axles and motor housings — combining mechanical load with environmental and safety validation.",
    standards: [
      { code: "UN R100", title: "Electric powertrain vehicle safety" },
      { code: "ISO 6469", title: "Electrically propelled road vehicles — Safety" },
    ],
    capabilities: ["Battery pack shock & vibration", "E-axle durability", "Motor housing fatigue", "Combined thermal + mechanical"],
    related: ["structural-testing", "automotive-durability"],
  },
  {
    slug: "automotive-durability",
    group: "Structural & Automotive",
    name: "Automotive Durability Testing",
    eyebrow: "Road-load simulation",
    overview:
      "Servo-hydraulic road-load simulation for suspension, powertrain mounts and chassis components — accelerated durability with real vehicle load spectra.",
    standards: [
      { code: "MIL-STD-810", title: "Environmental Engineering Considerations" },
      { code: "OEM specs", title: "Manufacturer durability protocols" },
    ],
    capabilities: ["Road-load simulation", "Multi-axial rigs", "Accelerated life testing", "Spectrum-load fatigue"],
    related: ["structural-testing", "ev-structural-testing"],
  },
  {
    slug: "medical-device-testing",
    group: "Medical Device Testing",
    name: "Medical Device Testing",
    eyebrow: "ASTM F · ISO",
    overview:
      "Mechanical characterisation of orthopaedic implants, stents, catheters and surgical instruments — fatigue, tensile, torsional and functional testing under regulatory frameworks.",
    standards: [
      { code: "ASTM F1717", title: "Spinal Implant Constructs in Vertebrectomy Model" },
      { code: "ASTM F2077", title: "Intervertebral Body Fusion Devices" },
      { code: "ISO 7206", title: "Implants for surgery — Partial and total hip-joint prostheses" },
    ],
    capabilities: ["Implant fatigue", "Stent radial fatigue", "Catheter tensile", "Physiological environments"],
    related: [],
  },
];

export const testGroups = [
  { title: "Mechanical Testing", items: testServices.filter((t) => t.group === "Mechanical Testing") },
  { title: "Composite Testing", items: testServices.filter((t) => t.group === "Composite Testing") },
  { title: "Structural & Automotive", items: testServices.filter((t) => t.group === "Structural & Automotive") },
  { title: "Medical Device Testing", items: testServices.filter((t) => t.group === "Medical Device Testing") },
];
