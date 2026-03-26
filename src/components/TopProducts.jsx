import { useState, useEffect, useRef } from 'react'
import './TopProducts.css'

const products = [
  { name: 'Wireless Headphones', sales: 1240, revenue: '$49,600', pct: 92, color: 'var(--accent-violet)' },
  { name: 'Smart Watch Pro', sales: 980, revenue: '$68,600', pct: 78, color: 'var(--accent-blue)' },
  { name: 'Laptop Stand', sales: 870, revenue: '$26,100', pct: 65, color: 'var(--accent-cyan)' },
  { name: 'USB-C Hub', sales: 650, revenue: '$19,500', pct: 52, color: 'var(--accent-emerald)' },
  { name: 'Mechanical Keyboard', sales: 540, revenue: '$43,200', pct: 43, color: 'var(--accent-amber)' },
]

function AnimatedBar({ pct, color, delay }) {
  const [width, setWidth] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(pct), delay * 150)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [pct, delay])

  return (
    <div className="tp-bar-track" ref={ref}>
      <div
        className="tp-bar-fill"
        style={{ width: `${width}%`, background: color }}
      />
    </div>
  )
}

export default function TopProducts() {
  const [period, setPeriod] = useState('month')

  return (
    <div className="top-products-card glass animate-fade-in-up animate-delay-4">
      <div className="tp-header">
        <h3 className="chart-title">Top Products</h3>
        <div className="tp-tabs">
          {['week', 'month', 'year'].map(p => (
            <button
              key={p}
              className={`tp-tab ${period === p ? 'active' : ''}`}
              onClick={() => setPeriod(p)}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="tp-list">
        {products.map((p, i) => (
          <div key={i} className="tp-item">
            <div className="tp-rank" style={{ background: p.color }}>{i + 1}</div>
            <div className="tp-details">
              <div className="tp-name-row">
                <span className="tp-name">{p.name}</span>
                <span className="tp-revenue">{p.revenue}</span>
              </div>
              <AnimatedBar pct={p.pct} color={p.color} delay={i} />
              <span className="tp-sales">{p.sales.toLocaleString()} sales</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
