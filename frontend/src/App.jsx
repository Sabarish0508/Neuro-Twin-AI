import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import QuickSettingsModal from './components/QuickSettingsModal';
import MachineDetailsModal from './components/MachineDetailsModal';
import NotificationCenterModal from './components/NotificationCenterModal';
import RecommendationDetailsModal from './components/RecommendationDetailsModal';
import LoginModal from './components/LoginModal';

import DashboardView from './views/DashboardView';
import DigitalTwinView from './views/DigitalTwinView';
import WasteDNAView from './views/WasteDNAView';
import MachinesView from './views/MachinesView';
import ReportsView from './views/ReportsView';
import SustainabilityView from './views/SustainabilityView';
import AIAssistantView from './views/AIAssistantView';

import {
  checkBackendHealth,
  fetchMachines,
  fetchProductionData,
  fetchRecommendations,
  fetchNotifications,
  executeRecommendationApi,
  deploySimulatorSetupApi
} from './services/api';
import { fetchAiConfigStatus } from './services/aiService';

import {
  factoryKPIs,
  productionHourlyData,
  wasteDNAData,
  energyMixData,
  carbonTrendData,
  sustainabilityWasteData
} from './data/mockData';
import { buildSelectedMachineModuleData, getMachineKey } from './utils/machineTelemetry';

const initialReports = [
  {
    id: 'REP-2026-0801',
    title: 'Shift A Production & OEE Audit',
    machineName: 'CNC Milling Cell 01 (M-101)',
    machineId: 'M-101',
    date: '2026-08-01',
    category: 'Production',
    size: '2.4 MB',
    status: 'Generated',
    summary: 'CNC Milling Cell 01 achieved 94.1% OEE, 98.2% health, 1.2 mm/s vibration, and 42.5 C operating temperature.'
  },
  {
    id: 'REP-2026-0802',
    title: 'Weekly WasteDNA Breakdown & Scrap Analysis',
    machineName: 'Laser Cutting System 04 (M-104)',
    machineId: 'M-104',
    date: '2026-08-02',
    category: 'Sustainability',
    size: '3.8 MB',
    status: 'Generated',
    summary: 'Laser Cutting System 04 scrap analysis covering alloy sheet offcuts (320.5 kg) and Generative Nesting optimization ($1,850/wk).'
  },
  {
    id: 'REP-2026-0803',
    title: 'Machine Spindle Vibration Predictive Log',
    machineName: 'Stamping Press Alpha (M-103)',
    machineId: 'M-103',
    date: '2026-08-02',
    category: 'Maintenance',
    size: '1.9 MB',
    status: 'Generated',
    summary: 'Stamping Press Alpha spindle vibration reached 3.9 mm/s peak at 68.2 C; predictive alignment recommended.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Selection State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [modalMachine, setModalMachine] = useState(null);
  const [selectedMachineId, setSelectedMachineId] = useState(null);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Backend & AI Configuration Status (secrets remain strictly on backend)
  const [backendConnected, setBackendConnected] = useState(false);
  const [aiConfigStatus, setAiConfigStatus] = useState({
    configured: false,
    provider: 'gemini',
    source: 'none',
    model: 'gemini-3.5-flash-lite',
    maskedKey: null,
    message: 'Checking backend Gemini configuration...'
  });
  const [settings, setSettings] = useState({
    refreshInterval: 3,
    autoApplyAi: false,
    units: 'metric'
  });

  // User auth state
  const [currentUser, setCurrentUser] = useState({
    name: 'Enterprise Jury',
    title: 'Plant Operations Manager',
    dept: 'Operations'
  });

  // Application Data State
  const [kpis, setKpis] = useState(factoryKPIs);
  const [nodes, setNodes] = useState([]);
  const [productionData, setProductionData] = useState(
    productionHourlyData.map((row) => ({ ...row, forecast: row.forecast ?? row.target }))
  );
  const [wasteData, setWasteData] = useState(wasteDNAData);
  const [energyMix, setEnergyMix] = useState(energyMixData);
  const [nestingDeployed, setNestingDeployed] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [reports, setReports] = useState(initialReports);

  // Load telemetry data and AI configuration status from Spring Boot REST API
  useEffect(() => {
    const loadData = async () => {
      const [healthy, machinesData, prodData, recsData, notifsData] = await Promise.all([
        checkBackendHealth(),
        fetchMachines(),
        fetchProductionData(),
        fetchRecommendations(),
        fetchNotifications()
      ]);

      setBackendConnected(healthy);
      setNodes(machinesData);
      setProductionData(prodData);
      setRecommendations(recsData);
      setNotifications(notifsData);

      try {
        const aiStatus = await fetchAiConfigStatus();
        setAiConfigStatus(aiStatus);
      } catch (err) {
        setAiConfigStatus((prev) => ({
          ...prev,
          configured: false,
          message: 'Unable to reach Spring Boot backend on port 8080.'
        }));
      }
    };

    loadData();
  }, []);

  const selectedMachine = selectedMachineId
    ? nodes.find((m) => getMachineKey(m) === selectedMachineId) || null
    : null;

  const handleSelectMachineScope = (machineOrNull) => {
    if (!machineOrNull) {
      setSelectedMachineId(null);
      return;
    }
    setSelectedMachineId(getMachineKey(machineOrNull));
  };

  const moduleData = buildSelectedMachineModuleData({
    machine: selectedMachine,
    baseKpis: kpis,
    baseProduction: productionData,
    baseWasteData: wasteData,
    baseEnergyMix: energyMix,
    baseCarbonTrends: carbonTrendData,
    baseSustainabilityWaste: sustainabilityWasteData,
    recommendations,
    alerts: notifications,
    nestingDeployed
  });

  const handleApplyAIRecommendation = async (rec) => {
    await executeRecommendationApi(rec.id);
    setRecommendations((prev) =>
      prev.map((r) => (r.id === rec.id ? { ...r, status: 'Executed', applied: true } : r))
    );
    setKpis((prev) => ({
      ...prev,
      factoryHealth: '95.8%',
      wasteScore: '1.6%',
      aiAction: `Executed: ${rec.title}`
    }));
  };

  const handleDeployNesting = async (machine) => {
    const nestingRec = recommendations.find(
      (r) =>
        r.category?.toLowerCase().includes('waste') ||
        r.title?.toLowerCase().includes('nesting')
    );
    if (nestingRec) {
      await executeRecommendationApi(nestingRec.id);
      setRecommendations((prev) =>
        prev.map((r) => (r.id === nestingRec.id ? { ...r, status: 'Executed', applied: true } : r))
      );
    }

    setNestingDeployed(true);
    setWasteData((prev) => ({
      ...prev,
      wasteScore: '1.3%',
      recycledPercentage: '96.1%',
      totalSavings: '$5,570 / wk',
      aiRecommendation: `Generative Nesting Algorithm v4 active${machine ? ` (${machine.name})` : ''} — metal sheet scrap reduced by 38%.`
    }));
    setKpis((prev) => ({
      ...prev,
      wasteScore: '1.3%',
      wasteTrend: '-1.6%',
      aiAction: 'Generative Nesting Deployed'
    }));
  };

  const handleDeploySimulatorSetup = async ({
    lineSpeed,
    solarMix,
    simulatedOutput,
    estimatedCo2Tonnes,
    machineName
  }) => {
    const result = await deploySimulatorSetupApi({
      lineSpeed,
      solarMix,
      simulatedOutput,
      estimatedCo2Tonnes,
      machineName
    });

    const gridPct = Math.max(5, 80 - solarMix);
    const thermalPct = Math.max(5, 100 - solarMix - gridPct);
    setEnergyMix([
      { name: 'Rooftop Solar Yield', value: solarMix, color: '#10B981' },
      { name: 'Grid Hydro Power', value: gridPct, color: '#3B82F6' },
      { name: 'Plant Thermal Recover', value: thermalPct, color: '#8B5CF6' }
    ]);

    setKpis((prev) => ({
      ...prev,
      production: simulatedOutput.toLocaleString(),
      productionGoal: `${lineSpeed}% Simulated Target`,
      energyUsage: `${Math.min(100, solarMix + gridPct)}% Renewable`,
      energyDetail: `${solarMix}% Solar • ${gridPct}% Grid`,
      aiAction: `Simulator Applied (${lineSpeed}% / ${solarMix}% Solar)`
    }));

    const refreshedAlerts = await fetchNotifications();
    setNotifications(refreshedAlerts);
    return result;
  };

  const handleAddReport = (newReport) => {
    setReports((prev) => [newReport, ...prev]);
  };

  const handleRunDiagnostics = (machine) => {
    setNotifications((prev) => [
      {
        id: `diag-${Date.now()}`,
        severity: 'Info',
        title: `Neural Diagnostic Complete (${machine.name})`,
        cellId: machine.machineId || machine.id,
        description: `Health ${machine.health || machine.healthScore || 95}%, Vibration ${machine.vibration}, Temp ${machine.temp}`,
        time: 'Just now',
        resolved: false
      },
      ...prev
    ]);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true, resolved: true })));
  };

  const handleMarkRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-main)' }}>

      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        onLogout={() => setIsLoginOpen(true)}
        currentUser={currentUser}
      />

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>

        {/* Navbar */}
        <Navbar
          activeTab={activeTab}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          unreadCount={notifications.filter((n) => !n.read && !n.resolved).length}
          currentUser={currentUser}
          onOpenLogin={() => setIsLoginOpen(true)}
          nodes={nodes}
          selectedMachineId={selectedMachineId}
          onSelectMachineId={setSelectedMachineId}
        />

        {/* View Router */}
        <main style={{ flex: 1, paddingBottom: '32px' }}>
          {activeTab === 'dashboard' && (
            <DashboardView
              kpis={moduleData.kpis}
              recommendations={moduleData.recommendations}
              productionData={moduleData.productionData}
              onApplyRecommendation={handleApplyAIRecommendation}
              nodes={nodes}
              selectedMachine={selectedMachine}
              onSelectMachine={handleSelectMachineScope}
              autoApplyAi={settings.autoApplyAi}
            />
          )}

          {activeTab === 'digital-twin' && (
            <DigitalTwinView
              nodes={nodes}
              alerts={moduleData.alerts}
              selectedMachine={selectedMachine}
              onSelectNode={handleSelectMachineScope}
              onResolveAlert={(id) =>
                setNotifications((prev) =>
                  prev.map((a) => (a.id === id ? { ...a, resolved: !a.resolved } : a))
                )
              }
            />
          )}

          {activeTab === 'wastedna' && (
            <WasteDNAView
              wasteData={moduleData.wasteData}
              nodes={nodes}
              selectedMachine={selectedMachine}
              onSelectMachine={handleSelectMachineScope}
              nestingDeployed={nestingDeployed}
              onDeployNesting={handleDeployNesting}
              autoApplyAi={settings.autoApplyAi}
            />
          )}

          {activeTab === 'machines' && (
            <MachinesView
              nodes={nodes}
              selectedMachine={selectedMachine}
              onSelectMachine={handleSelectMachineScope}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsView
              reports={reports}
              onAddReport={handleAddReport}
              nodes={nodes}
              selectedMachine={selectedMachine}
              kpis={moduleData.kpis}
              wasteData={moduleData.wasteData}
            />
          )}

          {activeTab === 'sustainability' && (
            <SustainabilityView
              energyData={moduleData.energyData}
              carbonTrends={moduleData.carbonTrends}
              wasteData={moduleData.sustainabilityWaste}
              nodes={nodes}
              selectedMachine={selectedMachine}
              onSelectMachine={handleSelectMachineScope}
            />
          )}

          {activeTab === 'ai-assistant' && (
            <AIAssistantView
              aiConfigStatus={aiConfigStatus}
              onOpenSettings={() => setIsSettingsOpen(true)}
              selectedMachine={selectedMachine}
              onDeploySimulator={handleDeploySimulatorSetup}
              telemetryContext={{
                selectedMachine,
                kpis: moduleData.kpis,
                digitalTwinNodes: nodes,
                productionHourlyData: moduleData.productionData,
                wasteDNAData: moduleData.wasteData,
                energyMixData: moduleData.energyData,
                carbonTrendData: moduleData.carbonTrends,
                sustainabilityWasteData: moduleData.sustainabilityWaste,
                recommendations: moduleData.recommendations,
                alerts: moduleData.alerts
              }}
            />
          )}
        </main>
      </div>

      {/* Quick Settings Drawer Modal */}
      <QuickSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        setSettings={setSettings}
        aiConfigStatus={aiConfigStatus}
        setAiConfigStatus={setAiConfigStatus}
        backendConnected={backendConnected}
        setBackendConnected={setBackendConnected}
      />

      {/* Machine Details Modal */}
      <MachineDetailsModal
        machine={modalMachine}
        isOpen={!!modalMachine}
        onClose={() => setModalMachine(null)}
        onRunDiagnostics={handleRunDiagnostics}
      />

      {/* Notifications Modal Drawer */}
      <NotificationCenterModal
        notifications={notifications}
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onMarkAllRead={handleMarkAllRead}
        onMarkRead={handleMarkRead}
      />

      {/* Recommendation Details Modal */}
      <RecommendationDetailsModal
        recommendation={selectedRecommendation}
        isOpen={!!selectedRecommendation}
        onClose={() => setSelectedRecommendation(null)}
        onExecute={handleApplyAIRecommendation}
      />

      {/* Login & Profile Switcher Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onLogin={(profile) => {
          setCurrentUser(profile);
          setIsLoginOpen(false);
        }}
      />

    </div>
  );
}
