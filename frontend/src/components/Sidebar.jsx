import React from 'react';
import { 
  LayoutDashboard, 
  Cpu, 
  Recycle, 
  Server, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight,
  BrainCircuit,
  FileText,
  Leaf,
  LogOut
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, collapsed, setCollapsed, onLogout, currentUser }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'digital-twin', label: 'Digital Twin', icon: Cpu, badge: 'Live' },
    { id: 'wastedna', label: 'WasteDNA', icon: Recycle, badge: 'Scrap' },
    { id: 'machines', label: 'Machines', icon: Server, badge: '6 Active' },
    { id: 'reports', label: 'Reports', icon: FileText, badge: 'PDF' },
    { id: 'sustainability', label: 'Sustainability', icon: Leaf, badge: 'ESG' },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Sparkles, badge: 'GenAI' },
  ];

  return (
    <aside 
      style={{
        width: collapsed ? '76px' : '240px',
        height: '100vh',
        position: 'sticky',
        top: 0,
        backgroundColor: '#FFFFFF',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        justify: 'space-between',
        transition: 'width var(--transition-normal)',
        zIndex: 40,
        boxShadow: 'var(--shadow-sm)'
      }}
    >
      <div>
        {/* Logo & Header */}
        <div style={{
          padding: collapsed ? '18px 10px' : '20px 18px',
          display: 'flex',
          alignItems: 'center',
          justify: collapsed ? 'center' : 'space-between',
          borderBottom: '1px solid var(--border-subtle)'
        }}>
          {!collapsed ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, var(--primary-pastel-blue), var(--secondary-lavender))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(175, 203, 255, 0.4)'
              }}>
                <BrainCircuit size={20} color="#1E3A8A" />
              </div>
              <div>
                <h1 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-dark)', letterSpacing: '-0.02em' }}>
                  NeuroTwin <span style={{ color: '#2563EB', fontWeight: 700 }}>AI</span>
                </h1>
              </div>
            </div>
          ) : (
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--primary-pastel-blue), var(--secondary-lavender))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <BrainCircuit size={20} color="#1E3A8A" />
            </div>
          )}

          <button 
            onClick={() => setCollapsed(!collapsed)}
            style={{
              width: '26px',
              height: '26px',
              borderRadius: '50%',
              border: '1px solid var(--border-color)',
              backgroundColor: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-secondary)'
            }}
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* Menu Items */}
        <nav style={{ padding: collapsed ? '16px 8px' : '16px 12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justify: collapsed ? 'center' : 'space-between',
                    width: '100%',
                    padding: collapsed ? '10px' : '10px 12px',
                    borderRadius: 'var(--radius-md)',
                    border: 'none',
                    backgroundColor: isActive ? 'var(--light-sky)' : 'transparent',
                    color: isActive ? '#1D4ED8' : 'var(--text-primary)',
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      padding: '5px',
                      borderRadius: '8px',
                      backgroundColor: isActive ? 'var(--primary-pastel-blue)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon size={18} color={isActive ? '#1E3A8A' : '#64748B'} />
                    </div>
                    {!collapsed && <span>{item.label}</span>}
                  </div>

                  {!collapsed && item.badge && (
                    <span className={`pastel-badge ${
                      item.id === 'ai-assistant' ? 'pastel-badge-lavender' :
                      item.id === 'wastedna' ? 'pastel-badge-mint' :
                      item.id === 'sustainability' ? 'pastel-badge-mint' : 'pastel-badge-blue'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Footer Profile & Logout */}
      <div style={{ padding: collapsed ? '10px' : '14px', borderTop: '1px solid var(--border-subtle)' }}>
        {!collapsed ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '32px',
                height: '32px',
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
              <div style={{ overflow: 'hidden' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dark)', display: 'block', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {currentUser?.name || 'Enterprise Jury'}
                </span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block' }}>
                  {currentUser?.dept || 'Operations'}
                </span>
              </div>
            </div>
            <button 
              onClick={onLogout}
              style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button 
            onClick={onLogout}
            style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', justifyContent: 'center' }}
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        )}
      </div>
    </aside>
  );
}
