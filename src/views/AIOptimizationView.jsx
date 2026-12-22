import React, { useState } from 'react';
import { 
  Sparkles, 
  Sliders, 
  TrendingUp, 
  Leaf, 
  DollarSign, 
  Layers, 
  CheckCircle2,
  RefreshCw,
  Zap,
  Award
} from 'lucide-react';

export default function AIOptimizationView() {
  // Interactive Simulation Sliders
  const [lineSpeed, setLineSpeed] = useState(105); // 80% to 130%
  const [rawMaterialQuality, setRawMaterialQuality] = useState(94); // 70% to 100%
  const [solarAllocation, setSolarAllocation] = useState(65); // 20% to 100%
  const [preheatShift, setPreheatShift] = useState(2.5); // 0 to 5 hours

  // Dynamic calculations based on sliders
  const calculatedOutput = Math.round(14850 * (lineSpeed / 100));
  const calculatedWaste = Number((2.1 * (100 / rawMaterialQuality) * (lineSpeed / 100)).toFixed(2));
  const calculatedCarbon = Number((18.4 * (1 - (solarAllocation * 0.0035)) - (preheatShift * 0.4)).toFixed(1));
  const netDailyProfit = Math.round(14850 * 3.8 * (lineSpeed / 100) * (rawMaterialQuality / 90) + (solarAllocation * 18));
  const calculatedHealth = Math.min(99.4, Number((94.8 - ((lineSpeed - 100) * 0.15) + ((rawMaterialQuality - 90) * 0.2)).toFixed(1)));

  const handleReset = () => {
    setLineSpeed(105);
    setRawMaterialQuality(94);
    setSolarAllocation(65);
    setPreheatShift(2.5);
  };

  return (
    <div style={{ padding: '24px 28px', maxWidth: '1600px', margin: '0 auto' }}>
      
      {/* Header Banner */}
      <div className="glass-card-static" style={{
        padding: '22px 26px',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '14px',
            backgroundColor: 'var(--secondary-lavender)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(216, 196, 248, 0.4)'
          }}>
            <Sparkles size={22} color="#5B21B6" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>
                Generative AI What-If Scenario Simulator
              </h2>
              <span className="pastel-badge pastel-badge-lavender">
                Interactive Prescriptive AI
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Adjust operational variables to evaluate real-time profitability, carbon footprint, and machine longevity
            </p>
          </div>
        </div>

        <button 
          onClick={handleReset}
          className="btn-pastel-ghost"
        >
          <RefreshCw size={14} /> Reset Defaults
        </button>
      </div>

      {/* Main Grid: Sliders Controls + Real-Time Simulation Results */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '5fr 7fr',
        gap: '24px'
      }}>
        
        {/* Left Column: Interactive Controls */}
        <div className="glass-card-static" style={{
          padding: '24px',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)'
        }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sliders size={18} color="#2563EB" /> Simulation Controls
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            
            {/* Slider 1: Line Speed % */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                  Assembly Line Speed
                </label>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#2563EB' }}>
                  {lineSpeed}% Target Speed
                </span>
              </div>
              <input 
                type="range" 
                min="80" 
                max="130" 
                value={lineSpeed} 
                onChange={(e) => setLineSpeed(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#2563EB', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                <span>80% Eco-mode</span>
                <span>100% Standard</span>
                <span>130% High Output</span>
              </div>
            </div>

            {/* Slider 2: Raw Material Quality Index */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                  Raw Material Purity Grade
                </label>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#16A34A' }}>
                  {rawMaterialQuality}% Purity
                </span>
              </div>
              <input 
                type="range" 
                min="70" 
                max="100" 
                value={rawMaterialQuality} 
                onChange={(e) => setRawMaterialQuality(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#16A34A', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                <span>70% Commercial</span>
                <span>90% Premium</span>
                <span>100% Aerospace Grade</span>
              </div>
            </div>

            {/* Slider 3: Solar & Green Grid Allocation */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                  Rooftop Solar Integration
                </label>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#7C3AED' }}>
                  {solarAllocation}% Solar Mix
                </span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="100" 
                value={solarAllocation} 
                onChange={(e) => setSolarAllocation(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#7C3AED', cursor: 'pointer' }}
              />
            </div>

            {/* Slider 4: Thermal Preheat Shift Hours */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-dark)' }}>
                  Thermal Preheat Window Shift
                </label>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#C2410C' }}>
                  +{preheatShift} Hours
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="5" 
                step="0.5"
                value={preheatShift} 
                onChange={(e) => setPreheatShift(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#C2410C', cursor: 'pointer' }}
              />
            </div>

          </div>
        </div>

        {/* Right Column: Dynamic Projected Impact Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            
            {/* Output Metric */}
            <div className="glass-card-static" style={{ padding: '20px', backgroundColor: 'var(--light-sky)', border: '1px solid rgba(175, 203, 255, 0.8)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Simulated Daily Output</span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1E3A8A', margin: '4px 0' }}>
                {calculatedOutput.toLocaleString()} units
              </h3>
              <span style={{ fontSize: '0.74rem', color: '#2563EB', fontWeight: 600 }}>
                {lineSpeed >= 100 ? `+${lineSpeed - 100}% Above Baseline` : `${lineSpeed - 100}% Eco Pace`}
              </span>
            </div>

            {/* Daily Profit Metric */}
            <div className="glass-card-static" style={{ padding: '20px', backgroundColor: 'var(--pastel-peach)', border: '1px solid rgba(255, 229, 212, 0.9)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Projected Daily Gross Revenue</span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#9A3412', margin: '4px 0' }}>
                ${netDailyProfit.toLocaleString()}
              </h3>
              <span style={{ fontSize: '0.74rem', color: '#C2410C', fontWeight: 600 }}>
                Dynamic ROI Multiplier: 1.42x
              </span>
            </div>

            {/* Carbon Footprint Metric */}
            <div className="glass-card-static" style={{ padding: '20px', backgroundColor: 'var(--soft-mint)', border: '1px solid rgba(167, 243, 208, 0.9)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Projected CO2 Emissions</span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#065F46', margin: '4px 0' }}>
                {calculatedCarbon} tCO2e
              </h3>
              <span style={{ fontSize: '0.74rem', color: '#166534', fontWeight: 600 }}>
                Grade A+ Green Compliance
              </span>
            </div>

            {/* Waste Percentage Metric */}
            <div className="glass-card-static" style={{ padding: '20px', backgroundColor: 'var(--secondary-lavender)', border: '1px solid rgba(216, 196, 248, 0.9)' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Material Scrap Index</span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#5B21B6', margin: '4px 0' }}>
                {calculatedWaste}%
              </h3>
              <span style={{ fontSize: '0.74rem', color: '#6D28D9', fontWeight: 600 }}>
                Near-Zero Waste Standard
              </span>
            </div>

          </div>

          {/* AI Optimizer Recommendation Summary Box */}
          <div className="glass-card-static" style={{
            padding: '22px',
            backgroundColor: '#FFFFFF',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <Award size={20} color="#6366F1" />
              <h4 style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                AI Prescriptive Synthesis
              </h4>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-primary)', lineHeight: 1.5, marginBottom: '14px' }}>
              Configuring the assembly line at <strong>{lineSpeed}% target speed</strong> with <strong>{solarAllocation}% solar mix</strong> optimizes machine lifespan while securing an estimated <strong>${(netDailyProfit - 50000).toLocaleString()} net margin premium</strong> per shift.
            </p>

            <button className="btn-pastel-primary" style={{ width: '100%' }}>
              <CheckCircle2 size={16} /> Deploy Simulated Parameters to Plant Controller
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
