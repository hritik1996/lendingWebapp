import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'
import './InfluencerDashboard.css'

interface StatCard {
  title: string
  value: string | number
  change: string
  changeType: 'positive' | 'negative' | 'neutral'
  icon: string
  color: string
}

interface QuickAction {
  id: string
  title: string
  description: string
  icon: string
  color: string
  link: string
}

interface ActivityItem {
  id: string
  type: 'proposal' | 'payment' | 'message' | 'offer'
  title: string
  description: string
  timestamp: string
  icon: string
  color: string
}

const influencerStats: StatCard[] = [
  {
    title: 'Active Proposals',
    value: 3,
    change: '+2 this month',
    changeType: 'positive',
    icon: 'bi-file-text-fill',
    color: 'primary'
  },
  {
    title: 'Total Earnings',
    value: '₹25,000',
    change: '+15% from last month',
    changeType: 'positive',
    icon: 'bi-currency-rupee',
    color: 'success'
  },
  {
    title: 'Profile Views',
    value: '1,234',
    change: '+8% this week',
    changeType: 'positive',
    icon: 'bi-eye-fill',
    color: 'info'
  },
  {
    title: 'Success Rate',
    value: '85%',
    change: '+5% improvement',
    changeType: 'positive',
    icon: 'bi-graph-up',
    color: 'warning'
  }
]

const influencerQuickActions: QuickAction[] = [
  {
    id: 'search-offers',
    title: 'Search Offers',
    description: 'Find new collaboration opportunities',
    icon: 'bi-search',
    color: 'primary',
    link: '/dashboard/search'
  },
  {
    id: 'my-proposals',
    title: 'My Proposals',
    description: 'Track your submitted proposals',
    icon: 'bi-file-text',
    color: 'info',
    link: '/dashboard/proposals'
  },
  {
    id: 'inbox',
    title: 'Inbox',
    description: 'Check messages from brands',
    icon: 'bi-envelope',
    color: 'warning',
    link: '/dashboard/inbox'
  },
  {
    id: 'payments',
    title: 'Payments',
    description: 'View your earnings and payments',
    icon: 'bi-credit-card',
    color: 'success',
    link: '/dashboard/payments'
  }
]

const influencerRecentActivity: ActivityItem[] = [
  {
    id: '1',
    type: 'offer',
    title: 'New collaboration offer',
    description: 'Fashion Brand X - Summer Collection 2024',
    timestamp: '2024-01-15T10:30:00Z',
    icon: 'bi-gift',
    color: 'primary'
  },
  {
    id: '2',
    type: 'payment',
    title: 'Payment received',
    description: '₹15,000 for Beauty Campaign',
    timestamp: '2024-01-14T14:20:00Z',
    icon: 'bi-currency-rupee',
    color: 'success'
  },
  {
    id: '3',
    type: 'message',
    title: 'New message from brand',
    description: 'TechCorp wants to discuss collaboration',
    timestamp: '2024-01-13T09:15:00Z',
    icon: 'bi-envelope',
    color: 'info'
  },
  {
    id: '4',
    type: 'proposal',
    title: 'Proposal accepted',
    description: 'Fitness Equipment Promotion campaign',
    timestamp: '2024-01-12T16:45:00Z',
    icon: 'bi-check-circle',
    color: 'success'
  }
]

export default function InfluencerDashboard() {
  const { user } = useAuth()

  return (
    <div className="influencer-dashboard">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1 className="welcome-title">
            Welcome back, {user?.firstName}! 
          </h1>
          <p className="welcome-subtitle">
            Ready to discover amazing collaboration opportunities?
          </p>
        </div>
        <div className="welcome-actions">
          <Link to="/dashboard/search" className="btn btn-primary">
            <i className="bi bi-search me-2"></i>
            Search Offers
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {influencerStats.map((stat, index) => (
          <div key={index} className={`stat-card stat-${stat.color}`}>
            <div className="stat-icon">
              <i className={stat.icon}></i>
            </div>
            <div className="stat-content">
              <div className="stat-title">{stat.title}</div>
              <div className="stat-value">{stat.value}</div>
              <div className={`stat-change ${stat.changeType}`}>
                <i className={`bi ${stat.changeType === 'positive' ? 'bi-arrow-up' : 'bi-arrow-down'}`}></i>
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="content-grid">
        {/* Quick Actions */}
        <div className="content-card">
          <div className="card-header">
            <h3 className="card-title">Quick Actions</h3>
            <p className="card-subtitle">Get things done faster</p>
          </div>
          <div className="quick-actions-grid">
            {influencerQuickActions.map((action) => (
              <Link key={action.id} to={action.link} className={`quick-action-card action-${action.color}`}>
                <div className="action-icon">
                  <i className={action.icon}></i>
                </div>
                <div className="action-content">
                  <div className="action-title">{action.title}</div>
                  <div className="action-description">{action.description}</div>
                </div>
                <div className="action-arrow">
                  <i className="bi bi-arrow-right"></i>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="content-card">
          <div className="card-header">
            <h3 className="card-title">Recent Activity</h3>
            <Link to="/dashboard/inbox" className="card-link">View All</Link>
          </div>
          <div className="activity-list">
            {influencerRecentActivity.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className={`activity-icon activity-${activity.color}`}>
                  <i className={activity.icon}></i>
                </div>
                <div className="activity-content">
                  <div className="activity-title">{activity.title}</div>
                  <div className="activity-description">{activity.description}</div>
                  <div className="activity-time">{formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="content-card">
        <div className="card-header">
          <h3 className="card-title">Performance Overview</h3>
          <div className="card-actions">
            <select className="form-select form-select-sm">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 3 months</option>
            </select>
          </div>
        </div>
        <div className="chart-placeholder">
          <div className="chart-icon">
            <i className="bi bi-graph-up"></i>
          </div>
          <div className="chart-text">
            <h4>Analytics Coming Soon</h4>
            <p>We're working on bringing you detailed performance insights.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
