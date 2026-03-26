import { Search, Bell, Moon } from 'lucide-react'
import './Header.css'

export default function Header() {
  return (
    <header className="dashboard-header animate-fade-in-up">
      <div className="header-left">
        <div>
          <h1 className="header-title">Dashboard</h1>
          <p className="header-subtitle">Welcome back, Alex! Here's what's happening.</p>
        </div>
      </div>

      <div className="header-right">
        <div className="search-bar glass">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search anything..." className="search-input" />
          <kbd className="search-kbd">⌘K</kbd>
        </div>

        <button className="icon-btn glass" aria-label="Toggle theme">
          <Moon size={18} />
        </button>

        <button className="icon-btn glass notification-btn" aria-label="Notifications">
          <Bell size={18} />
          <span className="notification-badge">3</span>
        </button>

        <div className="header-avatar">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
            alt="User avatar"
          />
        </div>
      </div>
    </header>
  )
}
