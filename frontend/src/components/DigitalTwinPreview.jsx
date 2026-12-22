import React, { useState } from 'react';
import { 
  Cpu, 
  Activity, 
  Thermometer, 
  Zap, 
  Radio, 
  Maximize2, 
  Info,
  CheckCircle2,
  AlertTriangle,
  X
} from 'lucide-react';

export default function DigitalTwinPreview({ nodes, onOpenFullStudio }) {
  const [selectedNode, setSelectedNode] = useState(nodes[0]);

  return (
    <div className="glass-card-static" style={{
      padding: '24px',
      backgroundColor: '#FFFFFF',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-color)',
      marginBottom: '24px'
    }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            backgroundColor: 'var(--light-sky)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(175, 203, 255, 0.4)'
          }}>
            <Cpu size={20} color="#1D4ED8" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                Digital Twin Live Schematic
              </h3>
              <span className="pastel-badge pastel-badge-blue">
                <Radio size={12} className="pulse-glow" /> 6 Active Sensors
              </span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Interactive 2D/3D floorplan telemetry and cell node inspection
            </p>
          </div>
        </div>

        {onOpenFullStudio && (
          <button 
            onClick={onOpenFullStudio}
            className="btn-pastel-ghost"
            style={{ fontSize: '0.8rem' }}
          >
            <Maximize2 size={14} />
            <span>Expand Studio View</span>
          </button>
        )}
      </div>

      {/* Main Visual Floor Canvas & Side Detail Panel */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '20px',
        alignItems: 'stretch'
      }}>
        {/* Interactive Floorplan Canvas */}
        <div style={{
          position: 'relative',
          height: '340px',
          backgroundColor: '#F8FAFC',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
          overflow: 'hidden',
          padding: '20px',
          backgroundImage: 'radial-gradient(#E2E8F0 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}>
          {/* Legend Banner */}
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            display: 'flex',
            gap: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            padding: '6px 12px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.72rem',
            fontWeight: 600
          }}>
            <span style={{ color: '#166534', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22C55E' }} /> Optimal
            </span>
            <span style={{ color: '#B45309', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#F59E0B' }} /> Attention
            </span>
          </div>

          {/* SVG Connection Lines depicting conveyor tracks */}
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            <line x1="18%" y1="35%" x2="38%" y2="35%" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 4" />
            <line x1="38%" y1="35%" x2="58%" y2="35%" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 4" />
            <line x1="58%" y1="35%" x2="78%" y2="35%" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 4" />
            <line x1="38%" y1="35%" x2="38%" y2="70%" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 4" />
            <line x1="58%" y1="35%" x2="68%" y2="70%" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 4" />
          </svg>

          {/* Machine Nodes rendered on canvas */}
          {nodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            const isAttention = node.status === 'Attention';

            return (
              <button
                key={node.id}
                onClick={() => setSelectedNode(node)}
                style={{
                  position: 'absolute',
                  left: `${node.coordinates.x}%`,
                  top: `${node.coordinates.y}%`,
                  transform: 'translate(-50%, -50%)',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: isSelected 
                    ? 'var(--primary-pastel-blue)' 
                    : isAttention ? 'var(--pastel-peach)' : '#FFFFFF',
                  border: isSelected 
                    ? '2px solid #2563EB' 
                    : isAttention ? '1px solid #F97316' : '1px solid var(--border-color)',
                  boxShadow: isSelected ? '0 8px 20px rgba(37, 99, 235, 0.25)' : 'var(--shadow-sm)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all var(--transition-normal)',
                  zIndex: isSelected ? 10 : 2
                }}
              >
                <div style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: isAttention ? '#F59E0B' : '#22C55E'
                }} className={isAttention ? "pulse-glow" : ""} />

                <div style={{ textAlign: 'left' }}>
                  <p style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: isSelected ? '#1E3A8A' : 'var(--text-dark)',
                    whiteSpace: 'nowrap'
                  }}>
                    {node.name.split(' ')[0]} {node.name.split(' ')[1] || ''}
                  </p>
                  <p style={{
                    fontSize: '0.68rem',
                    color: isSelected ? '#1E40AF' : 'var(--text-secondary)'
                  }}>
                    Health: {node.health}%
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Node Telemetry Inspector */}
        <div style={{
          backgroundColor: 'var(--bg-main)',
          borderRadius: 'var(--radius-md)',
          padding: '18px',
          border: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          justify: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span className={`pastel-badge ${selectedNode.status === 'Attention' ? 'pastel-badge-peach' : 'pastel-badge-mint'}`}>
                {selectedNode.status === 'Attention' ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                {selectedNode.status}
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Node: {selectedNode.id}
              </span>
            </div>

            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>
              {selectedNode.name}
            </h4>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Type: {selectedNode.type} • {selectedNode.operator}
            </p>

            {/* Live Metrics Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{
                display: 'flex',
                justify: 'space-between',
                padding: '8px 12px',
                backgroundColor: '#FFFFFF',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)'
              }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Thermometer size={14} color="#EF4444" /> Temperature
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                  {selectedNode.temp}
                </span>
              </div>

              <div style={{
                display: 'flex',
                justify: 'space-between',
                padding: '8px 12px',
                backgroundColor: '#FFFFFF',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)'
              }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Activity size={14} color="#6366F1" /> Vibration Spectrum
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                  {selectedNode.vibration}
                </span>
              </div>

              <div style={{
                display: 'flex',
                justify: 'space-between',
                padding: '8px 12px',
                backgroundColor: '#FFFFFF',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)'
              }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Zap size={14} color="#F59E0B" /> Power Draw
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                  {selectedNode.powerKw}
                </span>
              </div>
            </div>
          </div>

          <div style={{
            marginTop: '16px',
            paddingTop: '12px',
            borderTop: '1px solid var(--border-color)',
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
            display: 'flex',
            justify: 'space-between'
          }}>
            <span>Last Maintenance:</span>
            <span style={{ fontWeight: 600, color: 'var(--text-dark)' }}>{selectedNode.lastMaintenance}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
