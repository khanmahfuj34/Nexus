import { useState } from 'react'
import {
  LayoutDashboard, BarChart3, Users, ShoppingBag,
  ShoppingCart, Settings, ChevronLeft, LogOut, Sparkles
} from 'lucide-react'
import './Sidebar.css'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: BarChart3, label: 'Analytics', id: 'analytics' },
  { icon: Users, label: 'Customers', id: 'customers' },
  { icon: ShoppingBag, label: 'Products', id: 'products' },
  { icon: ShoppingCart, label: 'Orders', id: 'orders' },
  { icon: Settings, label: 'Settings', id: 'settings' },
]

export default function Sidebar() {
  const [active, setActive] = useState('dashboard')
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <Sparkles size={20} />
          </div>
          {!collapsed && <span className="logo-text">Nexus</span>}
        </div>
        <button
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Toggle sidebar"
        >
          <ChevronLeft size={16} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-label">{!collapsed && 'Menu'}</div>
        {navItems.map(({ icon: Icon, label, id }) => (
          <button
            key={id}
            className={`nav-item ${active === id ? 'active' : ''}`}
            onClick={() => setActive(id)}
          >
            <div className="nav-icon">
              <Icon size={20} />
            </div>
            {!collapsed && <span className="nav-label-text">{label}</span>}
            {active === id && <div className="nav-indicator" />}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        {!collapsed && (
          <div className="user-card glass">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
              alt="User"
              className="user-avatar"
            />
            <div className="user-info">
              <span className="user-name">Alex Morgan</span>
              <span className="user-role">Admin</span>
            </div>
          </div>
        )}
        <button className="nav-item logout-btn">
          <div className="nav-icon">
            <LogOut size={20} />
          </div>
          {!collapsed && <span className="nav-label-text">Log out</span>}
        </button>
      </div>
    </aside>
  )
}
