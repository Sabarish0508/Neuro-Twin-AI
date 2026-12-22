import React from 'react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from 'recharts';
import { Leaf, Sun } from 'lucide-react';
import { energyMixData, carbonTrendData } from '../data/mockData';

export default function EnergyCarbonChart({ energyData = energyMixData, carbonTrends = carbonTrendData }) {
  const displayEnergy = energyData && energyData.length > 0 ? energyData : energyMixData;
  const displayTrends = carbonTrends && carbonTrends.length > 0 ? carbonTrends : carbonTrendData;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px',
      marginBottom: '24px'
    }}>
      {/* Energy Mix Donut Chart */}
      <div className="glass-card-static" style={{
        padding: '22px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: 'var(--soft-mint)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Sun size={18} color="#065F46" />
            </div>
            <div>
              <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                Renewable Energy Source Mix
              </h4>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                Real-time kWh share across plant grid
              </p>
            </div>
          </div>
          <span className="pastel-badge pastel-badge-mint">100% Green Certified</span>
        </div>

        <div style={{ width: '100%', height: '180px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={displayEnergy}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={4}
                dataKey="value"
              >
                {displayEnergy.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="#FFFFFF" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '10px',
                  border: '1px solid #E5E7EB',
                  fontSize: '0.78rem'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '10px' }}>
          {displayEnergy.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.76rem' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color }} />
              <span style={{ color: 'var(--text-secondary)' }}>{item.name} ({item.value}%)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Carbon Reduction Trend Line Chart */}
      <div className="glass-card-static" style={{
        padding: '22px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: 'var(--light-sky)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Leaf size={18} color="#1D4ED8" />
            </div>
            <div>
              <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                CO2 Emission Reduction Trajectory
              </h4>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                Target vs Actual emissions (tCO2e / month)
              </p>
            </div>
          </div>
          <span className="pastel-badge pastel-badge-blue">Grade A+ ESG</span>
        </div>

        <div style={{ width: '100%', height: '180px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={displayTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} domain={[15, 26]} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '10px',
                  border: '1px solid #E5E7EB',
                  fontSize: '0.78rem'
                }}
              />
              <Line type="monotone" dataKey="target" name="ESG Target" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="actual" name="Actual CO2" stroke="#2563EB" strokeWidth={3} dot={{ r: 4, fill: '#2563EB' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
          <span>Net Carbon Offsets: <strong>-14.2% YoY</strong></span>
          <span>Target Alignment: <strong>108% Compliance</strong></span>
        </div>
      </div>
    </div>
  );
}
