import React from 'react';
import { X, Server, Activity, Thermometer, Zap, Wrench, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';

export default function MachineDetailsModal({ machine, isOpen, onClose, onRunDiagnostics }) {
  if (!isOpen || !machine) return null;

  const isOptimal = machine.status === 'Optimal';
  const isWarning = machine.status === 'Warning';

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.4)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100
    }}>
      <div className="glass-card-static" style={{
        width: '100%',
        maxWidth: '640px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: '24px',
        boxShadow: 'var(--shadow-xl)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: isOptimal ? 'var(--soft-mint)' : isWarning ? '#FEF3C7' : '#FEE2E2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Server size={20} color={isOptimal ? '#16A34A' : isWarning ? '#D97706' : '#DC2626'} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)' }}>
                {machine.name}
              </h3>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                Asset Code: {machine.machineId || machine.id} | Type: {machine.type || 'Manufacturing Unit'}
              </span>
            </div>
          </div>
          <button onClick={onClose} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {/* Status Badge */}
        <div style={{ marginBottom: '20px' }}>
          <span className={`pastel-badge ${isOptimal ? 'pastel-badge-mint' : isWarning ? 'pastel-badge-amber' : 'pastel-badge-red'}`} style={{ fontSize: '0.8rem', padding: '6px 14px' }}>
            Status: {machine.status} ({machine.healthScore || 95}% Health Score)
          </span>
        </div>

        {/* Sensor Telemetry Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
          <div style={{ padding: '14px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              <Activity size={14} color="#2563EB" /> Vibration Peak
            </div>
            <strong style={{ fontSize: '1.2rem', color: 'var(--text-dark)' }}>
              {machine.vibration || 1.4} mm/s
            </strong>
          </div>

          <div style={{ padding: '14px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              <Thermometer size={14} color="#D97706" /> Temperature
            </div>
            <strong style={{ fontSize: '1.2rem', color: 'var(--text-dark)' }}>
              {machine.temperature || 42.5} °C
            </strong>
          </div>

          <div style={{ padding: '14px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
              <Zap size={14} color="#16A34A" /> Overall OEE
            </div>
            <strong style={{ fontSize: '1.2rem', color: 'var(--text-dark)' }}>
              {machine.oee || 94.2} %
            </strong>
          </div>
        </div>

        {/* Maintenance Info */}
        <div style={{
          padding: '14px',
          backgroundColor: 'var(--light-sky)',
          borderRadius: 'var(--radius-md)',
          marginBottom: '24px',
          border: '1px solid #BFDBFE'
        }}>
          <h4 style={{ fontSize: '0.84rem', fontWeight: 700, color: '#1E3A8A', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Wrench size={14} /> Maintenance Schedule
          </h4>
          <p style={{ fontSize: '0.78rem', color: '#1E40AF', margin: 0 }}>
            Next Scheduled Inspection: <strong>{machine.nextMaintenance || 'In 10 Days'}</strong>
          </p>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button onClick={onClose} style={{ padding: '8px 16px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', background: '#FFF', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>
            Close
          </button>
          <button 
            onClick={() => {
              onRunDiagnostics(machine);
              onClose();
            }}
            className="btn-pastel-primary"
            style={{ padding: '8px 18px' }}
          >
            Run Neural Diagnostics
          </button>
        </div>
      </div>
    </div>
  );
}
