import { useMemo, useState } from 'react'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import './Analytics.css'
import OverviewStat from '../../components/Dashboard/analytics/OverviewStat'
import CardFrame from '../../components/Dashboard/analytics/CardFrame'
import MetricChip from '../../components/Dashboard/analytics/MetricChip'
import BarChart from '../../components/Dashboard/analytics/BarChart'

interface AnalyticsData {
  overview: {
    totalReach: number
    totalEngagement: number
    totalCampaigns: number
    totalEarnings: number
    growth: {
      reach: number
      engagement: number
      campaigns: number
      earnings: number
    }
  }
  campaigns: {
    id: string
    name: string
    brand: string
    status: 'active' | 'completed' | 'pending'
    reach: number
    engagement: number
    earnings: number
    startDate: string
    endDate: string
    performance: number
  }[]
  engagement: {
    platform: string
    followers: number
    likes: number
    comments: number
    shares: number
    impressions: number
    engagementRate: number
    growth: number
  }[]
  earnings: {
    month: string
    amount: number
    campaigns: number
    avgPerCampaign: number
  }[]
  topContent: {
    id: string
    type: 'post' | 'story' | 'reel'
    platform: string
    description: string
    reach: number
    engagement: number
    date: string
    thumbnail?: string
  }[]
}

const mockAnalyticsData: AnalyticsData = {
  overview: {
    totalReach: 1250000,
    totalEngagement: 85000,
    totalCampaigns: 24,
    totalEarnings: 125000,
    growth: {
      reach: 12.5,
      engagement: 8.3,
      campaigns: 15.7,
      earnings: 22.1
    }
  },
  campaigns: [
    {
      id: '1',
      name: 'Summer Fashion Collection',
      brand: 'Fashion Hub',
      status: 'active',
      reach: 450000,
      engagement: 25000,
      earnings: 15000,
      startDate: '2024-10-01',
      endDate: '2024-11-30',
      performance: 92
    },
    {
      id: '2',
      name: 'Tech Product Launch',
      brand: 'TechCorp',
      status: 'completed',
      reach: 380000,
      engagement: 18000,
      earnings: 12000,
      startDate: '2024-09-15',
      endDate: '2024-10-15',
      performance: 88
    },
    {
      id: '3',
      name: 'Fitness Challenge 2024',
      brand: 'FitLife',
      status: 'active',
      reach: 420000,
      engagement: 32000,
      earnings: 18000,
      startDate: '2024-10-15',
      endDate: '2024-12-15',
      performance: 95
    }
  ],
  engagement: [
    {
      platform: 'Instagram',
      followers: 125000,
      likes: 45000,
      comments: 8500,
      shares: 2100,
      impressions: 850000,
      engagementRate: 4.3,
      growth: 12.5
    },
    {
      platform: 'YouTube',
      followers: 75000,
      likes: 28000,
      comments: 3200,
      shares: 1800,
      impressions: 420000,
      engagementRate: 4.4,
      growth: 18.2
    },
    {
      platform: 'TikTok',
      followers: 95000,
      likes: 52000,
      comments: 6800,
      shares: 4200,
      impressions: 680000,
      engagementRate: 6.6,
      growth: 25.8
    }
  ],
  earnings: [
    { month: 'Jan 2024', amount: 8500, campaigns: 3, avgPerCampaign: 2833 },
    { month: 'Feb 2024', amount: 12000, campaigns: 4, avgPerCampaign: 3000 },
    { month: 'Mar 2024', amount: 15500, campaigns: 5, avgPerCampaign: 3100 },
    { month: 'Apr 2024', amount: 18000, campaigns: 6, avgPerCampaign: 3000 },
    { month: 'May 2024', amount: 22000, campaigns: 7, avgPerCampaign: 3142 },
    { month: 'Jun 2024', amount: 25000, campaigns: 8, avgPerCampaign: 3125 }
  ],
  topContent: [
    {
      id: '1',
      type: 'reel',
      platform: 'Instagram',
      description: 'Summer outfit transformation with sustainable fashion brands',
      reach: 125000,
      engagement: 8500,
      date: '2024-10-25'
    },
    {
      id: '2',
      type: 'post',
      platform: 'Instagram',
      description: 'Tech review: Latest smartphone unboxing and first impressions',
      reach: 95000,
      engagement: 6200,
      date: '2024-10-22'
    },
    {
      id: '3',
      type: 'story',
      platform: 'Instagram',
      description: 'Behind the scenes of fitness challenge workout routine',
      reach: 78000,
      engagement: 4800,
      date: '2024-10-20'
    }
  ]
}

export default function Analytics() {
  const [analyticsData] = useState<AnalyticsData>(mockAnalyticsData)
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | '1y'>('30d')
  const [activeTab, setActiveTab] = useState<'overview' | 'campaigns' | 'engagement' | 'earnings' | 'content'>('overview')
  const weeks = useMemo(() => ['week 1', 'week 2', 'week 3', 'week 4'], [])

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getGrowthIcon = (growth: number) => {
    return growth >= 0 ? '📈' : '📉'
  }

  const getGrowthClass = (growth: number) => {
    return growth >= 0 ? 'growth-positive' : 'growth-negative'
  }

  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return 'performance-excellent'
    if (performance >= 80) return 'performance-good'
    if (performance >= 70) return 'performance-average'
    return 'performance-poor'
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram': return '📷'
      case 'youtube': return '📺'
      case 'tiktok': return '🎵'
      case 'twitter': return '🐦'
      case 'facebook': return '👥'
      default: return '📱'
    }
  }

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'post': return '📸'
      case 'story': return '📖'
      case 'reel': return '🎬'
      case 'video': return '🎥'
      default: return '📄'
    }
  }

  return (
    <div className="analytics-page" data-testid="analytics-page">
      <PageSectionHeader
        title="Analytics Dashboard"
        subtitle="Track your performance, engagement metrics, and campaign success"
        icon="bi bi-graph-up"
        badge="Live Data"
        actions={(
          <>
            <div className="period-selector">
              {[
                { key: '7d', label: '7 Days' },
                { key: '30d', label: '30 Days' },
                { key: '90d', label: '90 Days' },
                { key: '1y', label: '1 Year' }
              ].map(period => (
                <button
                  key={period.key}
                  className={`period-btn ${selectedPeriod === period.key ? 'active' : ''}`}
                  onClick={() => setSelectedPeriod(period.key as any)}
                >
                  {period.label}
                </button>
              ))}
            </div>
            <button className="btn btn-primary">
              <i className="bi bi-download"></i> Export Report
            </button>
          </>
        )}
      />

      <div className="analytics-content">
        {/* Overview Stats */}
        <div className="analytics-overview" role="list" aria-label="overview stats">
          <OverviewStat
            iconClass="bi bi-eye"
            label="Total Reach"
            value={formatNumber(analyticsData.overview.totalReach)}
            growthPercent={analyticsData.overview.growth.reach}
            variant="reach"
          />
          <OverviewStat
            iconClass="bi bi-heart"
            label="Total Engagement"
            value={formatNumber(analyticsData.overview.totalEngagement)}
            growthPercent={analyticsData.overview.growth.engagement}
            variant="engagement"
          />
          <OverviewStat
            iconClass="bi bi-bullseye"
            label="Active Campaigns"
            value={analyticsData.overview.totalCampaigns}
            growthPercent={analyticsData.overview.growth.campaigns}
            variant="campaigns"
          />
          <OverviewStat
            iconClass="bi bi-currency-rupee"
            label="Total Earnings"
            value={formatCurrency(analyticsData.overview.totalEarnings)}
            growthPercent={analyticsData.overview.growth.earnings}
            variant="earnings"
          />
        </div>

        {/* Woob-Style Analytics Grid */}
        <div className="analytics-grid" style={{ display: activeTab === 'overview' ? 'grid' : 'none' }}>
          {/* Content Section */}
          <CardFrame
            title="Content"
            controls={(
              <>
                <select className="time-filter">
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Yearly</option>
                </select>
                <div className="view-icons">
                  <i className="bi bi-bar-chart"></i>
                  <i className="bi bi-graph-up"></i>
                </div>
              </>
            )}
          >
            <div className="content-stats">
              <MetricChip label="TOTAL" value={116} />
              <MetricChip label="INSTAGRAM" value={68} />
              <MetricChip label="YOUTUBE" value={1} />
            </div>
            <BarChart
              labels={weeks}
              series={[
                { key: 'instagram', colorClass: 'instagram', values: [2, 3, 1, 2] },
                { key: 'youtube', colorClass: 'youtube', values: [1, 1, 0, 1] }
              ]}
              maxHint={4}
            />
            <div className="chart-legend">
              <div className="legend-item">
                <div className="legend-color instagram"></div>
                <span>Instagram</span>
              </div>
              <div className="legend-item">
                <div className="legend-color youtube"></div>
                <span>Youtube</span>
              </div>
            </div>
          </CardFrame>

          {/* Content Performance Section */}
          <CardFrame
            title="Content Performance"
            controls={(
              <>
                <select className="time-filter">
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Yearly</option>
                </select>
                <div className="view-icons">
                  <i className="bi bi-bar-chart"></i>
                  <i className="bi bi-graph-up"></i>
                </div>
              </>
            )}
          >
            <div className="content-stats">
              <MetricChip label="LIKES" value={0} />
              <MetricChip label="COMMENTS" value={0} />
              <MetricChip label="SHARES" value={0} />
            </div>
            <BarChart
              labels={weeks}
              series={[
                { key: 'likes', colorClass: 'likes', values: [10, 8, 15, 12] },
                { key: 'comments', colorClass: 'comments', values: [5, 3, 8, 6] },
                { key: 'shares', colorClass: 'shares', values: [15, 12, 20, 18] }
              ]}
              maxHint={20}
            />
            <div className="chart-legend">
              <div className="legend-item">
                <div className="legend-color likes"></div>
                <span>Likes</span>
              </div>
              <div className="legend-item">
                <div className="legend-color comments"></div>
                <span>Comments</span>
              </div>
              <div className="legend-item">
                <div className="legend-color shares"></div>
                <span>Shares</span>
              </div>
            </div>
          </CardFrame>

          {/* Creators Section */}
          <CardFrame
            title="Creators"
            controls={(
              <>
                <select className="time-filter">
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Yearly</option>
                </select>
                <div className="view-icons">
                  <i className="bi bi-bar-chart"></i>
                  <i className="bi bi-graph-up"></i>
                </div>
              </>
            )}
          >
            <div className="content-stats">
              <MetricChip label="TOTAL" value={0} />
              <MetricChip label="ACTIVE" value={0} />
              <MetricChip label="INACTIVE" value={0} />
              <MetricChip label="ARCHIVED" value={0} />
              <MetricChip label="FOLLOWERS" value={0} />
            </div>
            <BarChart
              labels={weeks}
              series={[
                { key: 'archived', colorClass: 'archived', values: [2, 3, 2, 4] },
                { key: 'active', colorClass: 'active', values: [3, 4, 3, 5] },
                { key: 'inactive', colorClass: 'inactive', values: [1, 2, 1, 3] }
              ]}
              maxHint={6}
            />
            <div className="chart-legend">
              <div className="legend-item">
                <div className="legend-color archived"></div>
                <span>Archived</span>
              </div>
              <div className="legend-item">
                <div className="legend-color active"></div>
                <span>Active</span>
              </div>
              <div className="legend-item">
                <div className="legend-color inactive"></div>
                <span>Inactive</span>
              </div>
            </div>
          </CardFrame>

          {/* Prospects Section */}
          <CardFrame
            title="Prospects"
            controls={(
              <>
                <select className="time-filter">
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Yearly</option>
                </select>
                <div className="view-icons">
                  <i className="bi bi-bar-chart"></i>
                  <i className="bi bi-graph-up"></i>
                </div>
              </>
            )}
          >
            <div className="content-stats">
              <MetricChip label="TOTAL INVITES" value={0} />
              <MetricChip label="DELIVERED" value={0} />
              <MetricChip label="BOUNCED" value={0} />
              <MetricChip label="SEEN" value={0} />
              <MetricChip label="EMAIL NOT FOUND" value={0} />
            </div>
            <BarChart
              labels={weeks}
              series={[
                { key: 'delivered', colorClass: 'delivered', values: [12, 10, 14, 11] },
                { key: 'bounced', colorClass: 'bounced', values: [6, 5, 7, 4] },
                { key: 'seen', colorClass: 'seen', values: [9, 8, 10, 9] }
              ]}
              maxHint={16}
            />
            <div className="chart-legend">
              <div className="legend-item">
                <div className="legend-color delivered"></div>
                <span>Delivered</span>
              </div>
              <div className="legend-item">
                <div className="legend-color bounced"></div>
                <span>Bounced</span>
              </div>
              <div className="legend-item">
                <div className="legend-color seen"></div>
                <span>Seen</span>
              </div>
            </div>
          </CardFrame>
        </div>

        {/* Analytics Tabs */}
        <div className="analytics-tabs">
          <div className="tab-navigation">
            {[
              { key: 'overview', label: 'Overview', icon: 'bi bi-graph-up' },
              { key: 'campaigns', label: 'Campaigns', icon: 'bi bi-bullseye' },
              { key: 'engagement', label: 'Engagement', icon: 'bi bi-heart' },
              { key: 'earnings', label: 'Earnings', icon: 'bi bi-currency-rupee' },
              { key: 'content', label: 'Top Content', icon: 'bi bi-star' }
            ].map(tab => (
              <button
                key={tab.key}
                className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key as any)}
              >
                <i className={tab.icon}></i>
                {tab.label}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === 'overview' && (
              <div className="overview-tab">
                <div className="chart-placeholder">
                  <div className="chart-container">
                    <h3>Performance Trends</h3>
                    <div className="chart-visual">
                      <div className="chart-bars">
                        {analyticsData.earnings.map((item, index) => (
                          <div key={index} className="chart-bar">
                            <div 
                              className="bar" 
                              style={{ height: `${(item.amount / 25000) * 100}%` }}
                            ></div>
                            <div className="bar-label">{item.month.split(' ')[0]}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="chart-legend">
                      <span className="legend-item">
                        <span className="legend-color earnings"></span>
                        Monthly Earnings
                      </span>
                    </div>
                  </div>
                </div>

                <div className="insights-section">
                  <h3>Key Insights</h3>
                  <div className="insights-grid">
                    <div className="insight-card">
                      <div className="insight-icon">💡</div>
                      <div className="insight-content">
                        <h4>Peak Performance</h4>
                        <p>Your content performs best on weekends with 35% higher engagement rates</p>
                      </div>
                    </div>
                    <div className="insight-card">
                      <div className="insight-icon">🎯</div>
                      <div className="insight-content">
                        <h4>Audience Growth</h4>
                        <p>Fashion and lifestyle content drives the highest follower growth</p>
                      </div>
                    </div>
                    <div className="insight-card">
                      <div className="insight-icon">📊</div>
                      <div className="insight-content">
                        <h4>Revenue Optimization</h4>
                        <p>Video content generates 2.5x more revenue than static posts</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'campaigns' && (
              <div className="campaigns-tab">
                <div className="campaigns-list">
                  {analyticsData.campaigns.map(campaign => (
                    <div key={campaign.id} className="campaign-analytics-card">
                      <div className="campaign-header">
                        <div className="campaign-info">
                          <h4>{campaign.name}</h4>
                          <p className="campaign-brand">{campaign.brand}</p>
                        </div>
                        <div className="campaign-status">
                          <span className={`status-badge ${campaign.status}`}>
                            {campaign.status}
                          </span>
                          <div className={`performance-score ${getPerformanceColor(campaign.performance)}`}>
                            {campaign.performance}%
                          </div>
                        </div>
                      </div>
                      
                      <div className="campaign-metrics">
                        <div className="metric">
                          <div className="metric-icon">👁️</div>
                          <div className="metric-content">
                            <div className="metric-value">{formatNumber(campaign.reach)}</div>
                            <div className="metric-label">Reach</div>
                          </div>
                        </div>
                        
                        <div className="metric">
                          <div className="metric-icon">❤️</div>
                          <div className="metric-content">
                            <div className="metric-value">{formatNumber(campaign.engagement)}</div>
                            <div className="metric-label">Engagement</div>
                          </div>
                        </div>
                        
                        <div className="metric">
                          <div className="metric-icon">💰</div>
                          <div className="metric-content">
                            <div className="metric-value">{formatCurrency(campaign.earnings)}</div>
                            <div className="metric-label">Earnings</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="campaign-timeline">
                        <span className="timeline-date">
                          {new Date(campaign.startDate).toLocaleDateString()}
                        </span>
                        <div className="timeline-bar">
                          <div className="timeline-progress" style={{ width: '65%' }}></div>
                        </div>
                        <span className="timeline-date">
                          {new Date(campaign.endDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'engagement' && (
              <div className="engagement-tab">
                <div className="platform-metrics">
                  {analyticsData.engagement.map((platform, index) => (
                    <div key={index} className="platform-card">
                      <div className="platform-header">
                        <div className="platform-info">
                          <div className="platform-icon">
                            {getPlatformIcon(platform.platform)}
                          </div>
                          <div className="platform-details">
                            <h4>{platform.platform}</h4>
                            <p>{formatNumber(platform.followers)} followers</p>
                          </div>
                        </div>
                        <div className={`platform-growth ${getGrowthClass(platform.growth)}`}>
                          <span className="growth-icon">{getGrowthIcon(platform.growth)}</span>
                          +{platform.growth}%
                        </div>
                      </div>
                      
                      <div className="platform-stats">
                        <div className="stat-row">
                          <span className="stat-label">Likes</span>
                          <span className="stat-value">{formatNumber(platform.likes)}</span>
                        </div>
                        <div className="stat-row">
                          <span className="stat-label">Comments</span>
                          <span className="stat-value">{formatNumber(platform.comments)}</span>
                        </div>
                        <div className="stat-row">
                          <span className="stat-label">Shares</span>
                          <span className="stat-value">{formatNumber(platform.shares)}</span>
                        </div>
                        <div className="stat-row">
                          <span className="stat-label">Impressions</span>
                          <span className="stat-value">{formatNumber(platform.impressions)}</span>
                        </div>
                      </div>
                      
                      <div className="engagement-rate">
                        <div className="rate-label">Engagement Rate</div>
                        <div className="rate-value">{platform.engagementRate}%</div>
                        <div className="rate-bar">
                          <div 
                            className="rate-fill" 
                            style={{ width: `${platform.engagementRate * 10}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'earnings' && (
              <div className="earnings-tab">
                <div className="earnings-chart">
                  <h3>Monthly Earnings Trend</h3>
                  <div className="earnings-bars">
                    {analyticsData.earnings.map((item, index) => (
                      <div key={index} className="earnings-bar">
                        <div className="bar-info">
                          <div className="bar-amount">{formatCurrency(item.amount)}</div>
                          <div className="bar-campaigns">{item.campaigns} campaigns</div>
                        </div>
                        <div 
                          className="bar-visual" 
                          style={{ height: `${(item.amount / 25000) * 200}px` }}
                        ></div>
                        <div className="bar-month">{item.month}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="earnings-summary">
                  <div className="summary-card">
                    <h4>Average per Campaign</h4>
                    <div className="summary-value">
                      {formatCurrency(analyticsData.earnings.reduce((acc, item) => acc + item.avgPerCampaign, 0) / analyticsData.earnings.length)}
                    </div>
                  </div>
                  <div className="summary-card">
                    <h4>Best Performing Month</h4>
                    <div className="summary-value">
                      {analyticsData.earnings.reduce((max, item) => item.amount > max.amount ? item : max).month}
                    </div>
                  </div>
                  <div className="summary-card">
                    <h4>Growth Rate</h4>
                    <div className="summary-value">+22.1%</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'content' && (
              <div className="content-tab">
                <div className="top-content-list">
                  {analyticsData.topContent.map((content, index) => (
                    <div key={content.id} className="content-card">
                      <div className="content-rank">#{index + 1}</div>
                      <div className="content-info">
                        <div className="content-header">
                          <div className="content-type">
                            <span className="type-icon">{getContentTypeIcon(content.type)}</span>
                            <span className="type-label">{content.type}</span>
                          </div>
                          <div className="content-platform">
                            <span className="platform-icon">{getPlatformIcon(content.platform)}</span>
                            <span className="platform-label">{content.platform}</span>
                          </div>
                        </div>
                        
                        <div className="content-description">
                          {content.description}
                        </div>
                        
                        <div className="content-metrics">
                          <div className="content-metric">
                            <span className="metric-icon">👁️</span>
                            <span className="metric-value">{formatNumber(content.reach)} reach</span>
                          </div>
                          <div className="content-metric">
                            <span className="metric-icon">❤️</span>
                            <span className="metric-value">{formatNumber(content.engagement)} engagement</span>
                          </div>
                          <div className="content-metric">
                            <span className="metric-icon">📅</span>
                            <span className="metric-value">{new Date(content.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
