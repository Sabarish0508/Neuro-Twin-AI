import React from 'react';
import { BellRing, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';
import LiveAlertsFeed from '../components/LiveAlertsFeed';

export default function AlertsView({ alerts }) {
  return (
    <div style={{ padding: '24px 28px', maxWidth: '1600px', margin: '0 auto' }}>
      
      <div className="glass-card-static" style={{
        padding: '22px 26px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '14px',
            backgroundColor: 'var(--pastel-peach)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(255, 229, 212, 0.4)'
          }}>
            <BellRing size={22} color="#C2410C" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>
                Live Operations & Incident Audit Logs
              </h2>
              <span className="pastel-badge pastel-badge-peach">
                4 Operations Events Logged
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Comprehensive event logging, machine alert dispatch, and operator response tracking
            </p>
          </div>
        </div>
      </div>

      <LiveAlertsFeed alerts={alerts} />

    </div>
  );
}
