import React, { useState, useEffect } from 'react';
import { 
  BellRing, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  Clock, 
  Filter,
  Check
} from 'lucide-react';

export default function LiveAlertsFeed({ alerts, onResolveAlert }) {
  const [filter, setFilter] = useState('all');
  const [localAlerts, setLocalAlerts] = useState(alerts);

  useEffect(() => {
    setLocalAlerts(alerts);
  }, [alerts]);

  const handleToggleResolve = (id) => {
    setLocalAlerts(localAlerts.map(a => 
      a.id === id ? { ...a, resolved: !a.resolved } : a
    ));
    if (onResolveAlert) onResolveAlert(id);
  };

  const filteredAlerts = localAlerts.filter(a => {
    if (filter === 'warning') return a.severity === 'Warning';
    if (filter === 'unresolved') return !a.resolved;
    if (filter === 'resolved') return a.resolved;
    return true;
  });

  return (
    <div className="glass-card-static" style={{
      padding: '24px',
      backgroundColor: '#FFFFFF',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-color)',
      marginBottom: '24px'
    }}>
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            backgroundColor: 'var(--pastel-peach)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <BellRing size={20} color="#C2410C" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-dark)' }}>
              Real-time Factory Alerts & Operations Feed
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Event audit log & automated incident dispatch
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '6px', backgroundColor: 'var(--bg-main)', padding: '4px', borderRadius: 'var(--radius-md)' }}>
          {['all', 'unresolved', 'warning', 'resolved'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                border: 'none',
                backgroundColor: filter === tab ? '#FFFFFF' : 'transparent',
                color: filter === tab ? 'var(--text-dark)' : 'var(--text-secondary)',
                fontWeight: filter === tab ? 600 : 500,
                fontSize: '0.76rem',
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                boxShadow: filter === tab ? 'var(--shadow-sm)' : 'none',
                textTransform: 'capitalize'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredAlerts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            No alerts found under selected filter.
          </div>
        ) : (
          filteredAlerts.map(alert => {
            const isWarning = alert.severity === 'Warning';

            return (
              <div 
                key={alert.id}
                style={{
                  padding: '14px 18px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: alert.resolved 
                    ? 'var(--bg-main)' 
                    : isWarning ? 'var(--pastel-peach)' : 'var(--light-sky)',
                  border: alert.resolved 
                    ? '1px solid var(--border-subtle)' 
                    : isWarning ? '1px solid rgba(255, 229, 212, 0.9)' : '1px solid rgba(175, 203, 255, 0.6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  opacity: alert.resolved ? 0.75 : 1,
                  transition: 'all var(--transition-fast)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    backgroundColor: alert.resolved ? 'var(--soft-mint)' : isWarning ? '#FEE2E2' : '#DBEAFE',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {alert.resolved ? (
                      <CheckCircle2 size={18} color="#166534" />
                    ) : isWarning ? (
                      <AlertTriangle size={18} color="#DC2626" />
                    ) : (
                      <Info size={18} color="#2563EB" />
                    )}
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                      <h4 style={{
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        color: 'var(--text-dark)',
                        textDecoration: alert.resolved ? 'line-through' : 'none'
                      }}>
                        {alert.title}
                      </h4>
                      <span className="pastel-badge pastel-badge-blue" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                        {alert.cellId}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-primary)' }}>
                      {alert.description}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={12} /> {alert.time}
                  </span>

                  <button
                    onClick={() => handleToggleResolve(alert.id)}
                    className={alert.resolved ? 'btn-pastel-ghost' : 'btn-pastel-mint'}
                    style={{ fontSize: '0.76rem', padding: '6px 12px' }}
                  >
                    {alert.resolved ? (
                      <>Re-open Incident</>
                    ) : (
                      <><Check size={14} /> Resolve</>
                    )}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
