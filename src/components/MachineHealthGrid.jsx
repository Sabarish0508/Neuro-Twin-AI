import React from 'react';
import { 
  Activity, 
  Thermometer, 
  Zap, 
  CheckCircle2, 
  AlertTriangle,
  Clock,
  Wrench
} from 'lucide-react';

export default function MachineHealthGrid({ nodes }) {
  return (
    <div className="glass-card-static" style={{
      padding: '24px',
      backgroundColor: '#FFFFFF',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-color)',
      marginBottom: '24px'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            backgroundColor: 'var(--secondary-lavender)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Activity size={20} color="#5B21B6" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-dark)' }}>
              Machine Health & Predictive Telemetry
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Real-time vibration, temperature, load & maintenance status
            </p>
          </div>
        </div>

        <span className="pastel-badge pastel-badge-lavender">
          6 / 6 Cells Online
        </span>
      </div>

      {/* Grid of 6 Machine Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '16px'
      }}>
        {nodes.map((machine) => {
          const isAttention = machine.status === 'Attention';

          return (
            <div 
              key={machine.id}
              style={{
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: isAttention ? 'var(--pastel-peach)' : 'var(--bg-main)',
                border: isAttention 
                  ? '1px solid rgba(255, 229, 212, 0.9)' 
                  : '1px solid var(--border-subtle)',
                transition: 'all var(--transition-fast)'
              }}
            >
              {/* Card Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span className={`pastel-badge ${isAttention ? 'pastel-badge-peach' : 'pastel-badge-mint'}`}>
                  {isAttention ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                  {machine.status}
                </span>
                <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                  Health {machine.health}%
                </span>
              </div>

              {/* Title & Operator */}
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '2px' }}>
                {machine.name}
              </h4>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                {machine.type}
              </p>

              {/* Progress Bar for Machine Health */}
              <div style={{
                width: '100%',
                height: '6px',
                backgroundColor: '#E2E8F0',
                borderRadius: '99px',
                overflow: 'hidden',
                marginBottom: '14px'
              }}>
                <div style={{
                  width: `${machine.health}%`,
                  height: '100%',
                  backgroundColor: isAttention ? '#F97316' : '#22C55E',
                  borderRadius: '99px',
                  transition: 'width 0.5s ease'
                }} />
              </div>

              {/* Telemetry Pills */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
                fontSize: '0.74rem'
              }}>
                <div style={{
                  padding: '6px 8px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <Thermometer size={13} color="#EF4444" />
                  <span style={{ color: 'var(--text-secondary)' }}>{machine.temp}</span>
                </div>

                <div style={{
                  padding: '6px 8px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <Activity size={13} color="#6366F1" />
                  <span style={{ color: 'var(--text-secondary)' }}>{machine.vibration}</span>
                </div>
              </div>

              <div style={{
                marginTop: '12px',
                paddingTop: '8px',
                borderTop: '1px solid var(--border-subtle)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Wrench size={12} /> {machine.lastMaintenance}
                </span>
                <span>Load: {machine.load}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
