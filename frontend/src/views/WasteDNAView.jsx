import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Cpu, Loader2 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';
import { buildMachineFleetBreakdown, getMachineKey } from '../utils/machineTelemetry';

export default function WasteDNAView({
  wasteData,
  nodes = [],
  selectedMachine = null,
  onSelectMachine,
  nestingDeployed = false,
  onDeployNesting,
  autoApplyAi = false
}) {
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployMessage, setDeployMessage] = useState(null);
  const colors = ['#AFCBFF', '#D8C4F8', '#CFEFD6', '#FFE5D4'];
  const fleetBreakdown = buildMachineFleetBreakdown(nodes);
  const selectedKey = getMachineKey(selectedMachine);

  const handleDeployClick = async () => {
    if (nestingDeployed || isDeploying) return;
    if (!autoApplyAi) {
      const targetName = selectedMachine ? selectedMachine.name : 'Laser Cutting System 04 & Alloy Sheet Line';
      const ok = window.confirm(`Confirm deploying Generative AI Nesting Algorithm for ${targetName}?`);
      if (!ok) return;
    }

    setIsDeploying(true);
    setDeployMessage(null);
    try {
      if (onDeployNesting) {
        await onDeployNesting(selectedMachine);
      }
      setDeployMessage(
        selectedMachine
          ? `Generative Nesting Algorithm deployed for ${selectedMachine.name} — scrap reduced and synced with backend.`
          : 'Generative Nesting Algorithm v4 deployed — metal sheet scrap reduced by 38% ($1,850/wk est. savings).'
      );
    } catch (err) {
      setDeployMessage(`Deployment error: ${err.message || 'Unable to deploy nesting algorithm.'}`);
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1500px', margin: '0 auto' }}>

      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>
            WasteDNA Analytics {selectedMachine ? `— ${selectedMachine.name}` : ''}
          </h2>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Material scrap breakdown & root cause tracking {selectedMachine ? `for ${selectedMachine.machineId || selectedMachine.id}` : 'across all factory machines'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {selectedMachine && onSelectMachine && (
            <button
              onClick={() => onSelectMachine(null)}
              style={{
                padding: '5px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-color)',
                backgroundColor: '#FFFFFF',
                fontSize: '0.74rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              All Machines
            </button>
          )}
          <span className="pastel-badge pastel-badge-mint">
            {wasteData.recycledPercentage} Recycled
          </span>
        </div>
      </div>

      {/* Metric Cards Header */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div className="glass-card-static" style={{ padding: '16px 18px', backgroundColor: 'var(--secondary-lavender)' }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Waste Score</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#5B21B6', margin: '2px 0' }}>{wasteData.wasteScore}</h3>
          <span style={{ fontSize: '0.72rem', color: '#6D28D9' }}>{nestingDeployed ? 'Nesting v4 Optimized' : 'Near-Zero Standard'}</span>
        </div>

        <div className="glass-card-static" style={{ padding: '16px 18px', backgroundColor: 'var(--soft-mint)' }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Recycled Rate</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#065F46', margin: '2px 0' }}>{wasteData.recycledPercentage}</h3>
          <span style={{ fontSize: '0.72rem', color: '#15803D' }}>Circularity Grade A</span>
        </div>

        <div className="glass-card-static" style={{ padding: '16px 18px', backgroundColor: 'var(--pastel-peach)' }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Weekly Cost Recovered</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#9A3412', margin: '2px 0' }}>{wasteData.totalSavings}</h3>
          <span style={{ fontSize: '0.72rem', color: '#C2410C' }}>Scrap Value Stream</span>
        </div>
      </div>

      {/* Main Grid: Root Cause Chart (Left) + Top 3 Causes & AI Recommendation (Right) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '7fr 5fr',
        gap: '24px',
        marginBottom: '24px'
      }}>

        {/* Root Cause Bar Chart */}
        <div className="glass-card-static" style={{
          padding: '22px',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)'
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '16px' }}>
            Root Cause Scrap Breakdown (kg) {selectedMachine ? `— ${selectedMachine.name}` : ''}
          </h3>

          <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wasteData.rootCausesChart} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="cause" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '0.78rem' }} />
                <Bar dataKey="scrapKg" name="Scrap (kg)" radius={[6, 6, 0, 0]}>
                  {wasteData.rootCausesChart.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Causes & AI Recommendation Box */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Top Causes Card */}
          <div className="glass-card-static" style={{
            padding: '20px',
            backgroundColor: '#FFFFFF',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)'
          }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '12px' }}>
              Top Waste Causes {selectedMachine ? `(${selectedMachine.machineId || selectedMachine.id})` : ''}
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {wasteData.topCauses.map((c) => (
                <div key={c.id} style={{
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--bg-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div>
                    <strong style={{ fontSize: '0.82rem', color: 'var(--text-dark)', display: 'block' }}>{c.title}</strong>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{c.detail}</span>
                  </div>
                  <span className="pastel-badge pastel-badge-peach" style={{ fontSize: '0.7rem' }}>
                    {c.impact}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendation Box */}
          <div className="glass-card-static" style={{
            padding: '20px',
            backgroundColor: nestingDeployed ? 'var(--soft-mint)' : 'var(--light-sky)',
            borderRadius: 'var(--radius-lg)',
            border: nestingDeployed ? '1px solid #86EFAC' : '1px solid rgba(175, 203, 255, 0.8)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={16} color={nestingDeployed ? '#166534' : '#1D4ED8'} />
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: nestingDeployed ? '#166534' : '#1E3A8A' }}>
                  AI Waste Action
                </h4>
              </div>
              {nestingDeployed && (
                <span className="pastel-badge pastel-badge-mint" style={{ fontSize: '0.7rem' }}>
                  <CheckCircle2 size={12} /> Active
                </span>
              )}
            </div>

            <p style={{ fontSize: '0.8rem', color: nestingDeployed ? '#14532D' : '#1E40AF', marginBottom: '12px', fontWeight: 500 }}>
              {wasteData.aiRecommendation}
            </p>

            {deployMessage && (
              <div style={{
                marginBottom: '10px',
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: '#FFFFFF',
                border: '1px solid #86EFAC',
                color: '#166534',
                fontSize: '0.74rem',
                fontWeight: 600
              }}>
                {deployMessage}
              </div>
            )}

            <button
              onClick={handleDeployClick}
              disabled={nestingDeployed || isDeploying}
              className={nestingDeployed ? 'btn-pastel-mint' : 'btn-pastel-primary'}
              style={{
                width: '100%',
                cursor: nestingDeployed ? 'default' : 'pointer',
                opacity: isDeploying ? 0.75 : 1
              }}
            >
              {isDeploying ? (
                <>
                  <Loader2 size={15} />
                  <span>Deploying AI Nesting Algorithm...</span>
                </>
              ) : nestingDeployed ? (
                <>
                  <CheckCircle2 size={15} />
                  <span>AI Nesting Algorithm Deployed</span>
                </>
              ) : (
                <span>Deploy AI Nesting Algorithm</span>
              )}
            </button>
          </div>

        </div>

      </div>

      {/* Scrap Breakdown by Machine Name */}
      {fleetBreakdown.length > 0 && (
        <div className="glass-card-static" style={{
          padding: '20px',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Cpu size={16} color="#2563EB" /> Waste & Circularity by Machine Name
            </h3>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>Click any machine to focus WasteDNA metrics</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            {fleetBreakdown.map((item, idx) => {
              const isSelected = selectedKey && selectedKey === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => onSelectMachine && onSelectMachine(isSelected ? null : nodes[idx])}
                  style={{
                    textAlign: 'left',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: isSelected ? '#EFF6FF' : 'var(--bg-main)',
                    border: isSelected ? '2px solid #2563EB' : '1px solid var(--border-subtle)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    {item.machineId} &bull; Scrap: <strong>{item.wastePct}</strong> &bull; Recycled: <strong>{item.recycledPct}</strong>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
