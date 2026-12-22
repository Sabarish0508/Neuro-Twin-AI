import React, { useState } from 'react';
import KPICards from '../components/KPICards';
import ProductionChart from '../components/ProductionChart';
import { Sparkles, ArrowRight, DollarSign, Leaf, CheckCircle2, Cpu, Loader2 } from 'lucide-react';
import { getMachineKey } from '../utils/machineTelemetry';

export default function DashboardView({
  kpis,
  recommendations = [],
  productionData,
  onApplyRecommendation,
  nodes = [],
  selectedMachine = null,
  onSelectMachine,
  autoApplyAi = false
}) {
  const [executingId, setExecutingId] = useState(null);
  const [actionBanner, setActionBanner] = useState(null);

  const pendingRec = recommendations.find((r) => r.status !== 'Executed' && !r.applied);
  const topRec = pendingRec || (recommendations && recommendations.length > 0 ? recommendations[0] : {
    id: 'rec-01',
    title: 'Generative Nesting Recipe v4',
    description: 'Optimize alloy sheet cutting layouts to cut metal scrap margins by 38%.',
    confidence: '98%',
    confidenceScore: '98%',
    impact: 'Save $1,850/wk',
    expectedImpact: 'Save $1,850/wk',
    carbon: '-2.4 tCO2e',
    status: 'Pending'
  });

  const isTopExecuted = topRec.status === 'Executed' || topRec.applied;
  const confidenceText = topRec.confidence || topRec.confidenceScore || '96% Confidence';
  const impactText = topRec.impact || topRec.expectedImpact || 'Save $1,850/wk';
  const carbonText = topRec.carbon || '-2.4 tCO2e';

  const handleExecute = async () => {
    if (isTopExecuted || executingId) return;
    if (!autoApplyAi) {
      const ok = window.confirm(`Confirm executing AI recommendation "${topRec.title}" (${impactText})?`);
      if (!ok) return;
    }

    setExecutingId(topRec.id);
    setActionBanner(null);
    try {
      await onApplyRecommendation(topRec);
      setActionBanner(`Executed "${topRec.title}" — applied and synced with backend controller.`);
    } catch (err) {
      setActionBanner(`Failed to execute recommendation: ${err.message || 'Unknown error'}`);
    } finally {
      setExecutingId(null);
    }
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1500px', margin: '0 auto' }}>

      {/* Machine Scope Header */}
      {nodes.length > 0 && (
        <div className="glass-card-static" style={{
          padding: '12px 16px',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
          marginBottom: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Cpu size={14} color="#2563EB" /> Machine Telemetry Scope:
            </span>
            <button
              onClick={() => onSelectMachine && onSelectMachine(null)}
              style={{
                padding: '4px 10px',
                borderRadius: 'var(--radius-full)',
                border: !selectedMachine ? '1px solid #2563EB' : '1px solid var(--border-color)',
                backgroundColor: !selectedMachine ? '#EFF6FF' : '#FFFFFF',
                color: !selectedMachine ? '#1D4ED8' : 'var(--text-secondary)',
                fontSize: '0.73rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              All Machines ({nodes.length})
            </button>
            {nodes.map((machine) => {
              const key = getMachineKey(machine);
              const isSelected = selectedMachine && getMachineKey(selectedMachine) === key;
              return (
                <button
                  key={key}
                  onClick={() => onSelectMachine && onSelectMachine(isSelected ? null : machine)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    border: isSelected ? '1px solid #2563EB' : '1px solid var(--border-color)',
                    backgroundColor: isSelected ? '#DBEAFE' : 'var(--bg-main)',
                    color: isSelected ? '#1E3A8A' : 'var(--text-dark)',
                    fontSize: '0.73rem',
                    fontWeight: isSelected ? 700 : 500,
                    cursor: 'pointer'
                  }}
                >
                  {machine.name}
                </button>
              );
            })}
          </div>
          {selectedMachine && (
            <span className="pastel-badge pastel-badge-blue" style={{ fontSize: '0.7rem' }}>
              Showing {selectedMachine.name} ({selectedMachine.machineId || selectedMachine.id})
            </span>
          )}
        </div>
      )}

      {/* 6 Key Metric Cards */}
      <KPICards kpis={kpis} />

      {/* Visual Workspace: Production Chart (Left) + AI Focus Card (Right) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '7fr 5fr',
        gap: '24px'
      }}>
        {/* Production Area Chart */}
        <ProductionChart data={productionData} />

        {/* Focused AI Recommendation Card */}
        <div className="glass-card-static" style={{
          padding: '24px',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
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
                  <Sparkles size={16} color="#5B21B6" />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                  Top AI Recommendation
                </h3>
              </div>
              <span className={`pastel-badge ${isTopExecuted ? 'pastel-badge-mint' : 'pastel-badge-lavender'}`}>
                {isTopExecuted ? 'Executed' : confidenceText}
              </span>
            </div>

            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
              {topRec.title}
            </h4>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-primary)', marginBottom: '16px', lineHeight: 1.4 }}>
              {topRec.description}
            </p>

            {/* Impact Pills */}
            <div style={{
              display: 'flex',
              gap: '12px',
              marginBottom: '16px',
              padding: '10px 14px',
              backgroundColor: 'var(--bg-main)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: '#15803D' }}>
                <DollarSign size={14} /> {impactText}
              </div>
              <div style={{ width: '1px', height: '16px', backgroundColor: 'var(--border-color)' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: '#1D4ED8' }}>
                <Leaf size={14} /> {carbonText}
              </div>
            </div>

            {actionBanner && (
              <div style={{
                marginBottom: '14px',
                padding: '8px 12px',
                backgroundColor: '#DCFCE7',
                border: '1px solid #86EFAC',
                borderRadius: 'var(--radius-sm)',
                color: '#166534',
                fontSize: '0.76rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <CheckCircle2 size={14} />
                <span>{actionBanner}</span>
              </div>
            )}
          </div>

          <button
            onClick={handleExecute}
            disabled={isTopExecuted || executingId === topRec.id}
            className={isTopExecuted ? 'btn-pastel-mint' : 'btn-pastel-primary'}
            style={{
              width: '100%',
              opacity: executingId === topRec.id ? 0.75 : 1,
              cursor: isTopExecuted ? 'default' : 'pointer'
            }}
          >
            {executingId === topRec.id ? (
              <>
                <Loader2 size={14} />
                <span>Executing Recommendation...</span>
              </>
            ) : isTopExecuted ? (
              <>
                <CheckCircle2 size={14} />
                <span>Executed — Applied to PLC Controller</span>
              </>
            ) : (
              <>
                <span>Execute AI Recommendation</span>
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
}
