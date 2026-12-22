import React, { useState, useEffect } from 'react';
import { X, Sliders, Key, Database, CheckCircle2, AlertCircle, Loader2, Trash2 } from 'lucide-react';
import { saveAiConfig, clearAiConfig, fetchAiConfigStatus } from '../services/aiService';
import { checkBackendHealth } from '../services/api';

export default function QuickSettingsModal({
  isOpen,
  onClose,
  settings,
  setSettings,
  aiConfigStatus,
  setAiConfigStatus,
  backendConnected,
  setBackendConnected
}) {
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setFeedback(null);
      setApiKeyInput('');
      checkBackendHealth()
        .then((healthy) => setBackendConnected && setBackendConnected(healthy))
        .catch(() => setBackendConnected && setBackendConnected(false));
      fetchAiConfigStatus()
        .then((status) => {
          if (setAiConfigStatus) setAiConfigStatus(status);
          if (setBackendConnected) setBackendConnected(true);
        })
        .catch(() => {});
    }
  }, [isOpen, setAiConfigStatus, setBackendConnected]);

  if (!isOpen) return null;

  const handleSaveKey = async () => {
    const trimmed = apiKeyInput.trim();
    if (!trimmed) {
      setFeedback({ type: 'error', text: 'Please enter a Google Gemini API key to validate and save.' });
      return false;
    }

    setIsSaving(true);
    setFeedback(null);
    try {
      const status = await saveAiConfig({ apiKey: trimmed, provider: 'gemini' });
      if (setAiConfigStatus) {
        setAiConfigStatus(status);
      }
      setApiKeyInput('');
      setFeedback({
        type: 'success',
        text: status.message || 'Google Gemini API key validated and stored securely on backend.'
      });
      return true;
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to validate API key with the backend.'
      });
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearRuntime = async () => {
    setIsSaving(true);
    setFeedback(null);
    try {
      const status = await clearAiConfig();
      if (setAiConfigStatus) {
        setAiConfigStatus(status);
      }
      setApiKeyInput('');
      setFeedback({
        type: 'success',
        text: status.configured
          ? 'Runtime key cleared; reverted to backend environment GEMINI_API_KEY.'
          : 'Runtime API key cleared from backend memory.'
      });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Failed to clear backend API key.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveAndClose = async () => {
    if (apiKeyInput.trim()) {
      const ok = await handleSaveKey();
      if (!ok) return;
    }
    setApiKeyInput('');
    onClose();
  };

  const isConfigured = !!aiConfigStatus?.configured;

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
        maxWidth: '520px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: '24px',
        boxShadow: 'var(--shadow-xl)'
      }}>
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sliders size={18} color="#2563EB" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-dark)' }}>
              Telemetry & AI Settings
            </h3>
          </div>
          <button
            onClick={() => {
              setApiKeyInput('');
              onClose();
            }}
            style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* LLM API Key Configuration */}
          <div style={{
            padding: '14px',
            backgroundColor: 'var(--light-sky)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid #BFDBFE'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700, color: '#1E3A8A' }}>
                <Key size={14} color="#2563EB" /> LLM API Key (OpenAI / Gemini / Claude)
              </label>
              <span className={`pastel-badge ${isConfigured ? 'pastel-badge-mint' : 'pastel-badge-peach'}`} style={{ fontSize: '0.68rem' }}>
                {isConfigured ? `Active (${aiConfigStatus.source === 'env' ? 'ENV' : 'Backend'})` : 'Not Configured'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="password"
                autoComplete="off"
                placeholder={isConfigured ? `Configured on backend (${aiConfigStatus.maskedKey || '••••'}) — enter new Gemini key to replace` : 'Enter Google Gemini API Key (AIza...)'}
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveKey()}
                disabled={isSaving}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.82rem',
                  backgroundColor: '#FFFFFF',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
              <button
                type="button"
                onClick={handleSaveKey}
                disabled={isSaving}
                className="btn-pastel-primary"
                style={{ padding: '8px 14px', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                {isSaving ? <Loader2 size={14} className="spin" /> : null}
                <span>{isSaving ? 'Validating...' : 'Validate & Save'}</span>
              </button>
            </div>

            <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
              Validated against Google Gemini and stored strictly in Spring Boot backend memory (or backend <code>GEMINI_API_KEY</code> env var). Never saved in browser storage.
            </p>

            {isConfigured && aiConfigStatus?.source === 'runtime' && (
              <button
                type="button"
                onClick={handleClearRuntime}
                disabled={isSaving}
                style={{
                  marginTop: '6px',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: '#DC2626',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Trash2 size={12} /> Clear runtime key override
              </button>
            )}

            {feedback && (
              <div style={{
                marginTop: '10px',
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: feedback.type === 'success' ? '#DCFCE7' : '#FEE2E2',
                border: `1px solid ${feedback.type === 'success' ? '#86EFAC' : '#FCA5A5'}`,
                color: feedback.type === 'success' ? '#166534' : '#991B1B',
                fontSize: '0.74rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                {feedback.type === 'success' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                <span>{feedback.text}</span>
              </div>
            )}
          </div>

          {/* Refresh Interval */}
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-dark)', display: 'block', marginBottom: '6px' }}>
              Telemetry Refresh Interval (seconds)
            </label>
            <select
              value={settings.refreshInterval}
              onChange={(e) => setSettings({ ...settings, refreshInterval: Number(e.target.value) })}
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                fontSize: '0.82rem',
                backgroundColor: 'var(--bg-main)'
              }}
            >
              <option value={1}>1 Second (Real-time Stream)</option>
              <option value={3}>3 Seconds (Balanced - Default)</option>
              <option value={10}>10 Seconds (Power Saver)</option>
            </select>
          </div>

          {/* Auto Apply AI Recommendations (disabled by default for safety) */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-dark)', display: 'block' }}>
                Auto-Apply High Confidence Prescriptions
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                Disabled by default — require operator confirmation before executing changes
              </span>
            </div>
            <input
              type="checkbox"
              checked={settings.autoApplyAi}
              onChange={(e) => setSettings({ ...settings, autoApplyAi: e.target.checked })}
              style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#2563EB' }}
            />
          </div>

          {/* Backend Connection Indicator */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 12px',
            backgroundColor: 'var(--bg-main)',
            borderRadius: 'var(--radius-md)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Database size={15} color={backendConnected ? '#16A34A' : '#EA580C'} />
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                Spring Boot REST Backend
              </span>
            </div>
            <span className={`pastel-badge ${backendConnected ? 'pastel-badge-mint' : 'pastel-badge-peach'}`}>
              {backendConnected ? 'Connected (port 8080)' : 'Offline (port 8080)'}
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '24px' }}>
          <button
            onClick={handleSaveAndClose}
            disabled={isSaving}
            className="btn-pastel-primary"
            style={{ padding: '8px 20px' }}
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
