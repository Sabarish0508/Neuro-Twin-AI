import React, { useState } from 'react';
import { Leaf, FileCheck, CheckCircle2, Cpu } from 'lucide-react';
import EnergyCarbonChart from '../components/EnergyCarbonChart';
import WasteChart from '../components/WasteChart';
import { energyMixData, carbonTrendData, sustainabilityWasteData } from '../data/mockData';
import { downloadPdfReport } from '../utils/pdfExport';
import { buildMachineFleetBreakdown, getMachineKey, getMachineProfile } from '../utils/machineTelemetry';

export default function SustainabilityView({
  energyData = energyMixData,
  carbonTrends = carbonTrendData,
  wasteData = sustainabilityWasteData,
  nodes = [],
  selectedMachine = null,
  onSelectMachine
}) {
  const [downloadMsg, setDownloadMsg] = useState(null);
  const fleetBreakdown = buildMachineFleetBreakdown(nodes);
  const selectedKey = getMachineKey(selectedMachine);
  const selectedProfile = selectedMachine ? getMachineProfile(selectedMachine) : null;

  const handleDownloadEsgPdf = () => {
    const scopeName = selectedMachine
      ? `${selectedMachine.name} (${selectedMachine.machineId || selectedMachine.id})`
      : 'All Plant Machines (6 Active)';

    const filename = downloadPdfReport({
      filename: `ESG-Audit-${selectedMachine ? (selectedMachine.machineId || selectedMachine.id) : 'Plant'}`,
      reportId: 'ESG-2026-AUDIT',
      title: `ESG & Sustainability Audit Report${selectedMachine ? ` - ${selectedMachine.name}` : ''}`,
      subtitle: 'Scope 1 & 2 Decarbonization, Renewable Energy Mix & Scrap Circularity',
      date: new Date().toISOString().split('T')[0],
      machineName: scopeName,
      category: 'Sustainability',
      sections: [
        {
          heading: 'Energy Mix & Decarbonization Metrics',
          rows: energyData.map((e) => `- ${e.name}: ${e.value}%`)
        },
        {
          heading: 'Monthly CO2 Trajectory (tCO2e)',
          rows: carbonTrends.map((c) => `- ${c.month}: Actual ${c.actual} tCO2e vs Target ${c.target} tCO2e`)
        },
        {
          heading: 'Machine-Level Sustainability Breakdown',
          rows: fleetBreakdown.map((m) =>
            `${m.name} (${m.machineId}) | Power: ${m.powerKw} | Solar: ${m.solarPct}% | Recycled: ${m.recycledPct} | Est. CO2: ${m.co2Tonnes} tCO2e`
          )
        }
      ]
    });

    setDownloadMsg(`Downloaded ESG Audit PDF: ${filename}`);
    setTimeout(() => setDownloadMsg(null), 4000);
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1600px', margin: '0 auto' }}>

      {/* Banner */}
      <div className="glass-card-static" style={{
        padding: '22px 26px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '14px',
            backgroundColor: 'var(--soft-mint)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(167, 243, 208, 0.4)'
          }}>
            <Leaf size={22} color="#065F46" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>
                ESG & Sustainability Command Center {selectedMachine ? `— ${selectedMachine.name}` : ''}
              </h2>
              <span className="pastel-badge pastel-badge-mint">
                Scope 1 & 2 Decarbonized
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              MSME green industrial transition framework & automated carbon credit ledger
            </p>
          </div>
        </div>

        <button onClick={handleDownloadEsgPdf} className="btn-pastel-mint">
          <FileCheck size={16} /> Download ESG Audit Report (PDF)
        </button>
      </div>

      {downloadMsg && (
        <div style={{
          marginBottom: '18px',
          padding: '10px 14px',
          backgroundColor: '#DCFCE7',
          border: '1px solid #86EFAC',
          borderRadius: 'var(--radius-md)',
          color: '#166534',
          fontSize: '0.8rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <CheckCircle2 size={16} />
          <span>{downloadMsg}</span>
        </div>
      )}

      {/* Sustainability Highlight Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '18px',
        marginBottom: '24px'
      }}>
        <div className="glass-card-static" style={{ padding: '18px', backgroundColor: 'var(--soft-mint)', border: '1px solid rgba(167, 243, 208, 0.8)' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Carbon Rating</span>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#065F46', margin: '4px 0' }}>Grade A+</h3>
          <span style={{ fontSize: '0.74rem', color: '#15803D' }}>{selectedMachine ? selectedMachine.name : 'Top 2% MSME Green Rating'}</span>
        </div>

        <div className="glass-card-static" style={{ padding: '18px', backgroundColor: 'var(--light-sky)', border: '1px solid rgba(175, 203, 255, 0.8)' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Renewable Energy Mix</span>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1E3A8A', margin: '4px 0' }}>
            {selectedProfile ? `${selectedProfile.solarPct}% Solar` : '80% Solar/Biomass'}
          </h3>
          <span style={{ fontSize: '0.74rem', color: '#2563EB' }}>
            {selectedProfile ? `Power Load: ${selectedProfile.powerKwNum} kW` : 'Grid Draw -42% YoY'}
          </span>
        </div>

        <div className="glass-card-static" style={{ padding: '18px', backgroundColor: 'var(--secondary-lavender)', border: '1px solid rgba(216, 196, 248, 0.8)' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Scrap Circularity</span>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#5B21B6', margin: '4px 0' }}>
            {selectedProfile ? `${selectedProfile.recycledPct}% Recycled` : '93.4% Recycled'}
          </h3>
          <span style={{ fontSize: '0.74rem', color: '#6D28D9' }}>Zero Landfill Mandate</span>
        </div>

        <div className="glass-card-static" style={{ padding: '18px', backgroundColor: 'var(--pastel-peach)', border: '1px solid rgba(255, 229, 212, 0.9)' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Earned Carbon Offsets</span>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#9A3412', margin: '4px 0' }}>420 Credits</h3>
          <span style={{ fontSize: '0.74rem', color: '#C2410C' }}>Est. Value: $14,200</span>
        </div>
      </div>

      {/* Energy & Carbon Charts */}
      <EnergyCarbonChart energyData={energyData} carbonTrends={carbonTrends} />

      {/* Waste Analysis Chart */}
      <WasteChart data={wasteData} />

      {/* Per-Machine Energy & Carbon Breakdown */}
      {fleetBreakdown.length > 0 && (
        <div className="glass-card-static" style={{
          padding: '20px',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Cpu size={16} color="#16A34A" /> Sustainability & Energy by Machine Name
            </h3>
            {selectedMachine && onSelectMachine && (
              <button
                onClick={() => onSelectMachine(null)}
                style={{ padding: '4px 10px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)', background: '#FFF', fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer' }}
              >
                Show All Machines
              </button>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '12px' }}>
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
                    backgroundColor: isSelected ? '#ECFDF5' : 'var(--bg-main)',
                    border: isSelected ? '2px solid #16A34A' : '1px solid var(--border-subtle)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    {item.machineId} &bull; Power: <strong>{item.powerKw}</strong> &bull; Solar: <strong>{item.solarPct}%</strong> &bull; CO2: <strong>{item.co2Tonnes} t</strong>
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
