import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts'
import './RevenueChart.css'

const data = [
  { month: 'Jan', revenue: 4200, orders: 240 },
  { month: 'Feb', revenue: 3800, orders: 198 },
  { month: 'Mar', revenue: 5100, orders: 305 },
  { month: 'Apr', revenue: 4600, orders: 280 },
  { month: 'May', revenue: 5800, orders: 350 },
  { month: 'Jun', revenue: 6200, orders: 378 },
  { month: 'Jul', revenue: 5900, orders: 362 },
  { month: 'Aug', revenue: 7100, orders: 420 },
  { month: 'Sep', revenue: 6800, orders: 405 },
  { month: 'Oct', revenue: 7500, orders: 458 },
  { month: 'Nov', revenue: 8200, orders: 510 },
  { month: 'Dec', revenue: 9100, orders: 580 },
]

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip glass-strong">
      <p className="tooltip-label">{label}</p>
      <p className="tooltip-value">
        <span className="tooltip-dot" style={{ background: '#8b5cf6' }} />
        Revenue: <strong>${payload[0]?.value?.toLocaleString()}</strong>
      </p>
      {payload[1] && (
        <p className="tooltip-value">
          <span className="tooltip-dot" style={{ background: '#3b82f6' }} />
          Orders: <strong>{payload[1]?.value}</strong>
        </p>
      )}
    </div>
  )
}

export default function RevenueChart() {
  const [chartType, setChartType] = useState('area')

  return (
    <div className="chart-card glass animate-fade-in-up animate-delay-3">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Revenue Overview</h3>
          <p className="chart-subtitle">Monthly revenue & order trends</p>
        </div>
        <div className="chart-controls">
          <div className="chart-type-toggle">
            <button
              className={`chart-toggle-btn ${chartType === 'area' ? 'active' : ''}`}
              onClick={() => setChartType('area')}
            >
              Area
            </button>
            <button
              className={`chart-toggle-btn ${chartType === 'bar' ? 'active' : ''}`}
              onClick={() => setChartType('bar')}
            >
              Bar
            </button>
          </div>
          <div className="chart-legend">
            <span className="legend-item">
              <span className="legend-dot" style={{ background: 'var(--accent-violet)' }} />
              Revenue
            </span>
            <span className="legend-item">
              <span className="legend-dot" style={{ background: 'var(--accent-blue)' }} />
              Orders
            </span>
          </div>
        </div>
      </div>
      <div className="chart-body">
        <ResponsiveContainer width="100%" height={300}>
          {chartType === 'area' ? (
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="gradientRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradientOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#5a5a72', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5a5a72', fontSize: 12 }} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#gradientRevenue)" animationDuration={1500} />
              <Area type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} fill="url(#gradientOrders)" animationDuration={1800} />
            </AreaChart>
          ) : (
            <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="barGradient1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.4} />
                </linearGradient>
                <linearGradient id="barGradient2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.4} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#5a5a72', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5a5a72', fontSize: 12 }} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" fill="url(#barGradient1)" radius={[4, 4, 0, 0]} animationDuration={1200} />
              <Bar dataKey="orders" fill="url(#barGradient2)" radius={[4, 4, 0, 0]} animationDuration={1500} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  )
}
