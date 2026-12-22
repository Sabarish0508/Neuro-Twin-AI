import React, { useState } from 'react';
import { Download, Sparkles, CheckCircle2, Eye, X, Cpu, FileCheck } from 'lucide-react';
import { downloadPdfReport } from '../utils/pdfExport';
import { buildMachineFleetBreakdown, getMachineKey, getMachineProfile } from '../utils/machineTelemetry';

export default function ReportsView({
  reports = [],
  onAddReport,
  nodes = [],
  selectedMachine = null,
  kpis = {},
  wasteData = {}
}) {
  const [selectedReport, setSelectedReport] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // New report modal form state
  const [targetMachineKey, setTargetMachineKey] = useState('');
  const [reportCategory, setReportCategory] = useState('Executive');
  const [customNotes, setCustomNotes] = useState('');
  const [includeSections, setIncludeSections] = useState({
    telemetry: true,
    vibrationThermal: true,
    wasteScrap: true,
    energyCarbon: true,
    maintenance: true
  });

  const openGenerateModal = () => {
    setTargetMachineKey(selectedMachine ? getMachineKey(selectedMachine) : 'ALL');
    setReportCategory('Executive');
    setCustomNotes('');
    setIsModalOpen(true);
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const buildReportSections = (machineObj, sectionsCfg, notes) => {
    const sections = [];

    if (!machineObj) {
      const fleet = buildMachineFleetBreakdown(nodes);
      if (sectionsCfg.telemetry) {
        sections.push({
          heading: 'Plant-Wide Telemetry Summary',
          rows: [
            `Factory Health: ${kpis.factoryHealth || '94.8%'}   |   Daily Output: ${kpis.production || '14,850'} units`,
            `Waste Score: ${wasteData.wasteScore || kpis.wasteScore || '2.1%'}   |   Energy Mix: ${kpis.energyUsage || '80% Renewable'}`
          ]
        });
      }
      sections.push({
        heading: 'Individual Machine Fleet Breakdown',
        rows: fleet.map((m) =>
          `${m.name} (${m.machineId}) | Status: ${m.status} | Health: ${m.health}% | Vib: ${m.vibration} | Temp: ${m.temp} | OEE: ${m.oee}% | Power: ${m.powerKw} | Next Service: ${m.nextMaintenance}`
        )
      });
    } else {
      const profile = getMachineProfile(machineObj);
      if (sectionsCfg.telemetry) {
        sections.push({
          heading: `Machine Overview: ${machineObj.name} (${machineObj.machineId || machineObj.id})`,
          rows: [
            `Type: ${machineObj.type || 'Manufacturing Unit'}   |   Status: ${machineObj.status}   |   Operator: ${machineObj.operator || 'Shift A Operator'}`,
            `Health Score: ${machineObj.health ?? machineObj.healthScore ?? 95}%   |   OEE: ${machineObj.oee ?? 92}%   |   Load: ${machineObj.load || '82%'}`
          ]
        });
      }
      if (sectionsCfg.vibrationThermal) {
        sections.push({
          heading: 'Vibration & Thermal Diagnostics',
          rows: [
            `Vibration Peak: ${machineObj.vibration}   |   Operating Temperature: ${machineObj.temp}`,
            `Power Draw: ${machineObj.powerKw || `${profile.powerKwNum} kW`}   |   Solar Share: ${profile.solarPct}%`
          ]
        });
      }
      if (sectionsCfg.wasteScrap) {
        sections.push({
          heading: 'WasteDNA & Material Scrap Analysis',
          rows: [
            `Machine Waste Score: ${profile.wastePct}%   |   Recycled Rate: ${profile.recycledPct}%   |   Weekly Recovery: ${profile.weeklySavings}`,
            ...profile.scrapCauses.map((c) => `- ${c.cause}: ${c.scrapKg} kg (${c.percentage}%), Cost Impact: ${c.cost}`)
          ]
        });
      }
      if (sectionsCfg.energyCarbon) {
        sections.push({
          heading: 'Energy & Carbon Footprint',
          rows: [
            `Power Consumption: ${profile.powerKwNum} kW   |   Renewable Solar Mix: ${profile.solarPct}%`,
            `Estimated Monthly CO2 Share: ${(18.4 * (profile.powerKwNum / 147.9)).toFixed(2)} tCO2e`
          ]
        });
      }
      if (sectionsCfg.maintenance) {
        sections.push({
          heading: 'Maintenance & Service Status',
          rows: [
            `Next Scheduled Inspection: ${machineObj.nextMaintenance || machineObj.lastMaintenance || 'Scheduled'}`,
            `Recommended Action: ${machineObj.status === 'Optimal' ? 'Continue standard predictive monitoring.' : 'Prioritize spindle/thermal inspection and schedule preventive service.'}`
          ]
        });
      }
    }

    if (notes && notes.trim()) {
      sections.push({
        heading: 'Operator Audit Notes',
        body: notes.trim()
      });
    }

    return sections;
  };

  const handleCreateReport = (e) => {
    e.preventDefault();
    const machineObj = targetMachineKey === 'ALL'
      ? null
      : nodes.find((m) => getMachineKey(m) === targetMachineKey) || null;

    const machineName = machineObj
      ? `${machineObj.name} (${machineObj.machineId || machineObj.id})`
      : 'All Plant Machines (6 Active)';
    const dateStr = new Date().toISOString().split('T')[0];
    const nextNum = 801 + reports.length;
    const reportId = `REP-2026-0${nextNum}`;
    const sections = buildReportSections(machineObj, includeSections, customNotes);

    const summaryText = machineObj
      ? `Audit for ${machineName}: Status ${machineObj.status}, Health ${machineObj.health ?? machineObj.healthScore ?? 95}%, Vibration ${machineObj.vibration}, Temperature ${machineObj.temp}, Next Maintenance: ${machineObj.nextMaintenance || 'Scheduled'}.`
      : `Comprehensive audit across ${nodes.length || 6} plant machines. Factory Health ${kpis.factoryHealth || '94.8%'}, Output ${kpis.production || '14,850'} units, Waste ${wasteData.wasteScore || '2.1%'}.`;

    const newReport = {
      id: reportId,
      title: machineObj
        ? `${machineObj.name} — ${reportCategory} Report`
        : `All Plant Machines — ${reportCategory} Audit`,
      machineName,
      machineId: machineObj ? (machineObj.machineId || machineObj.id) : 'ALL',
      date: dateStr,
      category: reportCategory,
      size: `${Math.max(1.4, (sections.length * 0.6)).toFixed(1)} MB`,
      status: 'Generated',
      summary: summaryText,
      sections
    };

    if (onAddReport) {
      onAddReport(newReport);
    }
    setFilterCategory('All');
    setSelectedReport(newReport);
    setIsModalOpen(false);
    showToast(`Generated ${reportId} for ${machineName} and added to All reports.`);
  };

  const handleDownloadPdf = (report) => {
    const sections = report.sections && report.sections.length > 0
      ? report.sections
      : [
          {
            heading: 'Executive Summary',
            body: report.summary || `Report ${report.id} covering ${report.machineName || 'All Plant Machines'}.`
          }
        ];

    const filename = downloadPdfReport({
      filename: `${report.id}-${report.machineId || 'plant'}`,
      reportId: report.id,
      title: report.title,
      subtitle: 'NeuroTwin Industry 5.0 Automated Compliance & Telemetry Export',
      date: report.date,
      machineName: report.machineName || 'All Plant Machines',
      category: report.category,
      sections
    });
    showToast(`Downloaded PDF: ${filename}`);
  };

  const filteredReports = filterCategory === 'All'
    ? reports
    : reports.filter((r) => r.category === filterCategory);

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1400px', margin: '0 auto' }}>

      {/* Title Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-dark)' }}>
            Plant Intelligence & Compliance Reports
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Automated Industry 5.0 machine audits, sustainability reports, and downloadable PDF exports
          </p>
        </div>

        <button
          onClick={openGenerateModal}
          className="btn-pastel-primary"
          style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Sparkles size={16} />
          <span>Generate New Report</span>
        </button>
      </div>

      {toastMessage && (
        <div style={{
          marginBottom: '16px',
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
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {['All', 'Production', 'Sustainability', 'Maintenance', 'Executive'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              border: filterCategory === cat ? '1px solid #2563EB' : '1px solid var(--border-color)',
              backgroundColor: filterCategory === cat ? '#EFF6FF' : '#FFFFFF',
              color: filterCategory === cat ? '#1D4ED8' : 'var(--text-primary)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {cat} {cat === 'All' ? `(${reports.length})` : ''}
          </button>
        ))}
      </div>

      {/* Reports Table & Preview Split */}
      <div style={{ display: 'grid', gridTemplateColumns: selectedReport ? '7fr 5fr' : '1fr', gap: '24px' }}>
        {/* Table Container */}
        <div className="glass-card-static" style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '12px 18px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Report ID</th>
                <th style={{ padding: '12px 18px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Title</th>
                <th style={{ padding: '12px 18px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Machine</th>
                <th style={{ padding: '12px 18px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Category</th>
                <th style={{ padding: '12px 18px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Date</th>
                <th style={{ padding: '12px 18px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((r) => (
                <tr key={r.id} style={{ borderBottom: '1px solid var(--border-subtle)', backgroundColor: selectedReport?.id === r.id ? '#F0F9FF' : '#FFFFFF' }}>
                  <td style={{ padding: '14px 18px', fontSize: '0.82rem', fontWeight: 700, color: '#1E3A8A' }}>{r.id}</td>
                  <td style={{ padding: '14px 18px', fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-dark)' }}>{r.title}</td>
                  <td style={{ padding: '14px 18px', fontSize: '0.78rem', color: 'var(--text-dark)', fontWeight: 500 }}>
                    {r.machineName || 'All Plant Machines'}
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <span className="pastel-badge pastel-badge-blue">{r.category}</span>
                  </td>
                  <td style={{ padding: '14px 18px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{r.date}</td>
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => setSelectedReport(r)}
                        style={{ padding: '4px 8px', border: '1px solid var(--border-color)', borderRadius: '6px', background: '#FFF', cursor: 'pointer' }}
                        title="View Report"
                      >
                        <Eye size={14} color="#2563EB" />
                      </button>
                      <button
                        onClick={() => handleDownloadPdf(r)}
                        style={{ padding: '4px 8px', border: '1px solid var(--border-color)', borderRadius: '6px', background: '#FFF', cursor: 'pointer' }}
                        title="Download PDF"
                      >
                        <Download size={14} color="#16A34A" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Report Preview Drawer */}
        {selectedReport && (
          <div className="glass-card-static" style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-dark)' }}>Report Inspector</h3>
              <button onClick={() => setSelectedReport(null)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontWeight: 600 }}>Close</button>
            </div>

            <div style={{ padding: '16px', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>{selectedReport.title}</h4>
              <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: '0 0 4px 0' }}>
                Machine: <strong>{selectedReport.machineName || 'All Plant Machines'}</strong>
              </p>
              <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: 0 }}>
                Generated on {selectedReport.date} | Size: {selectedReport.size}
              </p>
            </div>

            <div style={{ padding: '14px', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px', maxHeight: '260px', overflowY: 'auto' }}>
              <strong>Executive Summary:</strong><br />
              {selectedReport.summary || 'All active factory cells audited with telemetry, waste, energy, and predictive maintenance metrics.'}
              {Array.isArray(selectedReport.sections) && selectedReport.sections.map((sec, idx) => (
                <div key={idx} style={{ marginTop: '10px' }}>
                  <strong style={{ color: 'var(--text-dark)' }}>{sec.heading}</strong>
                  {Array.isArray(sec.rows) ? sec.rows.map((row, rIdx) => (
                    <div key={rIdx} style={{ fontSize: '0.74rem' }}>{row}</div>
                  )) : (
                    <div style={{ fontSize: '0.74rem' }}>{sec.body}</div>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => handleDownloadPdf(selectedReport)}
              className="btn-pastel-primary"
              style={{ width: '100%', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              <FileCheck size={16} />
              <span>Export PDF Document</span>
            </button>
          </div>
        )}
      </div>

      {/* Generate New Report Modal (Asks Machine Details) */}
      {isModalOpen && (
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
          zIndex: 100,
          padding: '20px'
        }}>
          <form
            onSubmit={handleCreateReport}
            className="glass-card-static"
            style={{
              width: '100%',
              maxWidth: '540px',
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              padding: '24px',
              boxShadow: 'var(--shadow-xl)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Cpu size={18} color="#2563EB" />
                <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-dark)' }}>
                  Generate Machine Telemetry Report
                </h3>
              </div>
              <button type="button" onClick={() => setIsModalOpen(false)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
                  Select Target Machine
                </label>
                <select
                  value={targetMachineKey}
                  onChange={(e) => setTargetMachineKey(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '9px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.82rem',
                    backgroundColor: 'var(--bg-main)'
                  }}
                >
                  <option value="ALL">All Plant Machines ({nodes.length || 6} Active)</option>
                  {nodes.map((m) => {
                    const key = getMachineKey(m);
                    return (
                      <option key={key} value={key}>
                        {m.name} ({key}) — {m.status}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
                  Report Category
                </label>
                <select
                  value={reportCategory}
                  onChange={(e) => setReportCategory(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '9px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.82rem',
                    backgroundColor: 'var(--bg-main)'
                  }}
                >
                  <option value="Executive">Executive</option>
                  <option value="Production">Production</option>
                  <option value="Sustainability">Sustainability</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
                  Machine Details to Include
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.78rem' }}>
                  {[
                    ['telemetry', 'Health Score & OEE'],
                    ['vibrationThermal', 'Vibration & Thermal'],
                    ['wasteScrap', 'WasteDNA & Scrap'],
                    ['energyCarbon', 'Energy & CO2 Impact'],
                    ['maintenance', 'Maintenance Schedule']
                  ].map(([key, label]) => (
                    <label key={key} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={includeSections[key]}
                        onChange={(e) => setIncludeSections({ ...includeSections, [key]: e.target.checked })}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '6px' }}>
                  Operator Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Enter shift observations, spindle checks, or compliance notes..."
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    fontSize: '0.8rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                style={{ padding: '8px 16px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', background: '#FFF', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}
              >
                Cancel
              </button>
              <button type="submit" className="btn-pastel-primary" style={{ padding: '8px 18px' }}>
                Generate & Add to All Reports
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
