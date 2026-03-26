import { DollarSign, Users, ShoppingCart, TrendingUp } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import StatCard from './components/StatCard'
import RevenueChart from './components/RevenueChart'
import TopProducts from './components/TopProducts'
import RecentOrders from './components/RecentOrders'
import ActivityFeed from './components/ActivityFeed'

const stats = [
  {
    icon: DollarSign,
    label: 'Total Revenue',
    value: '$84,254',
    trend: 'up',
    trendValue: 12.5,
    gradient: 'var(--gradient-primary)',
  },
  {
    icon: Users,
    label: 'Active Users',
    value: '24,521',
    trend: 'up',
    trendValue: 8.2,
    gradient: 'var(--gradient-cool)',
  },
  {
    icon: ShoppingCart,
    label: 'Total Orders',
    value: '3,842',
    trend: 'up',
    trendValue: 5.4,
    gradient: 'var(--gradient-success)',
  },
  {
    icon: TrendingUp,
    label: 'Conversion Rate',
    value: '3.24%',
    trend: 'down',
    trendValue: 1.8,
    gradient: 'var(--gradient-warm)',
  },
]

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Header />
        <div className="dashboard-grid">
          <div className="stats-row">
            {stats.map((s, i) => (
              <StatCard key={s.label} {...s} delay={i + 1} />
            ))}
          </div>
          <div className="charts-row">
            <RevenueChart />
            <TopProducts />
          </div>
          <div className="bottom-row">
            <RecentOrders />
            <ActivityFeed />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
