import React from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { Layers, TrendingUp } from 'lucide-react';

export default function ProductionChart({ data }) {
  return (
    <div className="glass-card-static" style={{
      padding: '24px',
      backgroundColor: '#FFFFFF',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-color)',
      marginBottom: '24px'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            backgroundColor: 'var(--light-sky)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Layers size={20} color="#1D4ED8" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-dark)' }}>
              Production Output vs AI Forecast
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Hourly units produced against target & neural network prediction
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <span className="pastel-badge pastel-badge-blue">Actual Output</span>
          <span className="pastel-badge pastel-badge-lavender">AI Forecast</span>
        </div>
      </div>

      {/* Chart */}
      <div style={{ width: '100%', height: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="pastelBlueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#AFCBFF" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#AFCBFF" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="pastelLavenderGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D8C4F8" stopOpacity={0.6}/>
                <stop offset="95%" stopColor="#D8C4F8" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis 
              dataKey="hour" 
              stroke="#94A3B8" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
            />
            <YAxis 
              stroke="#94A3B8" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '12px',
                border: '1px solid #E5E7EB',
                boxShadow: '0 10px 25px rgba(51, 65, 85, 0.08)',
                fontSize: '0.8rem',
                color: '#334155'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="actual" 
              name="Actual Units" 
              stroke="#2563EB" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#pastelBlueGrad)" 
            />
            <Area 
              type="monotone" 
              dataKey="forecast" 
              name="AI Prediction" 
              stroke="#7C3AED" 
              strokeWidth={2} 
              strokeDasharray="4 4" 
              fillOpacity={1} 
              fill="url(#pastelLavenderGrad)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
