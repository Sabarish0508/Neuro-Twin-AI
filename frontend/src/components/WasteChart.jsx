import React from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Cell 
} from 'recharts';
import { RefreshCw, Trash2, DollarSign } from 'lucide-react';
import { sustainabilityWasteData } from '../data/mockData';

export default function WasteChart({ data = sustainabilityWasteData }) {
  const chartData = (data && Array.isArray(data) && data.length > 0) ? data : sustainabilityWasteData;
  const colors = ['#AFCBFF', '#D8C4F8', '#CFEFD6', '#FFE5D4'];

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
            backgroundColor: 'var(--soft-mint)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Trash2 size={20} color="#065F46" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-dark)' }}>
              Material Scrap & Circular Recovery
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Recycled scrap yields by raw material category
            </p>
          </div>
        </div>

        <span className="pastel-badge pastel-badge-mint">
          93.4% Circularity Index
        </span>
      </div>

      {/* Bar Chart */}
      <div style={{ width: '100%', height: '260px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="category" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '12px',
                border: '1px solid #E5E7EB',
                boxShadow: '0 10px 25px rgba(51, 65, 85, 0.08)',
                fontSize: '0.8rem'
              }}
            />
            <Bar dataKey="recylableKg" name="Recycled (kg)" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category Cost Savings Footer */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: '10px',
        marginTop: '16px',
        paddingTop: '14px',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        {chartData.map((item, idx) => (
          <div key={idx} style={{
            padding: '8px 10px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--bg-main)',
            border: '1px solid var(--border-subtle)',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{item.category}</p>
            <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#166534' }}>{item.costSaved}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
