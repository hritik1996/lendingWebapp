import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'
import InfluencerDashboard from './InfluencerDashboard'
import './DashboardHome.css'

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
  type: 'application' | 'payment' | 'message' | 'approval'
  title: string
  description: string
  timestamp: string
  icon: string
  color: string
}

const brandStats: StatCard[] = [
  {
    title: 'CAMPAIGNS',
    value: 28,
    change: '+3',
    changeType: 'positive',
    icon: 'bi-megaphone-fill',
    color: 'orange'
  },
  {
    title: 'TOTAL REACH',
    value: '1.2M',
    change: '+15.3%',
    changeType: 'positive',
    icon: 'bi-eye-fill',
    color: 'green'
  },
  {
    title: 'CONVERSION',
    value: '8.5%',
    change: '+1.2%',
    changeType: 'positive',
    icon: 'bi-arrow-repeat',
    color: 'blue'
  },
  {
    title: 'AVG. ROI',
    value: '3.2x',
    change: '+0.4x',
    changeType: 'positive',
    icon: 'bi-currency-rupee',
    color: 'green'
  }
]

const brandQuickActions: QuickAction[] = [
  {
    id: 'create-campaign',
    title: 'Create Campaign',
    description: 'Launch a new marketing campaign',
    icon: 'bi-plus-circle',
    color: 'primary',
    link: '/dashboard/campaigns/create'
  },
  {
    id: 'find-influencers',
    title: 'Find Influencers',
    description: 'Discover perfect content creators',
    icon: 'bi-people',
    color: 'info',
    link: '/dashboard/influencers'
  },
  {
    id: 'manage-campaigns',
    title: 'Manage Campaigns',
    description: 'Track and optimize your campaigns',
    icon: 'bi-gear',
    color: 'warning',
    link: '/dashboard/campaigns'
  },
  {
    id: 'view-reports',
    title: 'View Reports',
    description: 'Analyze campaign performance',
    icon: 'bi-graph-up',
    color: 'success',
    link: '/dashboard/reports'
  }
]


const brandRecentActivity: ActivityItem[] = [
  {
    id: '1',
    type: 'application',
    title: 'New influencer application',
    description: '@fashionista_maya applied for Summer Collection',
    timestamp: '2024-01-15T11:30:00Z',
    icon: 'bi-person-plus',
    color: 'primary'
  },
  {
    id: '2',
    type: 'approval',
    title: 'Campaign went live',
    description: 'Tech Product Launch campaign is now active',
    timestamp: '2024-01-14T09:00:00Z',
    icon: 'bi-play-circle',
    color: 'success'
  },
  {
    id: '3',
    type: 'message',
    title: 'Influencer message',
    description: '@lifestyle_guru wants to discuss collaboration',
    timestamp: '2024-01-13T15:20:00Z',
    icon: 'bi-chat-dots',
    color: 'info'
  },
  {
    id: '4',
    type: 'payment',
    title: 'Payment processed',
    description: '₹25,000 paid to @beauty_blogger for campaign',
    timestamp: '2024-01-12T12:30:00Z',
    icon: 'bi-credit-card',
    color: 'warning'
  }
]

export default function DashboardHome() {
  const { user } = useAuth()
  const isInfluencer = user?.role === 'INFLUENCER'
  
  // If user is influencer, render the clean influencer dashboard
  if (isInfluencer) {
    return <InfluencerDashboard />
  }
  
  // Brand dashboard (existing functionality)
  const stats = brandStats
  const quickActions = brandQuickActions
  const recentActivities = brandRecentActivity

  return (
    <div className="dashboard-home">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1 className="welcome-title">
            Welcome back, {user?.firstName}! 👋
          </h1>
          <p className="welcome-subtitle">
            {isInfluencer 
              ? "Ready to discover amazing collaboration opportunities?"
              : "Let's create some impactful campaigns today!"
            }
          </p>
        </div>
        <div className="welcome-actions">
          <Link to={isInfluencer ? '/dashboard/search' : '/dashboard/campaigns'} className="btn btn-primary">
            <i className="bi bi-plus-lg me-2"></i>
            {isInfluencer ? 'Browse Campaigns' : 'Create Campaign'}
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.color}`}>
            <div className="stat-icon">
              <i className={`bi ${stat.icon}`}></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-title">{stat.title}</div>
              <div className={`stat-change ${stat.changeType}`}>
                <i className={`bi ${stat.changeType === 'positive' ? 'bi-arrow-up' : 'bi-arrow-down'}`}></i>
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-content-grid">
        {/* Quick Actions */}
        <div className="quick-actions-section">
          <div className="section-header">
            <h2 className="section-title">Get Quick Actions</h2>
            <p className="section-subtitle">Get things done faster</p>
          </div>
          <div className="quick-actions-grid">
            {quickActions.map((action) => (
              <Link key={action.id} to={action.link} className={`quick-action-card ${action.color}`}>
                <div className="action-icon">
                  <i className={`bi ${action.icon}`}></i>
                </div>
                <div className="action-content">
                  <h3 className="action-title">{action.title}</h3>
                  <p className="action-description">{action.description}</p>
                </div>
                <div className="action-arrow">
                  <i className="bi bi-arrow-right"></i>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity-section">
          <div className="section-header">
            <h2 className="section-title">Recent Activity</h2>
            <Link to="/dashboard/inbox" className="view-all-link">View All</Link>
          </div>
          <div className="activity-list">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className={`activity-icon ${activity.color}`}>
                  <i className={`bi ${activity.icon}`}></i>
                </div>
                <div className="activity-content">
                  <h4 className="activity-title">{activity.title}</h4>
                  <p className="activity-description">{activity.description}</p>
                  <span className="activity-timestamp">{formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="performance-section">
        <div className="performance-header">
          <div className="performance-title">
            <h2>Performance Overview</h2>
            <select className="time-select">
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 3 months</option>
            </select>
          </div>
        </div>
        <div className="performance-content">
          <div className="performance-placeholder">
            <div className="placeholder-icon">
              <i className="bi bi-graph-up" style={{ fontSize: '3rem', color: '#d1d5db' }}></i>
            </div>
            <h3>Performance Analytics Coming Soon</h3>
            <p>We're working on bringing you detailed analytics and insights.</p>
          </div>
        </div>
      </div>
    </div>
  )
}