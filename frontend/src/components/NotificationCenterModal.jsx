import React from 'react';
import { X, Bell, Check, AlertTriangle, Info, ShieldAlert } from 'lucide-react';

export default function NotificationCenterModal({ isOpen, onClose, notifications, onMarkAllRead, onMarkRead }) {
  if (!isOpen) return null;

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
        maxWidth: '540px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: '24px',
        boxShadow: 'var(--shadow-xl)',
        maxHeight: '80vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bell size={20} color="#2563EB" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-dark)' }}>
              Plant Notification Center
            </h3>
          </div>
          <button onClick={onClose} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
            <X size={18} />
          </button>
        </div>

        {/* Action Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            {notifications.filter(n => !n.read).length} Unread Alerts
          </span>
          <button 
            onClick={onMarkAllRead}
            style={{ border: 'none', background: 'none', color: '#2563EB', fontSize: '0.76rem', fontWeight: 600, cursor: 'pointer' }}
          >
            Mark All as Read
          </button>
        </div>

        {/* Notifications List */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {notifications.map((notif) => (
            <div 
              key={notif.id}
              onClick={() => onMarkRead(notif.id)}
              style={{
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: notif.read ? 'var(--bg-main)' : 'var(--light-sky)',
                border: '1px solid var(--border-color)',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                  {notif.title}
                </span>
                <span className={`pastel-badge ${
                  notif.severity === 'High' ? 'pastel-badge-red' :
                  notif.severity === 'Medium' ? 'pastel-badge-amber' : 'pastel-badge-blue'
                }`}>
                  {notif.severity || 'Info'}
                </span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '0 0 6px 0' }}>
                {notif.message}
              </p>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {notif.timestamp || 'Just now'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
