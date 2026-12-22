import React from 'react';
import { Radio, CheckCircle2, AlertTriangle } from 'lucide-react';
import LiveAlertsFeed from '../components/LiveAlertsFeed';
import { getMachineKey } from '../utils/machineTelemetry';

const defaultCoords = [
  { x: 22, y: 35 },
  { x: 45, y: 35 },
  { x: 68, y: 35 },
  { x: 88, y: 35 },
  { x: 45, y: 70 },
  { x: 75, y: 70 }
];

export default function DigitalTwinView({
  nodes = [],
  alerts = [],
  selectedMachine = null,
  onSelectNode,
  onResolveAlert
}) {
  const displayNodes = nodes && nodes.length > 0 ? nodes : [];
  const activeSelected = selectedMachine || displayNodes[0] || {
    id: 'M-101',
    name: 'CNC Milling Cell 01',
    status: 'Optimal',
    health: 98,
    temp: '42.5°C',
    vibration: '1.2 mm/s',
    powerKw: '18.4 kW',
    operator: 'Marcus Vance'
  };

  const activeKey = getMachineKey(activeSelected);

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1500px', margin: '0 auto' }}>

      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>
            Digital Twin Layout
          </h2>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Click any machine node to inspect & sync its telemetry across all portal modules
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {selectedMachine && onSelectNode && (
            <button
              onClick={() => onSelectNode(null)}
              style={{
                padding: '5px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-color)',
                backgroundColor: '#FFFFFF',
                fontSize: '0.74rem',
                fontWeight: 600,
                color: 'var(--text-dark)',
                cursor: 'pointer'
              }}
            >
              Show All Machines
            </button>
          )}
          <span className="pastel-badge pastel-badge-blue">
            <Radio size={12} className="pulse-glow" /> {selectedMachine ? `Synced: ${selectedMachine.name}` : `${displayNodes.length || 6} Nodes Synced`}
          </span>
        </div>
      </div>

      {/* Main Grid: Factory Canvas (Left) + Selected Machine Inspector (Right) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '7fr 5fr',
        gap: '24px',
        marginBottom: '24px'
      }}>

        {/* Factory Layout Canvas */}
        <div className="glass-card-static" style={{
          position: 'relative',
          height: '420px',
          backgroundColor: '#F8FAFC',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          overflow: 'hidden',
          padding: '20px',
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}>
          {/* SVG Tracks */}
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            <line x1="22%" y1="35%" x2="45%" y2="35%" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 4" />
            <line x1="45%" y1="35%" x2="68%" y2="35%" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 4" />
            <line x1="68%" y1="35%" x2="88%" y2="35%" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 4" />
            <line x1="45%" y1="35%" x2="45%" y2="70%" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 4" />
            <line x1="68%" y1="35%" x2="75%" y2="70%" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 4" />
          </svg>

          {displayNodes.map((node, index) => {
            const nodeKey = getMachineKey(node);
            const isSelected = activeKey === nodeKey;
            const isAttention = node.status === 'Attention' || node.status === 'Warning' || node.status === 'Critical';

            const posX = node.coordinates?.x || defaultCoords[index % defaultCoords.length].x;
            const posY = node.coordinates?.y || defaultCoords[index % defaultCoords.length].y;
            const healthVal = node.health || node.healthScore || 95;

            return (
              <button
                key={nodeKey || index}
                onClick={() => onSelectNode && onSelectNode(node)}
                style={{
                  position: 'absolute',
                  left: `${posX}%`,
                  top: `${posY}%`,
                  transform: 'translate(-50%, -50%)',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: isSelected ? 'var(--light-sky)' : isAttention ? 'var(--pastel-peach)' : '#FFFFFF',
                  border: isSelected ? '2px solid #2563EB' : isAttention ? '1px solid #F97316' : '1px solid var(--border-color)',
                  boxShadow: isSelected ? '0 8px 20px rgba(37, 99, 235, 0.2)' : 'var(--shadow-sm)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all var(--transition-fast)',
                  zIndex: isSelected ? 10 : 2
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: isAttention ? '#F59E0B' : '#22C55E'
                  }} />
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dark)' }}>{node.name}</span>
                </div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  {node.machineId || node.id} &bull; Health: {healthVal}%
                </span>
              </button>
            );
          })}
        </div>

        {/* Machine Diagnostics Detail Inspector */}
        <div className="glass-card-static" style={{
          padding: '22px',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span className={`pastel-badge ${(activeSelected.status === 'Attention' || activeSelected.status === 'Warning' || activeSelected.status === 'Critical') ? 'pastel-badge-peach' : 'pastel-badge-mint'}`}>
                {(activeSelected.status === 'Attention' || activeSelected.status === 'Warning' || activeSelected.status === 'Critical') ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                {activeSelected.status || 'Optimal'}
              </span>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{activeSelected.machineId || activeSelected.id}</span>
            </div>

            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '4px' }}>
              {activeSelected.name}
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Category: {activeSelected.type || 'Cell Unit'}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.78rem' }}>
              <div style={{ padding: '10px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'block' }}>Health</span>
                <strong style={{ fontSize: '1.1rem', color: (activeSelected.health || activeSelected.healthScore || 95) > 90 ? '#15803D' : '#C2410C' }}>
                  {activeSelected.health || activeSelected.healthScore || 95}%
                </strong>
              </div>

              <div style={{ padding: '10px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'block' }}>Temperature</span>
                <strong style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>{activeSelected.temp || `${activeSelected.temperature || 42.5}°C`}</strong>
              </div>

              <div style={{ padding: '10px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'block' }}>Vibration</span>
                <strong style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>{activeSelected.vibration ? (typeof activeSelected.vibration === 'number' ? `${activeSelected.vibration} mm/s` : activeSelected.vibration) : '1.4 mm/s'}</strong>
              </div>

              <div style={{ padding: '10px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ color: 'var(--text-secondary)', display: 'block' }}>Power</span>
                <strong style={{ fontSize: '1.1rem', color: 'var(--text-dark)' }}>{activeSelected.powerKw || '18.4 kW'}</strong>
              </div>
            </div>
          </div>

          <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
            Operator: <strong>{activeSelected.operator || 'Shift A Operator'}</strong> &bull; Next Service: <strong>{activeSelected.nextMaintenance || 'Scheduled'}</strong>
          </div>
        </div>

      </div>

      {/* Live Alerts Section */}
      <LiveAlertsFeed alerts={alerts} onResolveAlert={onResolveAlert} />

    </div>
  );
}
