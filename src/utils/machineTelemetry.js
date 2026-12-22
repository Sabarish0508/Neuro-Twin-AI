// Per-machine telemetry projection & machine-name mapping across all NeuroTwin modules

const MACHINE_PROFILES = {
  'M-101': {
    outputShare: 0.23,
    powerKwNum: 28.5,
    solarPct: 48,
    wastePct: 1.4,
    recycledPct: 96.2,
    weeklySavings: '$680 / wk',
    scrapCauses: [
      { cause: 'CNC Aluminum Swarf', scrapKg: 42, percentage: 52, cost: '$410' },
      { cause: 'Coolant Mist Purge', scrapKg: 24, percentage: 30, cost: '$180' },
      { cause: 'Tool Wear Trim', scrapKg: 14, percentage: 18, cost: '$90' }
    ],
    topCauses: [
      { id: 1, title: 'Spindle Feed Swarf', impact: '52% of Scrap', detail: 'High-speed milling chips from Alloy 6061.' },
      { id: 2, title: 'Coolant Recirculation Loss', impact: '30% of Scrap', detail: 'Filter differential 0.25 bar on Cell 01.' }
    ],
    keywords: ['m-101', 'cnc', 'milling', 'cell 01', 'cell-01']
  },
  'M-102': {
    outputShare: 0.19,
    powerKwNum: 14.2,
    solarPct: 50,
    wastePct: 1.2,
    recycledPct: 95.0,
    weeklySavings: '$440 / wk',
    scrapCauses: [
      { cause: 'Weld Spatter & Wire Stubs', scrapKg: 28, percentage: 58, cost: '$260' },
      { cause: 'Shielding Gas Purge', scrapKg: 12, percentage: 25, cost: '$110' },
      { cause: 'Fixture Alignment Trim', scrapKg: 8, percentage: 17, cost: '$70' }
    ],
    topCauses: [
      { id: 1, title: 'ER70S-6 Wire Stubs', impact: '58% of Scrap', detail: 'Arc-start trimmings on Station 02.' },
      { id: 2, title: 'Torch Nozzle Cleaning', impact: '25% of Scrap', detail: 'Routine spatter purge cycle.' }
    ],
    keywords: ['m-102', 'weld', 'robot', 'cell-02']
  },
  'M-103': {
    outputShare: 0.16,
    powerKwNum: 34.0,
    solarPct: 38,
    wastePct: 3.1,
    recycledPct: 89.5,
    weeklySavings: '$1,020 / wk',
    scrapCauses: [
      { cause: 'Stamped Bracket Trim', scrapKg: 94, percentage: 54, cost: '$640' },
      { cause: 'Misaligned Die Rejects', scrapKg: 52, percentage: 30, cost: '$290' },
      { cause: 'Hydraulic Press Lube', scrapKg: 28, percentage: 16, cost: '$90' }
    ],
    topCauses: [
      { id: 1, title: 'Die Actuator Misalignment', impact: '54% of Scrap', detail: 'Vibration peak 3.9 mm/s increasing edge rejects.' },
      { id: 2, title: 'Trim Margin Overshoot', impact: '30% of Scrap', detail: 'Secondary press stroke clearance drift.' }
    ],
    keywords: ['m-103', 'stamping', 'press', 'machine 3', 'cell-03']
  },
  'M-104': {
    outputShare: 0.18,
    powerKwNum: 19.8,
    solarPct: 46,
    wastePct: 2.8,
    recycledPct: 94.1,
    weeklySavings: '$1,120 / wk',
    scrapCauses: [
      { cause: 'Alloy Sheet Edge Offcuts', scrapKg: 112, percentage: 64, cost: '$780' },
      { cause: 'Kerf Piercing Residue', scrapKg: 38, percentage: 22, cost: '$220' },
      { cause: 'Assist Gas Nozzle Loss', scrapKg: 24, percentage: 14, cost: '$120' }
    ],
    topCauses: [
      { id: 1, title: 'Cutting Edge Nesting Gap', impact: '64% of Scrap', detail: 'Sub-optimal metal sheet cut layout on Laser System 04.' },
      { id: 2, title: 'Thermal Kerf Variance', impact: '22% of Scrap', detail: 'Edge heat buildup during continuous runs.' }
    ],
    keywords: ['m-104', 'laser', 'cell 04', 'cell-04']
  },
  'M-105': {
    outputShare: 0.14,
    powerKwNum: 6.4,
    solarPct: 62,
    wastePct: 0.9,
    recycledPct: 97.4,
    weeklySavings: '$240 / wk',
    scrapCauses: [
      { cause: 'Cardboard & Wrap Trim', scrapKg: 18, percentage: 72, cost: '$160' },
      { cause: 'Label Adhesive Rejects', scrapKg: 7, percentage: 28, cost: '$80' }
    ],
    topCauses: [
      { id: 1, title: 'Automated Carton Wrap', impact: '72% of Scrap', detail: 'Palletizing film overlap on Line 05.' }
    ],
    keywords: ['m-105', 'packaging', 'conveyor', 'agv', 'cell-05']
  },
  'M-106': {
    outputShare: 0.10,
    powerKwNum: 45.0,
    solarPct: 32,
    wastePct: 3.4,
    recycledPct: 84.8,
    weeklySavings: '$220 / wk',
    scrapCauses: [
      { cause: 'Thermal Oxidation Scale', scrapKg: 68, percentage: 61, cost: '$140' },
      { cause: 'Preheat Over-Cycle Parts', scrapKg: 43, percentage: 39, cost: '$80' }
    ],
    topCauses: [
      { id: 1, title: 'Heating Coil Thermal Drift', impact: '61% of Scrap', detail: 'Critical 92.0 C chamber fault causing oxidation.' },
      { id: 2, title: 'Shift Preheat Overlap', impact: '39% of Scrap', detail: 'High grid draw during non-solar hours.' }
    ],
    keywords: ['m-106', 'furnace', 'kiln', 'thermal', 'cell-06']
  }
};

export const getMachineKey = (machine) => {
  if (!machine) return null;
  return machine.machineId || machine.id || machine.name;
};

export const getMachineProfile = (machine) => {
  if (!machine) return null;
  const key = machine.machineId || machine.id;
  if (MACHINE_PROFILES[key]) return MACHINE_PROFILES[key];

  const lower = `${machine.machineId || ''} ${machine.id || ''} ${machine.name || ''} ${machine.type || ''}`.toLowerCase();
  for (const profile of Object.values(MACHINE_PROFILES)) {
    if (profile.keywords.some((kw) => lower.includes(kw))) {
      return profile;
    }
  }
  return MACHINE_PROFILES['M-101'];
};

export const buildMachineFleetBreakdown = (nodes = []) =>
  nodes.map((machine) => {
    const profile = getMachineProfile(machine);
    const health = Number(machine.health ?? machine.healthScore ?? 95);
    const oee = Number(machine.oee ?? 92);
    const dailyUnits = Math.round(14850 * profile.outputShare * (oee / 92));
    const co2Tonnes = Number((18.4 * (profile.powerKwNum / 147.9) * (1 - profile.solarPct * 0.003)).toFixed(2));
    return {
      key: getMachineKey(machine),
      machineId: machine.machineId || machine.id,
      name: machine.name,
      type: machine.type,
      status: machine.status,
      health,
      vibration: machine.vibration,
      temp: machine.temp,
      oee,
      powerKw: `${profile.powerKwNum} kW`,
      solarPct: profile.solarPct,
      dailyUnits,
      wastePct: `${profile.wastePct}%`,
      recycledPct: `${profile.recycledPct}%`,
      co2Tonnes,
      nextMaintenance: machine.nextMaintenance || machine.lastMaintenance || 'Scheduled'
    };
  });

export const filterByMachine = (items = [], machine, fields = ['machineId', 'cellId', 'title', 'message', 'description', 'name']) => {
  if (!machine) return items;
  const profile = getMachineProfile(machine);
  const terms = [
    machine.machineId,
    machine.id,
    machine.name,
    ...(profile?.keywords || [])
  ]
    .filter(Boolean)
    .map((t) => String(t).toLowerCase());

  const matched = items.filter((item) => {
    const haystack = fields
      .map((f) => item?.[f])
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return terms.some((term) => haystack.includes(term));
  });

  return matched.length > 0 ? matched : items;
};

export const buildSelectedMachineModuleData = ({
  machine,
  baseKpis,
  baseProduction = [],
  baseWasteData,
  baseEnergyMix = [],
  baseCarbonTrends = [],
  baseSustainabilityWaste = [],
  recommendations = [],
  alerts = [],
  nestingDeployed = false
}) => {
  if (!machine) {
    return {
      isMachineFiltered: false,
      machineLabel: 'All Plant Machines (6 Active)',
      kpis: baseKpis,
      productionData: baseProduction,
      wasteData: baseWasteData,
      energyData: baseEnergyMix,
      carbonTrends: baseCarbonTrends,
      sustainabilityWaste: baseSustainabilityWaste,
      recommendations,
      alerts
    };
  }

  const profile = getMachineProfile(machine);
  const health = Number(machine.health ?? machine.healthScore ?? 95);
  const oee = Number(machine.oee ?? 92);
  const units = Math.round(14850 * profile.outputShare * (oee / 92));
  const wasteNum = nestingDeployed ? Number((profile.wastePct * 0.65).toFixed(1)) : profile.wastePct;
  const gridPct = Math.max(10, 80 - profile.solarPct);
  const thermalPct = Math.max(5, 100 - profile.solarPct - gridPct);
  const co2Ratio = profile.powerKwNum / 147.9;

  const machineRecs = filterByMachine(recommendations, machine, ['title', 'description', 'category']);
  const machineAlerts = filterByMachine(alerts, machine, ['title', 'message', 'description', 'cellId']);

  return {
    isMachineFiltered: true,
    machineLabel: `${machine.name} (${machine.machineId || machine.id})`,
    kpis: {
      factoryHealth: `${health.toFixed(1)}%`,
      healthTrend: `${machine.status} • ${machine.vibration}`,
      production: units.toLocaleString(),
      productionGoal: `${oee.toFixed(1)}% OEE • ${machine.name}`,
      wasteScore: `${wasteNum}%`,
      wasteTrend: `${profile.recycledPct}% Recycled`,
      machineHealth: machine.machineId || machine.id,
      machineStatus: `${machine.temp} • ${machine.nextMaintenance || 'Scheduled'}`,
      energyUsage: `${profile.powerKwNum} kW`,
      energyDetail: `${profile.solarPct}% Solar • ${gridPct}% Grid`,
      aiStatus: `${machineRecs.filter((r) => r.status !== 'Executed' && !r.applied).length} Pending`,
      aiAction: machineRecs[0]?.title || 'All Prescriptions Applied'
    },
    productionData: baseProduction.map((row) => ({
      ...row,
      actual: Math.round((row.actual ?? row.actualOutput ?? 800) * profile.outputShare),
      forecast: Math.round((row.forecast ?? row.target ?? row.targetOutput ?? 820) * profile.outputShare)
    })),
    wasteData: {
      wasteScore: `${wasteNum}%`,
      recycledPercentage: `${profile.recycledPct}%`,
      totalSavings: profile.weeklySavings,
      rootCausesChart: profile.scrapCauses,
      topCauses: profile.topCauses,
      aiRecommendation: nestingDeployed
        ? `Generative Nesting Algorithm active for ${machine.name} — scrap reduced.`
        : `Optimize ${machine.name} parameters to cut ${profile.scrapCauses[0]?.cause || 'material scrap'} by 35%.`
    },
    energyData: [
      { name: 'Rooftop Solar Yield', value: profile.solarPct, color: '#10B981' },
      { name: 'Grid Hydro Power', value: gridPct, color: '#3B82F6' },
      { name: 'Plant Thermal Recover', value: thermalPct, color: '#8B5CF6' }
    ],
    carbonTrends: baseCarbonTrends.map((pt) => ({
      ...pt,
      actual: Number((pt.actual * co2Ratio).toFixed(2)),
      target: Number((pt.target * co2Ratio).toFixed(2))
    })),
    sustainabilityWaste: profile.scrapCauses.map((c) => ({
      category: c.cause,
      recylableKg: Math.round(c.scrapKg * (profile.recycledPct / 100) * 3),
      costSaved: c.cost
    })),
    recommendations: machineRecs,
    alerts: machineAlerts
  };
};
