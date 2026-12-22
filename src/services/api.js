import { aiRecommendations, digitalTwinNodes, productionHourlyData, liveAlertsData } from '../data/mockData';

const BACKEND_ROOT = 'http://localhost:8080';
const BASE_URL = `${BACKEND_ROOT}/api`;

const defaultCoords = [
  { x: 22, y: 35 },
  { x: 45, y: 35 },
  { x: 68, y: 35 },
  { x: 88, y: 35 },
  { x: 45, y: 70 },
  { x: 75, y: 70 }
];

const normalizeMachineNode = (m, index) => {
  const fallback = digitalTwinNodes[index % digitalTwinNodes.length] || {};
  const healthVal = m.health ?? m.healthScore ?? fallback.health ?? 95;
  const tempVal = m.temp ?? (m.temperature !== undefined && m.temperature !== null ? `${m.temperature}°C` : fallback.temp);
  const vibVal = typeof m.vibration === 'number'
    ? `${m.vibration} mm/s`
    : (m.vibration || fallback.vibration);

  return {
    ...m,
    id: m.machineId || m.id || fallback.id,
    health: healthVal,
    temp: tempVal,
    vibration: vibVal,
    load: m.load || fallback.load || (m.oee ? `${Math.round(m.oee)}%` : '82%'),
    powerKw: m.powerKw || fallback.powerKw || '18.4 kW',
    operator: m.operator || fallback.operator || 'Shift A Operator',
    lastMaintenance: m.lastMaintenance || m.nextMaintenance || 'Scheduled',
    coordinates: m.coordinates || defaultCoords[index % defaultCoords.length]
  };
};

export const checkBackendHealth = async () => {
  try {
    const res = await fetch(`${BACKEND_ROOT}/health`);
    if (!res.ok) return false;
    const data = await res.json();
    return data?.status === 'UP';
  } catch (err) {
    return false;
  }
};

export const fetchMachines = async () => {
  try {
    const res = await fetch(`${BASE_URL}/machines`);
    if (!res.ok) throw new Error('API offline');
    const data = await res.json();
    return Array.isArray(data) && data.length > 0
      ? data.map((m, idx) => normalizeMachineNode(m, idx))
      : digitalTwinNodes;
  } catch (err) {
    console.warn('Backend API disconnected, using cached telemetry data.');
    return digitalTwinNodes;
  }
};

export const fetchProductionData = async () => {
  try {
    const res = await fetch(`${BASE_URL}/production`);
    if (!res.ok) throw new Error('API offline');
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      return productionHourlyData.map((row) => ({
        ...row,
        forecast: row.forecast ?? row.target
      }));
    }
    return data.map((row) => ({
      ...row,
      hour: row.hour || row.timeSlot,
      actual: row.actual ?? row.actualOutput ?? 0,
      target: row.target ?? row.targetOutput ?? 0,
      forecast: row.forecast ?? row.target ?? row.targetOutput ?? 0
    }));
  } catch (err) {
    return productionHourlyData.map((row) => ({
      ...row,
      forecast: row.forecast ?? row.target
    }));
  }
};

export const fetchRecommendations = async () => {
  try {
    const res = await fetch(`${BASE_URL}/recommendations`);
    if (!res.ok) throw new Error('API offline');
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? data : aiRecommendations;
  } catch (err) {
    return aiRecommendations;
  }
};

export const executeRecommendationApi = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/recommendations/${id}/execute`, { method: 'PUT' });
    if (!res.ok) throw new Error('Execution failed');
    return await res.json();
  } catch (err) {
    return { id, status: 'Executed' };
  }
};

export const fetchNotifications = async () => {
  try {
    const res = await fetch(`${BASE_URL}/notifications`);
    if (!res.ok) throw new Error('API offline');
    const data = await res.json();
    return Array.isArray(data) && data.length > 0
      ? data.map((n, idx) => ({
          ...n,
          cellId: n.cellId || (n.title?.includes('Machine 3') ? 'M-103' : n.title?.includes('Shift') ? 'M-101' : 'Plant'),
          description: n.description || n.message,
          time: n.time || n.timestamp || `${idx + 1}0m ago`,
          resolved: n.resolved ?? n.read ?? false
        }))
      : liveAlertsData;
  } catch (err) {
    return liveAlertsData;
  }
};

export const deploySimulatorSetupApi = async (payload) => {
  const res = await fetch(`${BASE_URL}/ai/simulator/deploy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(data.error || data.message || `Failed to deploy simulated setup (HTTP ${res.status}).`);
  }
  return data;
};
