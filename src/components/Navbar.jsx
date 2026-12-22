import React from 'react';
import { Search, Bell, Sliders, Calendar, Cpu } from 'lucide-react';

export default function Navbar({
  activeTab,
  onOpenSettings,
  onOpenNotifications,
  searchQuery,
  setSearchQuery,
  unreadCount,
  currentUser,
  onOpenLogin,
  nodes = [],
  selectedMachineId = null,
  onSelectMachineId
}) {
  const titleMap = {
    'dashboard': 'Executive Overview',
    'digital-twin': 'Digital Twin Topology',
    'wastedna': 'WasteDNA Scrap Analytics',
    'machines': 'Machine Fleet Telemetry',
    'reports': 'Intelligence & Compliance Reports',
    'sustainability': 'ESG & Sustainability Matrix',
    'ai-assistant': 'NeuroTwin GenAI Assistant'
  };

  return (
    <header style={{
      height: '64px',
      position: 'sticky',
      top: 0,
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-color)',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 30
    }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)' }}>
          {titleMap[activeTab] || 'NeuroTwin AI'}
        </h2>
        <span className="pastel-badge pastel-badge-blue">
          Live Telemetry
        </span>
      </div>

      {/* Global Search */}
      <div style={{
        position: 'relative',
        width: '300px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'var(--bg-main)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '6px 12px',
          gap: '8px'
        }}>
          <Search size={15} color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="Search machines, alerts or logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              border: 'none',
              outline: 'none',
              backgroundColor: 'transparent',
              fontSize: '0.82rem',
              color: 'var(--text-primary)',
              width: '100%'
            }}
          />
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {nodes.length > 0 && onSelectMachineId && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 10px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: selectedMachineId ? '#EEF2FF' : 'var(--bg-main)',
            border: selectedMachineId ? '1px solid #C7D2FE' : '1px solid var(--border-color)'
          }}>
            <Cpu size={13} color={selectedMachineId ? '#4338CA' : '#64748B'} />
            <select
              aria-label="Active machine filter"
              value={selectedMachineId || ''}
              onChange={(e) => onSelectMachineId(e.target.value || null)}
              style={{
                border: 'none',
                background: 'transparent',
                fontSize: '0.76rem',
                fontWeight: 600,
                color: selectedMachineId ? '#3730A3' : 'var(--text-dark)',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="">All Machines ({nodes.length})</option>
              {nodes.map((m) => {
                const key = m.machineId || m.id;
                return (
                  <option key={key} value={key}>
                    {m.name} ({key})
                  </option>
                );
              })}
            </select>
          </div>
        )}

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '5px 10px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--light-sky)',
          fontSize: '0.78rem',
          fontWeight: 600,
          color: '#1E40AF'
        }}>
          <Calendar size={13} />
          <span>Shift A</span>
        </div>

        {/* Notifications Bell */}
        <button 
          onClick={onOpenNotifications}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
            position: 'relative'
          }}
          title="Notification Center"
        >
          <Bell size={16} />
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#EF4444'
            }} />
          )}
        </button>

        {/* Settings */}
        <button 
          onClick={onOpenSettings}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-secondary)'
          }}
          title="Telemetry & AI Settings"
        >
          <Sliders size={16} />
        </button>

        {/* User Pill */}
        <div 
          onClick={onOpenLogin}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '3px 4px 3px 10px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--border-color)',
            cursor: 'pointer'
          }}
        >
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-dark)' }}>
            {currentUser?.name || 'Enterprise Jury'}
          </span>
          <div style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-pastel-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '0.78rem',
            color: '#1E3A8A'
          }}>
            {currentUser?.name ? currentUser.name.split(' ').map(n => n[0]).join('') : 'EJ'}
          </div>
        </div>
      </div>
    </header>
  );
}
