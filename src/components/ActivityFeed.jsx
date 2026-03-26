import { useState, useEffect } from 'react'
import { ShoppingCart, UserPlus, CreditCard, Package, Star, Bell } from 'lucide-react'
import './ActivityFeed.css'

const allActivities = [
  { icon: ShoppingCart, text: 'New order placed by Sarah Johnson', time: 'Just now', color: 'var(--accent-violet)' },
  { icon: UserPlus, text: 'New customer registered: Mike Chen', time: '2 min ago', color: 'var(--accent-blue)' },
  { icon: CreditCard, text: 'Payment received for #ORD-7289', time: '5 min ago', color: 'var(--accent-emerald)' },
  { icon: Package, text: 'Order #ORD-7285 shipped via FedEx', time: '12 min ago', color: 'var(--accent-cyan)' },
  { icon: Star, text: '5-star review from Emily Davis', time: '18 min ago', color: 'var(--accent-amber)' },
  { icon: ShoppingCart, text: 'New order placed by Tom Baker', time: '25 min ago', color: 'var(--accent-pink)' },
  { icon: Bell, text: 'System alert: Sales target achieved! 🎉', time: '32 min ago', color: 'var(--accent-emerald)' },
  { icon: UserPlus, text: 'New customer registered: Lisa Park', time: '40 min ago', color: 'var(--accent-blue)' },
  { icon: CreditCard, text: 'Refund processed for #ORD-7280', time: '48 min ago', color: 'var(--accent-rose)' },
  { icon: Package, text: 'Order #ORD-7282 delivered', time: '1 hour ago', color: 'var(--accent-cyan)' },
]

export default function ActivityFeed() {
  const [activities, setActivities] = useState(allActivities.slice(0, 6))
  const [newItem, setNewItem] = useState(null)

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * allActivities.length)
      const newActivity = {
        ...allActivities[randomIdx],
        time: 'Just now',
        _key: Date.now()
      }
      setNewItem(newActivity._key)
      setActivities(prev => [newActivity, ...prev.slice(0, 5)])
      
      // Clear the "new" indicator after animation
      setTimeout(() => setNewItem(null), 1000)
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="activity-card glass animate-fade-in-up animate-delay-5">
      <div className="activity-header">
        <h3 className="chart-title">Recent Activity</h3>
        <span className="activity-live">
          <span className="live-dot" />
          Live
        </span>
      </div>
      <div className="activity-list">
        {activities.map((a, i) => {
          const Icon = a.icon
          const isNew = a._key === newItem
          return (
            <div
              key={a._key || i}
              className={`activity-item ${isNew ? 'activity-new' : ''}`}
            >
              <div className="activity-icon-wrap">
                <div
                  className="activity-icon"
                  style={{ background: `${a.color}20`, color: a.color }}
                >
                  <Icon size={14} />
                </div>
                {i < activities.length - 1 && <div className="activity-line" />}
              </div>
              <div className="activity-content">
                <p className="activity-text">{a.text}</p>
                <span className="activity-time">{a.time}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
