import React from 'react';
import { LogIn, UserCheck, Shield, BrainCircuit } from 'lucide-react';

export default function LoginModal({ isOpen, onLogin }) {
  if (!isOpen) return null;

  const roles = [
    { id: 'manager', title: 'Plant Operations Manager', name: 'Enterprise Jury', dept: 'Operations' },
    { id: 'engineer', title: 'Maintenance Lead Engineer', name: 'Alex Rivera', dept: 'Engineering' },
    { id: 'sustainability', title: 'Sustainability Officer', name: 'Elena Chen', dept: 'ESG & Compliance' },
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 200
    }}>
      <div className="glass-card-static" style={{
        width: '100%',
        maxWidth: '440px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: '32px 28px',
        boxShadow: 'var(--shadow-xl)',
        textAlign: 'center'
      }}>
        <div style={{
          width: '52px',
          height: '52px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, var(--primary-pastel-blue), var(--secondary-lavender))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px auto'
        }}>
          <BrainCircuit size={28} color="#1E3A8A" />
        </div>

        <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '4px' }}>
          NeuroTwin AI Portal
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
          Select a role profile to log in to the Industry 5.0 SaaS workspace
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
          {roles.map((r) => (
            <button
              key={r.id}
              onClick={() => onLogin(r)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-main)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textAlign: 'left'
              }}
            >
              <div>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-dark)', display: 'block' }}>
                  {r.name}
                </span>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                  {r.title} ({r.dept})
                </span>
              </div>
              <LogIn size={16} color="#2563EB" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
