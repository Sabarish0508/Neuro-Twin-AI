export const factoryKPIs = {
  factoryHealth: "94.8%",
  healthTrend: "+2.4%",
  production: "14,850",
  productionGoal: "92.8% of Target",
  wasteScore: "2.1%",
  wasteTrend: "-0.8%",
  machineHealth: "6 / 6 Active",
  machineStatus: "1 Needs Attention",
  energyUsage: "80% Renewable",
  energyDetail: "45% Solar • 35% Grid",
  aiStatus: "98% Confidence",
  aiAction: "3 Recommendations Ready"
};

export const aiRecommendations = [
  {
    id: "rec-01",
    category: "Energy Tariff Shift",
    title: "Kiln Pre-heating Optimization",
    impact: "+$1,450 / day",
    carbon: "-380 kg CO2",
    description: "Shift pre-heating to 11:30 AM to capture peak solar generation.",
    confidence: "98%",
    applied: false,
    badgeColor: "mint"
  },
  {
    id: "rec-02",
    category: "Predictive Service",
    title: "CNC Spindle Vibration Alignment",
    impact: "Prevents 4.5h Stoppage",
    carbon: "-120 kg Waste",
    description: "Cell 04 CNC Milling Unit exhibits 3.8 mm/s vibration peak.",
    confidence: "94%",
    applied: false,
    badgeColor: "peach"
  },
  {
    id: "rec-03",
    category: "Material Yield",
    title: "Laser Cutting Path Nesting",
    impact: "+180 Alloy Parts",
    carbon: "-450 kg Scrap",
    description: "Generative nesting algorithm increases sheet yield from 88% to 95%.",
    confidence: "99%",
    applied: false,
    badgeColor: "blue"
  }
];

export const digitalTwinNodes = [
  {
    id: "cell-01",
    name: "Robotic Welding A1",
    type: "Automated Welding",
    status: "Optimal",
    health: 98,
    temp: "42.5°C",
    vibration: "0.8 mm/s",
    load: "78%",
    powerKw: "14.2 kW",
    operator: "Auto Robot #1",
    coordinates: { x: 22, y: 35 }
  },
  {
    id: "cell-02",
    name: "5-Axis CNC Milling",
    type: "Precision Milling",
    status: "Optimal",
    health: 95,
    temp: "54.1°C",
    vibration: "1.4 mm/s",
    load: "84%",
    powerKw: "28.5 kW",
    operator: "Shift A - R. Sharma",
    coordinates: { x: 45, y: 35 }
  },
  {
    id: "cell-03",
    name: "Heat Treatment Kiln",
    type: "Thermal Kiln",
    status: "Optimal",
    health: 91,
    temp: "680°C",
    vibration: "0.2 mm/s",
    load: "92%",
    powerKw: "45.0 kW",
    operator: "Thermal PLC Guard",
    coordinates: { x: 68, y: 35 }
  },
  {
    id: "cell-04",
    name: "Precision Laser Cutter",
    type: "Material Cutting",
    status: "Attention",
    health: 84,
    temp: "61.8°C",
    vibration: "3.8 mm/s",
    load: "89%",
    powerKw: "19.8 kW",
    operator: "Shift A - K. Verma",
    coordinates: { x: 88, y: 35 }
  },
  {
    id: "cell-05",
    name: "Autonomous AGV Conveyor",
    type: "Logistics Sorting",
    status: "Optimal",
    health: 99,
    temp: "31.2°C",
    vibration: "0.5 mm/s",
    load: "45%",
    powerKw: "6.4 kW",
    operator: "AGV Fleet Control",
    coordinates: { x: 45, y: 70 }
  },
  {
    id: "cell-06",
    name: "Quality Vision AI",
    type: "Metrology QC",
    status: "Optimal",
    health: 97,
    temp: "28.4°C",
    vibration: "0.1 mm/s",
    load: "62%",
    powerKw: "4.1 kW",
    operator: "Vision Engine V4",
    coordinates: { x: 75, y: 70 }
  }
];

export const productionHourlyData = [
  { hour: "08:00", actual: 780, target: 750 },
  { hour: "10:00", actual: 850, target: 800 },
  { hour: "12:00", actual: 820, target: 800 },
  { hour: "14:00", actual: 890, target: 850 },
  { hour: "16:00", actual: 940, target: 900 },
  { hour: "18:00", actual: 910, target: 900 }
];

export const energyMixData = [
  { name: 'Rooftop Solar Yield', value: 45, color: '#10B981' },
  { name: 'Grid Hydro Power', value: 35, color: '#3B82F6' },
  { name: 'Plant Thermal Recover', value: 20, color: '#8B5CF6' }
];

export const carbonTrendData = [
  { month: 'Jan', actual: 24.5, target: 25.0 },
  { month: 'Feb', actual: 23.1, target: 24.2 },
  { month: 'Mar', actual: 21.8, target: 23.5 },
  { month: 'Apr', actual: 20.4, target: 22.8 },
  { month: 'May', actual: 19.2, target: 22.0 },
  { month: 'Jun', actual: 18.4, target: 21.2 }
];

export const sustainabilityWasteData = [
  { category: 'Alloy Sheet Offcuts', recylableKg: 480, costSaved: '$1,850' },
  { category: 'Polymer Resin', recylableKg: 310, costSaved: '$940' },
  { category: 'Coolant Fluid', recylableKg: 180, costSaved: '$620' },
  { category: 'Paper & Packaging', recylableKg: 120, costSaved: '$310' }
];

export const wasteDNAData = {
  wasteScore: "2.1%",
  recycledPercentage: "93.4%",
  totalSavings: "$3,720 / wk",
  rootCausesChart: [
    { cause: "Alloy Sheet Offcuts", scrapKg: 140, percentage: 48, cost: "$1,850" },
    { cause: "Polymer Matrix Residue", scrapKg: 85, percentage: 29, cost: "$940" },
    { cause: "Coolant & Fluid Purge", scrapKg: 42, percentage: 14, cost: "$620" },
    { cause: "Packaging Material", scrapKg: 25, percentage: 9, cost: "$310" }
  ],
  topCauses: [
    { id: 1, title: "Cutting Edge Nesting Gap", impact: "48% of Scrap", detail: "Sub-optimal metal sheet cut sequence." },
    { id: 2, title: "Purge Cycle Timing", impact: "29% of Scrap", detail: "Over-purging polymer resin during shift switch." },
    { id: 3, title: "Coolant Fluid Evaporation", impact: "14% of Scrap", detail: "Filter pressure differential exceeds 0.4 bar." }
  ],
  aiRecommendation: "Deploy Generative Nesting Algorithm v4 to cut metal sheet waste by 38%."
};

export const liveAlertsData = [
  {
    id: "alt-101",
    severity: "Warning",
    title: "Cell 04 Vibration Peak (3.8 mm/s)",
    cellId: "cell-04",
    time: "12m ago",
    resolved: false
  },
  {
    id: "alt-102",
    severity: "Info",
    title: "Solar Generation Peak (52% Load)",
    cellId: "energy-substation",
    time: "35m ago",
    resolved: true
  },
  {
    id: "alt-103",
    severity: "Info",
    title: "AI Nesting Recipe Deployed",
    cellId: "cell-04",
    time: "1h ago",
    resolved: true
  }
];

export const aiSuggestedQuestions = [
  "Why is Cell 04 vibration elevated?",
  "How can we reduce alloy sheet scrap by 10%?",
  "What is our projected solar energy ROI for Shift B?",
  "Schedule predictive maintenance for CNC Milling Unit"
];
