import React from 'react';
import { X, Sparkles, TrendingUp, CheckCircle, Zap, ShieldCheck } from 'lucide-react';

export default function RecommendationDetailsModal({ recommendation, isOpen, onClose, onExecute }) {
  if (!isOpen || !recommendation) return null;

  const isExecuted = recommendation.status === 'Executed';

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
        maxWidth: '580px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: '24px',
        boxShadow: 'var(--shadow-xl)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} color="#7C3AED" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)' }}>
              Prescriptive AI Recommendation
            </h3>
          </div>
          <button onClick={onClose} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
            <X size={18} />
          </button>
        </div>

        {/* Title */}
        <div style={{ padding: '12px 16px', backgroundColor: 'var(--secondary-lavender)', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#5B21B6', margin: 0 }}>
            {recommendation.title}
          </h4>
          <span style={{ fontSize: '0.74rem', color: '#6D28D9', fontWeight: 600 }}>
            Category: {recommendation.category || 'Efficiency'} | Confidence: {recommendation.confidenceScore || '96%'}
          </span>
        </div>

        {/* Description */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-dark)', display: 'block', marginBottom: '4px' }}>
            Prescription Summary:
          </label>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
            {recommendation.description}
          </p>
        </div>

        {/* Impact Box */}
        <div style={{ padding: '12px 14px', backgroundColor: 'var(--soft-mint)', borderRadius: 'var(--radius-md)', marginBottom: '24px', border: '1px solid #A7F3D0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: '#065F46' }}>
            <TrendingUp size={16} /> Projected Impact
          </div>
          <p style={{ fontSize: '0.84rem', fontWeight: 600, color: '#047857', margin: '4px 0 0 0' }}>
            {recommendation.expectedImpact}
          </p>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button onClick={onClose} style={{ padding: '8px 16px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', background: '#FFF', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>
            Dismiss
          </button>
          {!isExecuted ? (
            <button 
              onClick={() => {
                onExecute(recommendation);
                onClose();
              }}
              className="btn-pastel-primary"
              style={{ padding: '8px 20px', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Zap size={14} /> Execute Recommendation
            </button>
          ) : (
            <span className="pastel-badge pastel-badge-mint" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <CheckCircle size={14} /> Recommendation Executed
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
