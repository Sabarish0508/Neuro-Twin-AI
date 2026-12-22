import React, { useState } from 'react';
import { Thermometer, Activity, CheckCircle2, AlertTriangle, X, Cpu } from 'lucide-react';
import { getMachineKey } from '../utils/machineTelemetry';

export default function MachinesView({ nodes = [], selectedMachine = null, onSelectMachine }) {
  const [activeModalMachine, setActiveModalMachine] = useState(null);
  const [diagnosticNotice, setDiagnosticNotice] = useState(null);

  const selectedKey = getMachineKey(selectedMachine);

  const handleCardClick = (machine) => {
    if (onSelectMachine) {
      onSelectMachine(machine);
    }
    setActiveModalMachine(machine);
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1500px', margin: '0 auto' }}>

      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>
            Machine Fleet Overview
          </h2>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Individual machine telemetry cards (click any machine to inspect and sync across the portal)
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {selectedMachine && onSelectMachine && (
            <button
              onClick={() => onSelectMachine(null)}
              style={{
                padding: '5px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-color)',
                backgroundColor: '#FFFFFF',
                fontSize: '0.74rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Clear Filter ({selectedMachine.name})
            </button>
          )}
          <span className="pastel-badge pastel-badge-blue">
            {nodes.length} Active Machines
          </span>
        </div>
      </div>

      {diagnosticNotice && (
        <div style={{
          marginBottom: '16px',
          padding: '10px 14px',
          backgroundColor: '#DCFCE7',
          border: '1px solid #86EFAC',
          borderRadius: 'var(--radius-md)',
          color: '#166534',
          fontSize: '0.8rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span>{diagnosticNotice}</span>
          <button onClick={() => setDiagnosticNotice(null)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#166534' }}>
            <X size={15} />
          </button>
        </div>
      )}

      {/* Grid of Compact Machine Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '18px'
      }}>
        {nodes.map((machine) => {
          const machineKey = getMachineKey(machine);
          const isSelected = selectedKey && selectedKey === machineKey;
          const isAttention = machine.status === 'Attention' || machine.status === 'Warning' || machine.status === 'Critical';

          return (
            <div
              key={machineKey}
              onClick={() => handleCardClick(machine)}
              className="glass-card"
              style={{
                padding: '18px',
                cursor: 'pointer',
                backgroundColor: isSelected ? '#EFF6FF' : isAttention ? 'var(--pastel-peach)' : '#FFFFFF',
                border: isSelected
                  ? '2px solid #2563EB'
                  : isAttention
                    ? '1px solid rgba(255, 229, 212, 0.9)'
                    : '1px solid var(--border-color)'
              }}
            >
              {/* Card Top */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span className={`pastel-badge ${isAttention ? 'pastel-badge-peach' : 'pastel-badge-mint'}`}>
                  {isAttention ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                  {machine.status}
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: machine.health > 90 ? '#15803D' : '#C2410C' }}>
                  {machine.health}% Health
                </span>
              </div>

              {/* Machine Title */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '4px' }}>
                  {machine.name}
                </h3>
                {isSelected && (
                  <span className="pastel-badge pastel-badge-blue" style={{ fontSize: '0.66rem' }}>
                    <Cpu size={10} /> Synced
                  </span>
                )}
              </div>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                {machine.machineId || machine.id} &bull; {machine.type}
              </p>

              {/* Metrics Summary Row */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 12px',
                backgroundColor: 'var(--bg-main)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.78rem'
              }}>
                <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Thermometer size={13} color="#EF4444" /> {machine.temp}
                </span>
                <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Activity size={13} color="#6366F1" /> {machine.vibration}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Machine Details */}
      {activeModalMachine && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(15, 23, 42, 0.25)',
          backdropFilter: 'blur(6px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="glass-card-static" style={{
            width: '100%',
            maxWidth: '480px',
            backgroundColor: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span className={`pastel-badge ${(activeModalMachine.status === 'Attention' || activeModalMachine.status === 'Warning' || activeModalMachine.status === 'Critical') ? 'pastel-badge-peach' : 'pastel-badge-mint'}`}>
                {activeModalMachine.status}
              </span>
              <button onClick={() => setActiveModalMachine(null)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '4px' }}>
              {activeModalMachine.name}
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              ID: {activeModalMachine.machineId || activeModalMachine.id} &bull; Operator: {activeModalMachine.operator}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.8rem', marginBottom: '20px' }}>
              <div style={{ padding: '10px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                <span>Health Index</span>
                <strong style={{ display: 'block', fontSize: '1.1rem', color: '#15803D' }}>{activeModalMachine.health}%</strong>
              </div>
              <div style={{ padding: '10px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                <span>Temperature</span>
                <strong style={{ display: 'block', fontSize: '1.1rem' }}>{activeModalMachine.temp}</strong>
              </div>
              <div style={{ padding: '10px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                <span>Vibration</span>
                <strong style={{ display: 'block', fontSize: '1.1rem' }}>{activeModalMachine.vibration}</strong>
              </div>
              <div style={{ padding: '10px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-sm)' }}>
                <span>Power Consumed</span>
                <strong style={{ display: 'block', fontSize: '1.1rem' }}>{activeModalMachine.powerKw}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => {
                  setDiagnosticNotice(`Neural Sensor Diagnostic completed on ${activeModalMachine.name} (${activeModalMachine.machineId || activeModalMachine.id}): Vibration ${activeModalMachine.vibration}, Temp ${activeModalMachine.temp}, Health ${activeModalMachine.health}%.`);
                  setActiveModalMachine(null);
                }}
                className="btn-pastel-mint"
                style={{ flex: 1 }}
              >
                Run Diagnostics
              </button>
              <button onClick={() => setActiveModalMachine(null)} className="btn-pastel-primary" style={{ flex: 1 }}>
                Close Telemetry View
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
