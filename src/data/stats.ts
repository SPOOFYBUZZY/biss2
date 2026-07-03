export const impactStats = [
  { value: 30, suffix: "+", label: "Servo-Hydraulic UTMs", note: "Universal Testing Machines" },
  { value: 2000, suffix: " kN", label: "Max Test Capacity", note: "500 N – 2000 kN range" },
  { value: 1150, suffix: "°C", label: "Temperature Range", note: "−150 °C to 1000 °C" },
  { value: 15, suffix: "", label: "Structural Actuators", note: "10 kN – 150 kN" },
  { value: 10, suffix: " kN·m", label: "Torsional Capacity", note: "Torsional test system" },
  { value: 24, suffix: "/7", label: "Lab Operations", note: "Continuous testing" },
];

export const credentials = [
  "NABL Accredited",
  "ISO/IEC 17025:2017",
  "NADCAP Composite Testing",
  "DGAQA Certified",
  "24/7 Lab Operations",
  "1 N – 2 MN Testing Capacity",
  "IoT-Ready Systems",
  "Peenya, Bangalore",
];

export const industries = [
  { name: "Automotive", tag: "OEM & Tier-1" },
  { name: "Aerospace & Defence", tag: "DGAQA / NADCAP" },
  { name: "Renewable Energy", tag: "Wind & Solar" },
  { name: "Medical Devices", tag: "ISO 10993 / ASTM F" },
  { name: "Manufacturing", tag: "Heavy & Precision" },
  { name: "Research & Academia", tag: "R&D Partners" },
];

export const stressStrainCurve = {
  // sampled points (strain %, stress MPa) — for the intro loader + SVG fallback
  points: [
    [0, 0], [0.05, 120], [0.1, 240], [0.15, 360], [0.2, 460],
    [0.28, 540], [0.4, 590], [0.55, 610], [0.72, 620], [0.85, 615],
    [0.92, 600], [0.96, 540], [0.98, 300], [1.0, 0],
  ] as [number, number][],
  yieldPoint: { strain: 0.28, stress: 540 },
  ultimatePoint: { strain: 0.72, stress: 620 },
  fracturePoint: { strain: 0.98, stress: 300 },
};
