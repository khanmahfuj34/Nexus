import { useState } from 'react'
import './RecentOrders.css'

const allOrders = [
  { id: '#ORD-7291', customer: 'Sarah Johnson', avatar: 'Sarah', amount: '$249.99', status: 'Completed', date: 'Mar 15, 2026' },
  { id: '#ORD-7290', customer: 'Mike Chen', avatar: 'Mike', amount: '$89.50', status: 'Processing', date: 'Mar 15, 2026' },
  { id: '#ORD-7289', customer: 'Emily Davis', avatar: 'Emily', amount: '$435.00', status: 'Completed', date: 'Mar 14, 2026' },
  { id: '#ORD-7288', customer: 'James Wilson', avatar: 'James', amount: '$124.75', status: 'Pending', date: 'Mar 14, 2026' },
  { id: '#ORD-7287', customer: 'Ana Rodriguez', avatar: 'Ana', amount: '$567.20', status: 'Completed', date: 'Mar 13, 2026' },
  { id: '#ORD-7286', customer: 'Tom Baker', avatar: 'Tom', amount: '$78.90', status: 'Cancelled', date: 'Mar 13, 2026' },
]

const statusClass = {
  Completed: 'status-completed',
  Processing: 'status-processing',
  Pending: 'status-pending',
  Cancelled: 'status-cancelled',
}

export default function RecentOrders() {
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Completed', 'Processing', 'Pending', 'Cancelled']

  const filtered = filter === 'All'
    ? allOrders
    : allOrders.filter(o => o.status === filter)

  return (
    <div className="orders-card glass animate-fade-in-up animate-delay-4">
      <div className="orders-header">
        <h3 className="chart-title">Recent Orders</h3>
        <div className="orders-filters">
          {filters.map(f => (
            <button
              key={f}
              className={`order-filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="orders-table-wrap">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id} className="order-row">
                <td className="order-id">{o.id}</td>
                <td>
                  <div className="customer-cell">
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${o.avatar}`}
                      alt={o.customer}
                      className="customer-avatar"
                    />
                    <span>{o.customer}</span>
                  </div>
                </td>
                <td className="order-amount">{o.amount}</td>
                <td>
                  <span className={`order-status ${statusClass[o.status]}`}>
                    {o.status}
                  </span>
                </td>
                <td className="order-date">{o.date}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="no-orders">No orders found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
