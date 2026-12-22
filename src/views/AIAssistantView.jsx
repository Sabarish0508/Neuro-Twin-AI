import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sliders, CheckCircle2, AlertCircle, Copy, Check, Key, ShieldCheck, CalendarCheck, XCircle, Loader2 } from 'lucide-react';
import { aiSuggestedQuestions } from '../data/mockData';
import { sendChatMessage, confirmAiAction } from '../services/aiService';

export default function AIAssistantView({
  aiConfigStatus,
  onOpenSettings,
  telemetryContext = {},
  selectedMachine = null,
  onDeploySimulator
}) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Hello! I am NeuroTwin AI, your Industry 5.0 smart factory assistant. Ask me about machine health, production forecasts, waste reduction, or maintenance recommendations.'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [confirmingActionId, setConfirmingActionId] = useState(null);
  const [isDeployingSim, setIsDeployingSim] = useState(false);
  const [simDeployBanner, setSimDeployBanner] = useState(null);

  // What-If Sliders
  const [lineSpeed, setLineSpeed] = useState(105);
  const [solarMix, setSolarMix] = useState(65);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const isConfigured = !!aiConfigStatus?.configured;

  const handleSend = async (textToSend) => {
    const text = (textToSend ?? inputText).trim();
    if (!text || isTyping) return;

    const userMessage = { id: Date.now(), sender: 'user', text };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputText('');
    setIsTyping(true);

    const simulatedOutput = Math.round(14850 * (lineSpeed / 100));
    const estimatedCo2Tonnes = Number((18.4 * (1 - solarMix * 0.0035)).toFixed(1));

    try {
      const response = await sendChatMessage({
        prompt: text,
        history: updatedMessages,
        telemetryContext: {
          ...telemetryContext,
          scenarioSimulator: {
            assemblySpeedTargetPct: lineSpeed,
            rooftopSolarSharePct: solarMix,
            simulatedOutputUnits: simulatedOutput,
            estimatedCo2Tonnes
          }
        }
      });

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: response.text,
          notice: response.notice,
          isLiveLlm: response.isLiveLlm,
          model: response.model,
          pendingAction: response.pendingAction || null,
          actionStatus: response.pendingAction ? 'pending' : null
        }
      ]);
    } catch (err) {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          isError: true,
          text: err.message || 'Unable to reach the NeuroTwin Gemini backend on port 8080. Please check your API key configuration and backend status.'
        }
      ]);
    }
  };

  const handleConfirmPendingAction = async (msgId, pendingAction) => {
    setConfirmingActionId(msgId);
    try {
      const result = await confirmAiAction(pendingAction);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId ? { ...m, actionStatus: 'confirmed' } : m
        ).concat({
          id: Date.now() + 2,
          sender: 'ai',
          text: `Confirmed and committed: ${result.message || `Predictive maintenance scheduled for ${pendingAction.machineId} on ${pendingAction.scheduledDate}.`}`
        })
      );
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId
            ? { ...m, notice: `Confirmation failed: ${err.message}` }
            : m
        )
      );
    } finally {
      setConfirmingActionId(null);
    }
  };

  const handleCancelPendingAction = (msgId) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === msgId ? { ...m, actionStatus: 'cancelled' } : m
      )
    );
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1400px', margin: '0 auto' }}>

      {/* Top Header & API Banner */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-dark)' }}>
            NeuroTwin GenAI Assistant & Simulator
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Conversational smart factory intelligence powered by Google Gemini
            {selectedMachine ? ` • Focused on ${selectedMachine.name} (${selectedMachine.machineId || selectedMachine.id})` : ''}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {isConfigured ? (
            <button
              onClick={onOpenSettings}
              className="pastel-badge pastel-badge-mint"
              style={{ border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <CheckCircle2 size={12} /> Gemini Connected ({aiConfigStatus.model || 'Gemini'})
            </button>
          ) : (
            <button
              onClick={onOpenSettings}
              className="pastel-badge pastel-badge-lavender"
              style={{ border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <Key size={12} /> Configure Gemini API Key
            </button>
          )}
        </div>
      </div>

      {/* Notice Banner if API Key is not set */}
      {!isConfigured && (
        <div style={{
          padding: '12px 16px',
          backgroundColor: '#EFF6FF',
          border: '1px solid #BFDBFE',
          borderRadius: 'var(--radius-md)',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertCircle size={18} color="#2563EB" />
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#1E40AF' }}>
              {aiConfigStatus?.message || 'AI service is not configured. Please add your API key to enable intelligent responses.'}
            </span>
          </div>
          <button
            onClick={onOpenSettings}
            style={{
              padding: '4px 12px',
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Add API Key
          </button>
        </div>
      )}

      {/* Main Grid: Chat Window (Left) + What-If Simulator (Right) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '7fr 5fr',
        gap: '24px'
      }}>

        {/* Chat Window Container */}
        <div className="glass-card-static" style={{
          padding: '20px',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          height: '560px',
          justifyContent: 'space-between'
        }}>

          {/* Quick Prompts Carousel */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
            {aiSuggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                disabled={isTyping}
                style={{
                  border: '1px solid #DBEAFE',
                  backgroundColor: '#EFF6FF',
                  color: '#1D4ED8',
                  borderRadius: 'var(--radius-full)',
                  padding: '4px 12px',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  cursor: isTyping ? 'not-allowed' : 'pointer',
                  opacity: isTyping ? 0.65 : 1,
                  transition: 'all 0.2s ease'
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Messages Stream */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            paddingRight: '6px',
            marginBottom: '14px'
          }}>
            {messages.map((msg) => (
              <div key={msg.id} style={{
                display: 'flex',
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                alignItems: 'flex-start',
                gap: '10px'
              }}>
                {msg.sender === 'ai' && (
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '10px',
                    backgroundColor: msg.isError ? '#FEE2E2' : 'var(--secondary-lavender)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {msg.isError ? <AlertCircle size={18} color="#DC2626" /> : <Bot size={18} color="#5B21B6" />}
                  </div>
                )}

                <div style={{
                  maxWidth: '82%',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: msg.sender === 'user'
                    ? '#DBEAFE'
                    : msg.isError
                      ? '#FEF2F2'
                      : 'var(--bg-main)',
                  border: msg.isError ? '1px solid #FECACA' : 'none',
                  color: msg.sender === 'user'
                    ? '#1E3A8A'
                    : msg.isError
                      ? '#991B1B'
                      : 'var(--text-dark)',
                  fontSize: '0.84rem',
                  fontWeight: 500,
                  lineHeight: 1.5,
                  position: 'relative'
                }}>
                  <div style={{ whiteSpace: 'pre-line' }}>{msg.text}</div>

                  {msg.notice && (
                    <div style={{
                      marginTop: '8px',
                      padding: '6px 10px',
                      backgroundColor: '#FEF3C7',
                      color: '#92400E',
                      borderRadius: '6px',
                      fontSize: '0.72rem',
                      fontWeight: 600
                    }}>
                      {msg.notice}
                    </div>
                  )}

                  {/* Explicit Confirmation Card for Proposed Maintenance / Operational Changes */}
                  {msg.pendingAction && (
                    <div style={{
                      marginTop: '10px',
                      padding: '10px 12px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #BFDBFE',
                      borderRadius: '8px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', fontWeight: 700, color: '#1E3A8A', marginBottom: '6px' }}>
                        <ShieldCheck size={15} color="#2563EB" />
                        <span>{msg.pendingAction.title}</span>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45, marginBottom: '8px' }}>
                        <div><strong>Machine:</strong> {msg.pendingAction.machineName} ({msg.pendingAction.machineId})</div>
                        <div><strong>Priority:</strong> {msg.pendingAction.priority} &bull; <strong>Target Date:</strong> {msg.pendingAction.scheduledDate}</div>
                        <div><strong>Technician:</strong> {msg.pendingAction.assignedTechnician}</div>
                        <div><strong>Scope:</strong> {msg.pendingAction.issueDescription}</div>
                      </div>

                      {msg.actionStatus === 'pending' && (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            type="button"
                            onClick={() => handleConfirmPendingAction(msg.id, msg.pendingAction)}
                            disabled={confirmingActionId === msg.id}
                            className="btn-pastel-primary"
                            style={{ padding: '6px 12px', fontSize: '0.74rem', display: 'flex', alignItems: 'center', gap: '5px' }}
                          >
                            {confirmingActionId === msg.id ? <Loader2 size={13} /> : <CalendarCheck size={13} />}
                            <span>{confirmingActionId === msg.id ? 'Scheduling...' : 'Confirm & Schedule'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCancelPendingAction(msg.id)}
                            disabled={confirmingActionId === msg.id}
                            style={{
                              padding: '6px 12px',
                              fontSize: '0.74rem',
                              fontWeight: 600,
                              border: '1px solid var(--border-color)',
                              borderRadius: 'var(--radius-sm)',
                              backgroundColor: '#FFFFFF',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <XCircle size={13} /> Cancel
                          </button>
                        </div>
                      )}

                      {msg.actionStatus === 'confirmed' && (
                        <span className="pastel-badge pastel-badge-mint" style={{ fontSize: '0.72rem' }}>
                          <CheckCircle2 size={12} /> Confirmed & Scheduled
                        </span>
                      )}

                      {msg.actionStatus === 'cancelled' && (
                        <span className="pastel-badge pastel-badge-peach" style={{ fontSize: '0.72rem' }}>
                          Cancelled (no changes committed)
                        </span>
                      )}
                    </div>
                  )}

                  {msg.sender === 'ai' && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                      <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                        {msg.isLiveLlm ? `Gemini (${msg.model || 'live'})` : ''}
                      </span>
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: 'var(--text-muted)',
                          padding: '2px 4px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.7rem'
                        }}
                      >
                        {copiedId === msg.id ? <Check size={12} color="#16A34A" /> : <Copy size={12} />}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--secondary-lavender)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Bot size={18} color="#5B21B6" />
                </div>
                <div style={{
                  padding: '10px 14px',
                  backgroundColor: 'var(--bg-main)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Loader2 size={14} color="#5B21B6" />
                  <span>NeuroTwin AI is analyzing plant telemetry with Gemini...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '8px 14px',
            backgroundColor: 'var(--bg-main)'
          }}>
            <input
              type="text"
              placeholder="Ask NeuroTwin AI (e.g., Why is Cell 04 vibration elevated?)..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              disabled={isTyping}
              style={{
                border: 'none',
                outline: 'none',
                backgroundColor: 'transparent',
                fontSize: '0.85rem',
                color: 'var(--text-primary)',
                width: '100%'
              }}
            />
            <button
              onClick={() => handleSend()}
              disabled={isTyping || !inputText.trim()}
              className="btn-pastel-primary"
              style={{
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                opacity: isTyping || !inputText.trim() ? 0.65 : 1,
                cursor: isTyping || !inputText.trim() ? 'not-allowed' : 'pointer'
              }}
            >
              <span>{isTyping ? 'Sending...' : 'Send'}</span>
              <Send size={14} />
            </button>
          </div>
        </div>

        {/* Integrated What-If Scenario Simulator */}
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
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sliders size={16} color="#2563EB" /> Scenario Simulator
              </h3>
              <span className="pastel-badge pastel-badge-blue">Live Model</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <span>Assembly Speed Target</span>
                  <span style={{ color: '#2563EB' }}>{lineSpeed}% Target</span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="130"
                  value={lineSpeed}
                  onChange={(e) => setLineSpeed(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#2563EB', cursor: 'pointer' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <span>Rooftop Solar Share</span>
                  <span style={{ color: '#16A34A' }}>{solarMix}% Solar</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={solarMix}
                  onChange={(e) => setSolarMix(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#16A34A', cursor: 'pointer' }}
                />
              </div>
            </div>

            {/* Calculated Statistics Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              <div style={{ padding: '14px', backgroundColor: 'var(--light-sky)', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Simulated Output</span>
                <strong style={{ display: 'block', fontSize: '1.25rem', color: '#1E3A8A', marginTop: '4px' }}>
                  {Math.round(14850 * (lineSpeed / 100)).toLocaleString()} u
                </strong>
              </div>

              <div style={{ padding: '14px', backgroundColor: 'var(--soft-mint)', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Est. CO2 Carbon</span>
                <strong style={{ display: 'block', fontSize: '1.25rem', color: '#065F46', marginTop: '4px' }}>
                  {(18.4 * (1 - solarMix * 0.0035)).toFixed(1)} tCO2e
                </strong>
              </div>
            </div>
            {simDeployBanner && (
              <div style={{
                marginBottom: '12px',
                padding: '9px 12px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: simDeployBanner.type === 'success' ? '#DCFCE7' : '#FEE2E2',
                border: `1px solid ${simDeployBanner.type === 'success' ? '#86EFAC' : '#FCA5A5'}`,
                color: simDeployBanner.type === 'success' ? '#166534' : '#991B1B',
                fontSize: '0.75rem',
                fontWeight: 600
              }}>
                {simDeployBanner.text}
              </div>
            )}
          </div>

          <button
            className="btn-pastel-mint"
            disabled={isDeployingSim}
            onClick={async () => {
              const simulatedOutput = Math.round(14850 * (lineSpeed / 100));
              const estimatedCo2Tonnes = Number((18.4 * (1 - solarMix * 0.0035)).toFixed(1));
              const targetScope = selectedMachine ? selectedMachine.name : 'Plant-Wide Line';
              if (!window.confirm(`Confirm deploying simulated setup for ${targetScope}: Assembly Speed Target ${lineSpeed}%, Rooftop Solar Share ${solarMix}%?`)) {
                return;
              }
              setIsDeployingSim(true);
              setSimDeployBanner(null);
              try {
                const res = onDeploySimulator
                  ? await onDeploySimulator({
                      lineSpeed,
                      solarMix,
                      simulatedOutput,
                      estimatedCo2Tonnes,
                      machineName: targetScope
                    })
                  : { message: `Simulated configuration applied for ${targetScope}: Line Speed ${lineSpeed}%, Solar Mix ${solarMix}%.` };
                setSimDeployBanner({
                  type: 'success',
                  text: res.message || `Simulated configuration deployed for ${targetScope}.`
                });
              } catch (err) {
                setSimDeployBanner({
                  type: 'error',
                  text: err.message || 'Failed to deploy simulated setup.'
                });
              } finally {
                setIsDeployingSim(false);
              }
            }}
            style={{ width: '100%', padding: '10px', opacity: isDeployingSim ? 0.7 : 1, cursor: isDeployingSim ? 'not-allowed' : 'pointer' }}
          >
            {isDeployingSim ? 'Deploying Simulated Setup...' : 'Deploy Simulated Setup'}
          </button>
        </div>

      </div>

    </div>
  );
}
