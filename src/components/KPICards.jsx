import React from 'react';
import { 
  Activity, 
  Layers, 
  Recycle, 
  Server, 
  Sun, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

export default function KPICards({ kpis }) {
  const cards = [
    {
      id: 'health',
      title: 'Factory Health',
      value: kpis.factoryHealth,
      trend: kpis.healthTrend,
      icon: Activity,
      bgColor: 'var(--soft-mint)',
      borderColor: 'rgba(167, 243, 208, 0.8)',
      iconColor: '#065F46',
      badgeClass: 'pastel-badge-mint'
    },
    {
      id: 'production',
      title: 'Production Output',
      value: kpis.production,
      trend: kpis.productionGoal,
      icon: Layers,
      bgColor: 'var(--light-sky)',
      borderColor: 'rgba(175, 203, 255, 0.8)',
      iconColor: '#1D4ED8',
      badgeClass: 'pastel-badge-blue'
    },
    {
      id: 'waste',
      title: 'Waste Score',
      value: kpis.wasteScore,
      trend: kpis.wasteTrend,
      icon: Recycle,
      bgColor: 'var(--secondary-lavender)',
      borderColor: 'rgba(216, 196, 248, 0.8)',
      iconColor: '#5B21B6',
      badgeClass: 'pastel-badge-lavender'
    },
    {
      id: 'machines',
      title: 'Machine Health',
      value: kpis.machineHealth,
      trend: kpis.machineStatus,
      icon: Server,
      bgColor: 'var(--pastel-peach)',
      borderColor: 'rgba(255, 229, 212, 0.9)',
      iconColor: '#C2410C',
      badgeClass: 'pastel-badge-peach'
    },
    {
      id: 'energy',
      title: 'Energy Usage',
      value: kpis.energyUsage,
      trend: kpis.energyDetail,
      icon: Sun,
      bgColor: 'var(--soft-aqua)',
      borderColor: 'rgba(221, 246, 245, 0.9)',
      iconColor: '#0F766E',
      badgeClass: 'pastel-badge-aqua'
    },
    {
      id: 'ai',
      title: 'AI Recommendations',
      value: kpis.aiStatus,
      trend: kpis.aiAction,
      icon: Sparkles,
      bgColor: 'var(--pastel-violet)',
      borderColor: 'rgba(226, 212, 248, 0.9)',
      iconColor: '#6D28D9',
      badgeClass: 'pastel-badge-lavender'
    }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
      gap: '16px',
      marginBottom: '24px'
    }}>
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div 
            key={card.id}
            className="glass-card"
            style={{
              padding: '16px 18px',
              backgroundColor: card.bgColor,
              border: `1px solid ${card.borderColor}`
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                {card.title}
              </span>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <Icon size={16} color={card.iconColor} />
              </div>
            </div>

            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '4px', letterSpacing: '-0.02em' }}>
              {card.value}
            </h3>

            <span className={`pastel-badge ${card.badgeClass}`}>
              <ArrowUpRight size={10} /> {card.trend}
            </span>
          </div>
        );
      })}
    </div>
  );
}
