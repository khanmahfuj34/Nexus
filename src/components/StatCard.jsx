import { useState, useEffect, useRef } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import './StatCard.css'

function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const startTime = useRef(null)

  useEffect(() => {
    const numericTarget = parseFloat(target.replace(/[^0-9.]/g, ''))
    
    function animate(timestamp) {
      if (!startTime.current) startTime.current = timestamp
      const progress = Math.min((timestamp - startTime.current) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      setCount(eased * numericTarget)
      if (progress < 1) {
        ref.current = requestAnimationFrame(animate)
      }
    }
    
    ref.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(ref.current)
  }, [target, duration])

  return count
}

function formatValue(template, count) {
  if (template.startsWith('$')) {
    return `$${Math.floor(count).toLocaleString()}`
  }
  if (template.endsWith('%')) {
    return `${count.toFixed(2)}%`
  }
  return Math.floor(count).toLocaleString()
}

export default function StatCard({ icon: Icon, label, value, trend, trendValue, gradient, delay }) {
  const isPositive = trend === 'up'
  const count = useCountUp(value, 1800 + delay * 200)
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`stat-card glass animate-fade-in-up animate-delay-${delay} ${hovered ? 'hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="stat-card-header">
        <div className="stat-icon" style={{ background: gradient }}>
          <Icon size={20} />
        </div>
        <div className={`stat-trend ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{trendValue}%</span>
        </div>
      </div>
      <div className="stat-value">{formatValue(value, count)}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-sparkline" style={{ background: gradient, opacity: hovered ? 0.25 : 0.1 }} />
      <div className="stat-glow" style={{ background: gradient }} />
    </div>
  )
}
