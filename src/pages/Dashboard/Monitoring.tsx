import { useState } from 'react'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import DataTable from '../../components/Common/DataTable'
import './Monitoring.css'
import Tippy from '@tippyjs/react'

interface Alert {
  id: string
  type: 'mention' | 'hashtag' | 'competitor' | 'engagement' | 'sentiment' | 'campaign'
  title: string
  description: string
  platform: string
  timestamp: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'unread' | 'read' | 'resolved'
  metadata?: {
    url?: string
    author?: string
    engagement?: number
    sentiment?: 'positive' | 'negative' | 'neutral'
    reach?: number
  }
}

interface MonitoringKeyword {
  id: string
  keyword: string
  type: 'brand' | 'competitor' | 'industry' | 'hashtag'
  platform: string[]
  mentions: number
  sentiment: number
  volume: number
  trend: 'up' | 'down' | 'stable'
  lastActive: string
}

interface CompetitorData {
  id: string
  name: string
  handle: string
  platform: string
  followers: number
  engagement: number
  postsThisWeek: number
  avgLikes: number
  avgComments: number
  growth: number
  topHashtags: string[]
}

interface PerformanceMetric {
  id: string
  name: string
  value: number
  previousValue: number
  unit: string
  trend: 'up' | 'down' | 'stable'
  target?: number
  description: string
}

const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'mention',
    title: 'Brand Mention on Instagram',
    description: 'Your brand was mentioned in a fashion influencer\'s post with 50K+ reach',
    platform: 'Instagram',
    timestamp: '2024-11-10T14:30:00Z',
    priority: 'high',
    status: 'unread',
    metadata: {
      url: 'https://instagram.com/p/abc123',
      author: '@fashionista_maya',
      engagement: 2500,
      sentiment: 'positive',
      reach: 52000
    }
  },
  {
    id: '2',
    type: 'competitor',
    title: 'Competitor Campaign Alert',
    description: 'Fashion Hub launched a new summer campaign similar to your recent strategy',
    platform: 'Multiple',
    timestamp: '2024-11-10T12:15:00Z',
    priority: 'medium',
    status: 'unread',
    metadata: {
      engagement: 15000,
      reach: 125000
    }
  },
  {
    id: '3',
    type: 'engagement',
    title: 'Engagement Spike Detected',
    description: 'Your latest Instagram reel gained 300% more engagement than average',
    platform: 'Instagram',
    timestamp: '2024-11-10T10:45:00Z',
    priority: 'high',
    status: 'read',
    metadata: {
      engagement: 8500,
      reach: 75000
    }
  },
  {
    id: '4',
    type: 'sentiment',
    title: 'Negative Sentiment Alert',
    description: 'Increase in negative comments on recent brand collaboration post',
    platform: 'YouTube',
    timestamp: '2024-11-09T16:20:00Z',
    priority: 'critical',
    status: 'resolved',
    metadata: {
      sentiment: 'negative',
      engagement: 1200
    }
  },
  {
    id: '5',
    type: 'hashtag',
    title: 'Trending Hashtag Opportunity',
    description: '#SustainableFashion is trending with 150% increase in usage',
    platform: 'Twitter',
    timestamp: '2024-11-09T14:10:00Z',
    priority: 'medium',
    status: 'read'
  }
]

const mockKeywords: MonitoringKeyword[] = [
  {
    id: '1',
    keyword: 'InfluenceTie',
    type: 'brand',
    platform: ['Instagram', 'Twitter', 'YouTube'],
    mentions: 245,
    sentiment: 85,
    volume: 1250,
    trend: 'up',
    lastActive: '2024-11-10T15:30:00Z'
  },
  {
    id: '2',
    keyword: 'Fashion Hub',
    type: 'competitor',
    platform: ['Instagram', 'TikTok'],
    mentions: 189,
    sentiment: 78,
    volume: 980,
    trend: 'down',
    lastActive: '2024-11-10T14:20:00Z'
  },
  {
    id: '3',
    keyword: '#SustainableFashion',
    type: 'hashtag',
    platform: ['Instagram', 'Twitter', 'TikTok'],
    mentions: 1520,
    sentiment: 92,
    volume: 8500,
    trend: 'up',
    lastActive: '2024-11-10T16:00:00Z'
  },
  {
    id: '4',
    keyword: 'Influencer Marketing',
    type: 'industry',
    platform: ['LinkedIn', 'Twitter', 'YouTube'],
    mentions: 678,
    sentiment: 88,
    volume: 3200,
    trend: 'stable',
    lastActive: '2024-11-10T13:45:00Z'
  }
]

const mockCompetitors: CompetitorData[] = [
  {
    id: '1',
    name: 'Fashion Hub',
    handle: '@fashionhub',
    platform: 'Instagram',
    followers: 125000,
    engagement: 4.2,
    postsThisWeek: 12,
    avgLikes: 5200,
    avgComments: 450,
    growth: 2.8,
    topHashtags: ['#fashion', '#style', '#ootd', '#trendy']
  },
  {
    id: '2',
    name: 'Style Central',
    handle: '@stylecentral',
    platform: 'Instagram',
    followers: 98000,
    engagement: 3.8,
    postsThisWeek: 8,
    avgLikes: 3800,
    avgComments: 320,
    growth: -1.2,
    topHashtags: ['#style', '#fashion', '#outfit', '#designer']
  },
  {
    id: '3',
    name: 'Trend Setters',
    handle: '@trendsetters',
    platform: 'TikTok',
    followers: 205000,
    engagement: 6.5,
    postsThisWeek: 15,
    avgLikes: 12500,
    avgComments: 890,
    growth: 8.4,
    topHashtags: ['#trending', '#fashion', '#fyp', '#viral']
  }
]

const mockPerformanceMetrics: PerformanceMetric[] = [
  {
    id: '1',
    name: 'Brand Mentions',
    value: 245,
    previousValue: 198,
    unit: 'mentions',
    trend: 'up',
    target: 300,
    description: 'Total brand mentions across all platforms'
  },
  {
    id: '2',
    name: 'Sentiment Score',
    value: 85,
    previousValue: 82,
    unit: '%',
    trend: 'up',
    target: 90,
    description: 'Overall sentiment analysis of brand mentions'
  },
  {
    id: '3',
    name: 'Share of Voice',
    value: 12.5,
    previousValue: 11.8,
    unit: '%',
    trend: 'up',
    target: 15,
    description: 'Market share of voice vs competitors'
  },
  {
    id: '4',
    name: 'Engagement Rate',
    value: 4.8,
    previousValue: 5.2,
    unit: '%',
    trend: 'down',
    target: 6,
    description: 'Average engagement rate across campaigns'
  }
]

export default function Monitoring() {
  const [alerts] = useState<Alert[]>(mockAlerts)
  const [keywords] = useState<MonitoringKeyword[]>(mockKeywords)
  const [competitors] = useState<CompetitorData[]>(mockCompetitors)
  const [metrics] = useState<PerformanceMetric[]>(mockPerformanceMetrics)
  const [activeTab, setActiveTab] = useState<'overview' | 'alerts' | 'keywords' | 'competitors' | 'performance'>('overview')
  const [alertFilter, setAlertFilter] = useState<'all' | 'unread' | 'high' | 'critical'>('all')
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | 'Instagram' | 'YouTube' | 'TikTok' | 'Twitter'>('all')

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffMinutes = Math.ceil(diffTime / (1000 * 60))
    
    if (diffMinutes < 60) return `${diffMinutes}m ago`
    if (diffMinutes < 1440) return `${Math.ceil(diffMinutes / 60)}h ago`
    return `${Math.ceil(diffMinutes / 1440)}d ago`
  }

  const getPriorityIcon = (priority: Alert['priority']) => {
    switch (priority) {
      case 'critical': return '🚨'
      case 'high': return '🔴'
      case 'medium': return '🟡'
      case 'low': return '🟢'
      default: return '🔵'
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return '😊'
      case 'negative': return '😟'
      case 'neutral': return '😐'
      default: return '📊'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '📈'
      case 'down': return '📉'
      case 'stable': return '➡️'
      default: return '📊'
    }
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram': return '📷'
      case 'youtube': return '📺'
      case 'tiktok': return '🎵'
      case 'twitter': return '🐦'
      case 'linkedin': return '💼'
      default: return '📱'
    }
  }

  const getAlertTypeIcon = (type: Alert['type']) => {
    switch (type) {
      case 'mention': return '💬'
      case 'hashtag': return '#️⃣'
      case 'competitor': return '🏢'
      case 'engagement': return '❤️'
      case 'sentiment': return '😊'
      case 'campaign': return '🎯'
      default: return '🔔'
    }
  }

  const filteredAlerts = alerts.filter(alert => {
    if (alertFilter === 'unread' && alert.status !== 'unread') return false
    if (alertFilter === 'high' && alert.priority !== 'high') return false
    if (alertFilter === 'critical' && alert.priority !== 'critical') return false
    if (selectedPlatform !== 'all' && alert.platform !== selectedPlatform) return false
    return true
  })

  const alertTableColumns = [
    {
      id: 'alert',
      label: 'Alert Details',
      sortable: true,
      width: '400px',
      render: (_value: any, row: Alert) => (
        <div className="alert-cell">
          <div className="alert-header">
            <div className="alert-type">
              <span className="type-icon">{getAlertTypeIcon(row.type)}</span>
              <span className="type-label">{row.type}</span>
            </div>
            <div className="alert-priority">
              <span className="priority-icon">{getPriorityIcon(row.priority)}</span>
              <span className={`priority-label ${row.priority}`}>{row.priority}</span>
            </div>
          </div>
              <Tippy content={ <p className="alert-description">{row.description}</p>} placement="top" animation="scale">
              <h4 className="alert-title">{row.title}</h4>
            </Tippy>
          {row.metadata && (
            <div className="alert-metadata">
            
              {row.metadata.author && (
                <span className="metadata-item">
                  <i className="bi bi-person"></i> {row.metadata.author}
                </span>
              )}
              {row.metadata.engagement && (
                <span className="metadata-item">
                  <i className="bi bi-heart"></i> {formatNumber(row.metadata.engagement)}
                </span>
              )}
              {row.metadata.reach && (
                <span className="metadata-item">
                  <i className="bi bi-eye"></i> {formatNumber(row.metadata.reach)}
                </span>
              )}
              {row.metadata.sentiment && (
                <span className="metadata-item">
                  {getSentimentIcon(row.metadata.sentiment)} {row.metadata.sentiment}
                </span>
              )}
            </div>
          )}
        </div>
      )
    },
    {
      id: 'platform',
      label: 'Platform',
      align: 'center' as const,
      render: (_value: any, row: Alert) => (
        <div className="platform-cell">
          <span className="platform-icon">{getPlatformIcon(row.platform)}</span>
          <span className="platform-name">{row.platform}</span>
        </div>
      )
    },
    {
      id: 'timestamp',
      label: 'Time',
      align: 'center' as const,
      render: (_value: any, row: Alert) => (
        <div className="time-cell">
          <span className="time-value">{formatTimestamp(row.timestamp)}</span>
        </div>
      )
    },
    {
      id: 'status',
      label: 'Status',
      align: 'center' as const,
      render: (_value: any, row: Alert) => (
        <div className="status-cell">
          <span className={`status-badge ${row.status}`}>
            {row.status}
          </span>
        </div>
      )
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'center' as const,
      render: (_value: any, _row: Alert) => (
        <div className="action-buttons">

            <Tippy content="View" placement="top" animation="scale">
            <button className="btn btn-outline btn-sm">
            <i className="bi bi-eye"></i>
          </button>
            </Tippy>
            <Tippy content="Resolve" placement="top" animation="scale">
            <button className="btn btn-primary btn-sm">
            <i className="bi bi-check"></i>
          </button>
            </Tippy>
         
        </div>
      )
    }
  ]

  const stats = {
    totalAlerts: alerts.length,
    unreadAlerts: alerts.filter(a => a.status === 'unread').length,
    criticalAlerts: alerts.filter(a => a.priority === 'critical').length,
    resolvedToday: alerts.filter(a => a.status === 'resolved').length
  }

  return (
    <div className="monitoring-page" data-testid="monitoring-page">
      <PageSectionHeader
        title="Brand Monitoring"
        subtitle="Monitor your brand mentions, track competitors, and stay ahead of trends"
        icon="bi bi-radar"
        badge="Live Monitoring"
        actions={(
          <>
            <div className="monitoring-controls">
              <select 
                value={selectedPlatform} 
                onChange={(e) => setSelectedPlatform(e.target.value as any)}
                className="platform-selector"
              >
                <option value="all">All Platforms</option>
                <option value="Instagram">Instagram</option>
                <option value="YouTube">YouTube</option>
                <option value="TikTok">TikTok</option>
                <option value="Twitter">Twitter</option>
              </select>
            </div>
            <button className="btn btn-outline">
              <i className="bi bi-gear"></i> Settings
            </button>
            <button className="btn btn-primary">
              <i className="bi bi-plus"></i> Add Keyword
            </button>
          </>
        )}
      />

      <div className="monitoring-content">
        {/* Monitoring Stats */}
        <div className="monitoring-stats">
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg">
              <i className="bi bi-exclamation-triangle"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.totalAlerts}</div>
              <div className="stat-label text-white">Total Alerts</div>
              <div className="stat-trend">
                {/* <span className="trend-icon">📈</span> */}
                +12% this week
              </div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg">
              <i className="bi bi-envelope"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.unreadAlerts}</div>
              <div className="stat-label text-white">Unread Alerts</div>
              <div className="stat-trend">
                {/* <span className="trend-icon">🔔</span> */}
                Needs attention
              </div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg">
              <i className="bi bi-exclamation-circle"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.criticalAlerts}</div>
              <div className="stat-label text-white">Critical Issues</div>
              <div className="stat-trend">
                {/* <span className="trend-icon">🚨</span> */}
                Immediate action
              </div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg">
              <i className="bi bi-check-circle"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.resolvedToday}</div>
              <div className="stat-label text-white">Resolved Today</div>
              <div className="stat-trend">
                {/* <span className="trend-icon">✅</span> */}
                Great progress
              </div>
            </div>
          </div>
        </div>

        {/* Monitoring Tabs */}
        <div className="monitoring-tabs">
          <div className="tab-navigation">
            {[
              { key: 'overview', label: 'Overview', icon: 'bi bi-grid' },
              { key: 'alerts', label: 'Alerts', icon: 'bi bi-bell', badge: stats.unreadAlerts },
              { key: 'keywords', label: 'Keywords', icon: 'bi bi-search' },
              { key: 'competitors', label: 'Competitors', icon: 'bi bi-people' },
              { key: 'performance', label: 'Performance', icon: 'bi bi-graph-up' }
            ].map(tab => (
              <button
                key={tab.key}
                className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key as any)}
              >
                <i className={tab.icon}></i>
                {tab.label}
                {tab.badge && tab.badge > 0 && (
                  <span className="tab-badge">{tab.badge}</span>
                )}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === 'overview' && (
              <div className="overview-tab">
                <div className="overview-grid">
                  {/* Performance Metrics */}
                  <div className="metrics-section">
                    <h3>Key Performance Metrics</h3>
                    <div className="metrics-grid">
                      {metrics.map(metric => (
                        <div key={metric.id} className="metric-card">
                          <div className="metric-header">
                            <h4>{metric.name}</h4>
                            <span className={`metric-trend ${metric.trend}`}>
                              {getTrendIcon(metric.trend)}
                            </span>
                          </div>
                          <div className="metric-value">
                            {metric.value}{metric.unit}
                            <span className="metric-change">
                              {metric.trend === 'up' ? '+' : metric.trend === 'down' ? '-' : ''}
                              {Math.abs(metric.value - metric.previousValue)}{metric.unit}
                            </span>
                          </div>
                          <div className="metric-progress">
                            <div className="progress-bar">
                              <div 
                                className="progress-fill" 
                                style={{ 
                                  width: `${metric.target ? (metric.value / metric.target) * 100 : 50}%` 
                                }}
                              ></div>
                            </div>
                            {metric.target && (
                              <span className="progress-target">
                                Target: {metric.target}{metric.unit}
                              </span>
                            )}
                          </div>
                          <p className="metric-description">{metric.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Alerts */}
                  <div className="recent-alerts-section">
                    <h3>Recent Alerts</h3>
                    <div className="alerts-list">
                      {alerts.slice(0, 5).map(alert => (
                        <div key={alert.id} className={`alert-item ${alert.priority}`}>
                          <div className="alert-icon">
                            {getAlertTypeIcon(alert.type)}
                          </div>
                          <div className="alert-content">
                            <h4>{alert.title}</h4>
                            <p>{alert.description}</p>
                            <div className="alert-meta">
                              <span className="alert-platform">
                                {getPlatformIcon(alert.platform)} {alert.platform}
                              </span>
                              <span className="alert-time">
                                {formatTimestamp(alert.timestamp)}
                              </span>
                            </div>
                          </div>
                          <div className="alert-priority-badge">
                            {getPriorityIcon(alert.priority)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Top Keywords */}
                  <div className="keywords-section">
                    <h3>Trending Keywords</h3>
                    <div className="keywords-list">
                      {keywords.slice(0, 4).map(keyword => (
                        <div key={keyword.id} className="keyword-item">
                          <div className="keyword-header">
                            <span className="keyword-name">{keyword.keyword}</span>
                            <span className={`keyword-type ${keyword.type}`}>
                              {keyword.type}
                            </span>
                          </div>
                          <div className="keyword-stats">
                            <div className="stat">
                              <span className="stat-value ">{keyword.mentions}</span>
                              <span className="stat-label ">mentions</span>
                            </div>
                            <div className="stat">
                              <span className="stat-value">{keyword.sentiment}%</span>
                              <span className="stat-label ">sentiment</span>
                            </div>
                            <div className="stat">
                              <span className="stat-trend-icon">{getTrendIcon(keyword.trend)}</span>
                              <span className="stat-label ">{keyword.trend}</span>
                            </div>
                          </div>
                          <div className="keyword-platforms">
                            {keyword.platform.map(platform => (
                              <span key={platform} className="platform-tag">
                                {getPlatformIcon(platform)} {platform}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'alerts' && (
              <div className="alerts-tab">
                <div className="alerts-filters">
                  <div className="filter-tabs">
                    {[
                      { key: 'all', label: 'All Alerts', count: alerts.length },
                      { key: 'unread', label: 'Unread', count: stats.unreadAlerts },
                      { key: 'high', label: 'High Priority', count: alerts.filter(a => a.priority === 'high').length },
                      { key: 'critical', label: 'Critical', count: stats.criticalAlerts }
                    ].map(filter => (
                      <button
                        key={filter.key}
                        className={`filter-btn ${alertFilter === filter.key ? 'active' : ''}`}
                        onClick={() => setAlertFilter(filter.key as any)}
                      >
                        {filter.label} ({filter.count})
                      </button>
                    ))}
                  </div>
                </div>

                <DataTable
                  columns={alertTableColumns}
                  data={filteredAlerts}
                  loading={false}
                  emptyMessage={`No ${alertFilter} alerts found`}
                  pagination={{
                    currentPage: 1,
                    totalPages: 2,
                    pageSize: 10,
                    totalItems: filteredAlerts.length,
                    onPageChange: (page) => console.log('Page:', page)
                  }}
                />
              </div>
            )}

            {activeTab === 'keywords' && (
              <div className="keywords-tab">
                <div className="keywords-grid">
                  {keywords.map(keyword => (
                    <div key={keyword.id} className="keyword-card">
                      <div className="keyword-card-header">
                        <h4>{keyword.keyword}</h4>
                        <span className={`keyword-type-badge ${keyword.type}`}>
                          {keyword.type}
                        </span>
                      </div>
                      
                      <div className="keyword-metrics">
                        <div className="metric-row">
                          <span className="metric-label">Mentions:</span>
                          <span className="metric-value">{keyword.mentions}</span>
                        </div>
                        <div className="metric-row">
                          <span className="metric-label">Volume:</span>
                          <span className="metric-value">{formatNumber(keyword.volume)}</span>
                        </div>
                        <div className="metric-row">
                          <span className="metric-label">Sentiment:</span>
                          <span className="metric-value sentiment">
                            {keyword.sentiment}% {getSentimentIcon('positive')}
                          </span>
                        </div>
                        <div className="metric-row">
                          <span className="metric-label">Trend:</span>
                          <span className={`metric-value trend ${keyword.trend}`}>
                            {getTrendIcon(keyword.trend)} {keyword.trend}
                          </span>
                        </div>
                      </div>
                      
                      <div className="keyword-platforms">
                        {keyword.platform.map(platform => (
                          <span key={platform} className="platform-chip">
                            {getPlatformIcon(platform)} {platform}
                          </span>
                        ))}
                      </div>
                      
                      <div className="keyword-actions">
                        <button className="btn btn-outline btn-sm">
                          <i className="bi bi-graph-up"></i> Analytics
                        </button>
                        <button className="btn btn-primary btn-sm">
                          <i className="bi bi-gear"></i> Configure
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'competitors' && (
              <div className="competitors-tab">
                <div className="competitors-grid">
                  {competitors.map(competitor => (
                    <div key={competitor.id} className="competitor-card">
                      <div className="competitor-header">
                        <div className="competitor-info">
                          <h4>{competitor.name}</h4>
                          <p>{competitor.handle}</p>
                        </div>
                        <div className="competitor-platform">
                          {getPlatformIcon(competitor.platform)} {competitor.platform}
                        </div>
                      </div>
                      
                      <div className="competitor-stats">
                        <div className="stat-grid">
                          <div className="">
                            <span className="stat-value ">{formatNumber(competitor.followers)}</span>
                            <span className="stat-label ">Followers</span>
                          </div>
                          <div className="">
                            <span className="stat-value ">{competitor.engagement}%</span>
                            <span className="stat-label ">Engagement</span>
                          </div>
                          <div className="">
                            <span className="stat-value ">{competitor.postsThisWeek}</span>
                            <span className="stat-label ">Posts/Week</span>
                          </div>
                          <div className="">
                            <span className="stat-value">{formatNumber(competitor.avgLikes)}</span>
                            <span className="stat-label">Avg Likes</span>
                          </div>
                        </div>
                        
                        <div className="growth-indicator">
                          <span className="growth-label">Growth:</span>
                          <span className={`growth-value ${competitor.growth >= 0 ? 'positive' : 'negative'}`}>
                            {competitor.growth >= 0 ? '+' : ''}{competitor.growth}%
                            {competitor.growth >= 0 ? '📈' : '📉'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="competitor-hashtags">
                        <span className="hashtags-label">Top Hashtags:</span>
                        <div className="hashtags-list">
                          {competitor.topHashtags.slice(0, 3).map(tag => (
                            <span key={tag} className="hashtag-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="competitor-actions">
                        <button className="btn btn-outline btn-sm">
                          <i className="bi bi-eye"></i> View Profile
                        </button>
                        <button className="btn btn-primary btn-sm">
                          <i className="bi bi-graph-up"></i> Compare
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'performance' && (
              <div className="performance-tab">
                <div className="performance-charts">
                  <div className="chart-section">
                    <h3>Performance Overview</h3>
                    <div className="chart-placeholder">
                      <div className="chart-visual">
                        <div className="chart-bars">
                          {metrics.map((metric, index) => (
                            <div key={index} className="chart-bar">
                              <div 
                                className="bar" 
                                style={{ 
                                  height: `${(metric.value / (metric.target || 100)) * 100}%`,
                                  backgroundColor: metric.trend === 'up' ? '#10b981' : metric.trend === 'down' ? '#ef4444' : '#6b7280'
                                }}
                              ></div>
                              <div className="bar-label">{metric.name}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="insights-section">
                    <h3>AI Insights & Recommendations</h3>
                    <div className="insights-list">
                      <div className="insight-card">
                        <div className="insight-icon">🎯</div>
                        <div className="insight-content">
                          <h4>Optimize Posting Time</h4>
                          <p>Your audience is most active between 7-9 PM. Consider scheduling posts during this window to maximize engagement.</p>
                        </div>
                      </div>
                      <div className="insight-card">
                        <div className="insight-icon">📈</div>
                        <div className="insight-content">
                          <h4>Trending Hashtag Opportunity</h4>
                          <p>#SustainableFashion is gaining momentum. Adding this to your content strategy could increase reach by 25%.</p>
                        </div>
                      </div>
                      <div className="insight-card">
                        <div className="insight-icon">⚠️</div>
                        <div className="insight-content">
                          <h4>Competitor Alert</h4>
                          <p>Fashion Hub increased posting frequency by 40%. Monitor their strategy and adjust your content calendar accordingly.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
