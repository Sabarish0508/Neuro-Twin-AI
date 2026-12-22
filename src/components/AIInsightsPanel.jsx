import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  DollarSign, 
  Leaf, 
  Clock,
  ShieldAlert
} from 'lucide-react';

export default function AIInsightsPanel({ recommendations, onApply }) {
  const [appliedList, setAppliedList] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);

  const handleApply = (rec) => {
    if (!appliedList.includes(rec.id)) {
      setAppliedList([...appliedList, rec.id]);
      setToastMessage(`Applied "${rec.title}" to factory controller.`);
      if (onApply) onApply(rec);

      setTimeout(() => setToastMessage(null), 3500);
    }
  };

  return (
    <div className="glass-card-static" style={{
      padding: '24px',
      backgroundColor: '#FFFFFF',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-color)',
      marginBottom: '24px',
      position: 'relative'
    }}>
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'absolute',
          top: '16px',
          right: '24px',
          backgroundColor: 'var(--soft-mint)',
          color: '#065F46',
          border: '1px solid rgba(167, 243, 208, 0.9)',
          padding: '8px 16px',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.82rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: 'var(--shadow-md)',
          zIndex: 10
        }}>
          <CheckCircle2 size={16} color="#059669" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, var(--secondary-lavender), var(--primary-pastel-blue))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(216, 196, 248, 0.4)'
          }}>
            <Sparkles size={20} color="#4C1D95" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h3 style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                Generative AI Recommendation Engine
              </h3>
              <span className="pastel-badge pastel-badge-lavender">
                Live Autonomous Insights
              </span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Real-time neural pattern detection across material, thermal & power telemetry
            </p>
          </div>
        </div>

        <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          Updated 3 mins ago • Model v4.8
        </span>
      </div>

      {/* Recommendation Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '16px'
      }}>
        {recommendations.map((rec) => {
          const isApplied = appliedList.includes(rec.id);

          return (
            <div 
              key={rec.id}
              style={{
                padding: '18px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: isApplied ? 'var(--status-success-bg)' : 'var(--bg-main)',
                border: isApplied 
                  ? '1px solid rgba(167, 243, 208, 0.8)' 
                  : '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                transition: 'all var(--transition-normal)'
              }}
            >
              <div>
                {/* Category & Confidence Badge */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span className={`pastel-badge ${
                    rec.badgeColor === 'mint' ? 'pastel-badge-mint' :
                    rec.badgeColor === 'lavender' ? 'pastel-badge-lavender' : 'pastel-badge-blue'
                  }`}>
                    {rec.category}
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {rec.confidence}
                  </span>
                </div>

                {/* Title */}
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
                  {rec.title}
                </h4>

                {/* Description */}
                <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)', marginBottom: '14px', lineHeight: 1.45 }}>
                  {rec.description}
                </p>

                {/* Metrics Breakdown */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  marginBottom: '16px',
                  padding: '8px 12px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.76rem', fontWeight: 600, color: '#15803D' }}>
                    <DollarSign size={14} />
                    <span>{rec.savingAmount}</span>
                  </div>
                  <div style={{ width: '1px', height: '14px', backgroundColor: 'var(--border-color)' }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.76rem', fontWeight: 600, color: '#0284C7' }}>
                    <Leaf size={14} />
                    <span>{rec.carbonReduction}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleApply(rec)}
                disabled={isApplied}
                className={isApplied ? 'btn-pastel-mint' : 'btn-pastel-primary'}
                style={{
                  width: '100%',
                  opacity: isApplied ? 0.9 : 1,
                  cursor: isApplied ? 'default' : 'pointer'
                }}
              >
                {isApplied ? (
                  <>
                    <CheckCircle2 size={16} />
                    <span>Applied to PLC Controller</span>
                  </>
                ) : (
                  <>
                    <span>Execute AI Optimization</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
