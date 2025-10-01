import { useState } from 'react'
import './ProfileAnalytics.css'

interface ProfileAnalyticsProps {
  user: any
}

interface AnalyticsData {
  period: string
  metrics: {
    impressions: number
    reach: number
    engagement: number
    clicks: number
    saves: number
    shares: number
  }
  growth: {
    followers: number
    engagement: number
    reach: number
  }
  topContent: {
    id: string
    type: 'image' | 'video' | 'carousel'
    thumbnail: string
    metrics: {
      likes: number
      comments: number
      shares: number
      reach: number
    }
  }[]
  demographics: {
    ageGroups: { range: string; percentage: number }[]
    locations: { country: string; percentage: number }[]
    interests: { category: string; percentage: number }[]
  }
}

const mockAnalyticsData: AnalyticsData = {
  period: 'Last 30 days',
  metrics: {
    impressions: 125000,
    reach: 85200,
    engagement: 5400,
    clicks: 1200,
    saves: 840,
    shares: 320
  },
  growth: {
    followers: 12.5,
    engagement: 8.3,
    reach: 15.7
  },
  topContent: [
    {
      id: '1',
      type: 'image',
      thumbnail: '/api/placeholder/150/150',
      metrics: {
        likes: 1240,
        comments: 85,
        shares: 42,
        reach: 8500
      }
    },
    {
      id: '2',
      type: 'video',
      thumbnail: '/api/placeholder/150/150',
      metrics: {
        likes: 890,
        comments: 120,
        shares: 38,
        reach: 6200
      }
    },
    {
      id: '3',
      type: 'carousel',
      thumbnail: '/api/placeholder/150/150',
      metrics: {
        likes: 720,
        comments: 95,
        shares: 28,
        reach: 5800
      }
    }
  ],
  demographics: {
    ageGroups: [
      { range: '18-24', percentage: 35 },
      { range: '25-34', percentage: 42 },
      { range: '35-44', percentage: 18 },
      { range: '45+', percentage: 5 }
    ],
    locations: [
      { country: 'India', percentage: 68 },
      { country: 'USA', percentage: 15 },
      { country: 'UK', percentage: 8 },
      { country: 'Others', percentage: 9 }
    ],
    interests: [
      { category: 'Fashion', percentage: 45 },
      { category: 'Lifestyle', percentage: 32 },
      { category: 'Travel', percentage: 23 },
      { category: 'Food', percentage: 18 },
      { category: 'Fitness', percentage: 12 }
    ]
  }
}

export default function ProfileAnalytics({ user: _user }: ProfileAnalyticsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'content' | 'audience'>('overview')
  const [timeRange, setTimeRange] = useState('30d')

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'image': return 'bi bi-image'
      case 'video': return 'bi bi-play-circle'
      case 'carousel': return 'bi bi-collection'
      default: return 'bi bi-file'
    }
  }

  return (
    <div className="profile-analytics">
      <div className="analytics-header">
        <div className="analytics-title">
          <h3>Analytics & Insights</h3>
          <p>Track your performance and understand your audience</p>
        </div>
        
        <div className="analytics-controls">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="time-range-select"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 3 months</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      <div className="analytics-tabs">
        <div className="tab-navigation">
          {[
            { key: 'overview', label: 'Overview', icon: 'bi bi-graph-up' },
            { key: 'content', label: 'Content', icon: 'bi bi-grid-3x3' },
            { key: 'audience', label: 'Audience', icon: 'bi bi-people' }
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
            <div className="overview-content">
              <div className="metrics-grid">
                <div className="metric-card impressions">
                  <div className="metric-header">
                    <div className="metric-icon">
                      <i className="bi bi-eye"></i>
                    </div>
                    <div className="metric-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+{mockAnalyticsData.growth.reach}%</span>
                    </div>
                  </div>
                  <div className="metric-value">{formatNumber(mockAnalyticsData.metrics.impressions)}</div>
                  <div className="metric-label">Total Impressions</div>
                  <div className="metric-description">Times your content was displayed</div>
                </div>

                <div className="metric-card reach">
                  <div className="metric-header">
                    <div className="metric-icon">
                      <i className="bi bi-people"></i>
                    </div>
                    <div className="metric-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+{mockAnalyticsData.growth.reach}%</span>
                    </div>
                  </div>
                  <div className="metric-value">{formatNumber(mockAnalyticsData.metrics.reach)}</div>
                  <div className="metric-label">Unique Reach</div>
                  <div className="metric-description">Unique accounts that saw your content</div>
                </div>

                <div className="metric-card engagement">
                  <div className="metric-header">
                    <div className="metric-icon">
                      <i className="bi bi-heart"></i>
                    </div>
                    <div className="metric-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+{mockAnalyticsData.growth.engagement}%</span>
                    </div>
                  </div>
                  <div className="metric-value">{formatNumber(mockAnalyticsData.metrics.engagement)}</div>
                  <div className="metric-label">Total Engagement</div>
                  <div className="metric-description">Likes, comments, shares & saves</div>
                </div>

                <div className="metric-card clicks">
                  <div className="metric-header">
                    <div className="metric-icon">
                      <i className="bi bi-cursor"></i>
                    </div>
                    <div className="metric-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+5.2%</span>
                    </div>
                  </div>
                  <div className="metric-value">{formatNumber(mockAnalyticsData.metrics.clicks)}</div>
                  <div className="metric-label">Profile Clicks</div>
                  <div className="metric-description">Clicks to your profile or links</div>
                </div>

                <div className="metric-card saves">
                  <div className="metric-header">
                    <div className="metric-icon">
                      <i className="bi bi-bookmark"></i>
                    </div>
                    <div className="metric-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+12.8%</span>
                    </div>
                  </div>
                  <div className="metric-value">{formatNumber(mockAnalyticsData.metrics.saves)}</div>
                  <div className="metric-label">Content Saves</div>
                  <div className="metric-description">Times your content was saved</div>
                </div>

                <div className="metric-card shares">
                  <div className="metric-header">
                    <div className="metric-icon">
                      <i className="bi bi-share"></i>
                    </div>
                    <div className="metric-trend positive">
                      <i className="bi bi-arrow-up"></i>
                      <span>+8.1%</span>
                    </div>
                  </div>
                  <div className="metric-value">{formatNumber(mockAnalyticsData.metrics.shares)}</div>
                  <div className="metric-label">Content Shares</div>
                  <div className="metric-description">Times your content was shared</div>
                </div>
              </div>

              <div className="performance-chart">
                <h4>Performance Over Time</h4>
                <div className="chart-placeholder">
                  <div className="chart-visual">
                    <div className="chart-lines">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                        <div key={index} className="chart-point">
                          <div 
                            className="point" 
                            style={{ 
                              height: `${Math.random() * 60 + 20}%`,
                              background: index === 3 ? '#e91e63' : '#94a3b8'
                            }}
                          ></div>
                          <div className="point-label">{day}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="content-analysis">
              <div className="content-header">
                <h4>Top Performing Content</h4>
                <p>Your best content from the {mockAnalyticsData.period.toLowerCase()}</p>
              </div>

              <div className="top-content-grid">
                {mockAnalyticsData.topContent.map((content, index) => (
                  <div key={content.id} className="content-card">
                    <div className="content-rank">#{index + 1}</div>
                    <div className="content-thumbnail">
                      <div className="thumbnail-placeholder">
                        <i className={getContentTypeIcon(content.type)}></i>
                      </div>
                      <div className="content-type-badge">
                        <span className={`type-${content.type}`}>
                          {content.type.charAt(0).toUpperCase() + content.type.slice(1)}
                        </span>
                      </div>
                    </div>
                    <div className="content-metrics">
                      <div className="metric-row">
                        <span className="metric-name">
                          <i className="bi bi-heart"></i> Likes
                        </span>
                        <span className="metric-val">{formatNumber(content.metrics.likes)}</span>
                      </div>
                      <div className="metric-row">
                        <span className="metric-name">
                          <i className="bi bi-chat"></i> Comments
                        </span>
                        <span className="metric-val">{content.metrics.comments}</span>
                      </div>
                      <div className="metric-row">
                        <span className="metric-name">
                          <i className="bi bi-share"></i> Shares
                        </span>
                        <span className="metric-val">{content.metrics.shares}</span>
                      </div>
                      <div className="metric-row">
                        <span className="metric-name">
                          <i className="bi bi-eye"></i> Reach
                        </span>
                        <span className="metric-val">{formatNumber(content.metrics.reach)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="content-insights">
                <h4>Content Insights</h4>
                <div className="insights-grid">
                  <div className="insight-card">
                    <div className="insight-icon">🎬</div>
                    <div className="insight-content">
                      <h5>Best Content Type</h5>
                      <p>Videos get 40% more engagement than other formats</p>
                    </div>
                  </div>
                  <div className="insight-card">
                    <div className="insight-icon">⏰</div>
                    <div className="insight-content">
                      <h5>Optimal Posting Time</h5>
                      <p>Posts at 6-8 PM get the highest engagement</p>
                    </div>
                  </div>
                  <div className="insight-card">
                    <div className="insight-icon">📊</div>
                    <div className="insight-content">
                      <h5>Engagement Rate</h5>
                      <p>Your average engagement rate is 4.2% (above average)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audience' && (
            <div className="audience-analysis">
              <div className="demographics-section">
                <h4>Audience Demographics</h4>
                
                <div className="demographics-grid">
                  <div className="demo-card">
                    <h5>Age Groups</h5>
                    <div className="demo-chart">
                      {mockAnalyticsData.demographics.ageGroups.map((group, index) => (
                        <div key={index} className="demo-bar">
                          <div className="bar-label">{group.range}</div>
                          <div className="bar-container">
                            <div 
                              className="bar-fill" 
                              style={{ width: `${group.percentage}%` }}
                            ></div>
                          </div>
                          <div className="bar-value">{group.percentage}%</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="demo-card">
                    <h5>Top Locations</h5>
                    <div className="demo-chart">
                      {mockAnalyticsData.demographics.locations.map((location, index) => (
                        <div key={index} className="demo-bar">
                          <div className="bar-label">{location.country}</div>
                          <div className="bar-container">
                            <div 
                              className="bar-fill" 
                              style={{ width: `${location.percentage}%` }}
                            ></div>
                          </div>
                          <div className="bar-value">{location.percentage}%</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="demo-card">
                    <h5>Interest Categories</h5>
                    <div className="demo-chart">
                      {mockAnalyticsData.demographics.interests.map((interest, index) => (
                        <div key={index} className="demo-bar">
                          <div className="bar-label">{interest.category}</div>
                          <div className="bar-container">
                            <div 
                              className="bar-fill" 
                              style={{ width: `${interest.percentage}%` }}
                            ></div>
                          </div>
                          <div className="bar-value">{interest.percentage}%</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="audience-insights">
                <h4>Audience Insights</h4>
                <div className="insights-grid">
                  <div className="insight-card">
                    <div className="insight-icon">🎯</div>
                    <div className="insight-content">
                      <h5>Core Audience</h5>
                      <p>25-34 year olds from India make up your primary audience</p>
                    </div>
                  </div>
                  <div className="insight-card">
                    <div className="insight-icon">💡</div>
                    <div className="insight-content">
                      <h5>Growth Opportunity</h5>
                      <p>Fashion content resonates well with your audience</p>
                    </div>
                  </div>
                  <div className="insight-card">
                    <div className="insight-icon">🌍</div>
                    <div className="insight-content">
                      <h5>Global Reach</h5>
                      <p>32% of your audience comes from international markets</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
