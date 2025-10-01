import { useState } from 'react'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import DataTable from '../../components/Common/DataTable'
import './Reports.css'
import Tippy from '@tippyjs/react'

interface Report {
  id: string
  name: string
  type: 'performance' | 'financial' | 'engagement' | 'campaign' | 'custom'
  description: string
  category: 'analytics' | 'earnings' | 'campaigns' | 'social' | 'growth'
  period: {
    start: string
    end: string
    label: string
  }
  metrics: {
    key: string
    label: string
    value: number | string
    change?: number
    format: 'number' | 'currency' | 'percentage' | 'text'
  }[]
  charts?: {
    type: 'line' | 'bar' | 'pie' | 'area'
    data: any[]
    title: string
  }[]
  lastGenerated: string
  status: 'ready' | 'generating' | 'error' | 'scheduled'
  fileSize?: string
  downloadUrl?: string
  estimatedTime?: string
}

interface ReportTemplate {
  id: string
  name: string
  description: string
  type: 'performance' | 'financial' | 'engagement' | 'campaign' | 'custom'
  category: string
  icon: string
  metrics: string[]
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'custom'
  isPopular: boolean
  estimatedTime: string
}

interface ScheduledReport {
  id: string
  reportId: string
  reportName: string
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly'
  nextRun: string
  lastRun?: string
  isActive: boolean
  recipients: string[]
}

const mockReports: Report[] = [
  {
    id: '1',
    name: 'Monthly Performance Report',
    type: 'performance',
    description: 'Comprehensive overview of campaign performance, engagement metrics, and growth analytics',
    category: 'analytics',
    period: {
      start: '2024-10-01',
      end: '2024-10-31',
      label: 'October 2024'
    },
    metrics: [
      {
        key: 'totalReach',
        label: 'Total Reach',
        value: 1250000,
        change: 12.5,
        format: 'number'
      },
      {
        key: 'engagementRate',
        label: 'Engagement Rate',
        value: 4.8,
        change: -0.3,
        format: 'percentage'
      },
      {
        key: 'campaignsCompleted',
        label: 'Campaigns Completed',
        value: 8,
        change: 2,
        format: 'number'
      },
      {
        key: 'earnings',
        label: 'Total Earnings',
        value: 125000,
        change: 18.2,
        format: 'currency'
      }
    ],
    lastGenerated: '2024-11-01T09:30:00Z',
    status: 'ready',
    fileSize: '2.4 MB',
    downloadUrl: '/api/reports/monthly-performance-oct-2024.pdf'
  },
  {
    id: '2',
    name: 'Campaign ROI Analysis',
    type: 'campaign',
    description: 'Detailed analysis of campaign return on investment and performance metrics',
    category: 'campaigns',
    period: {
      start: '2024-09-01',
      end: '2024-10-31',
      label: 'Q4 2024'
    },
    metrics: [
      {
        key: 'avgROI',
        label: 'Average ROI',
        value: 285,
        change: 23.5,
        format: 'percentage'
      },
      {
        key: 'bestPerforming',
        label: 'Best Performing Campaign',
        value: 'Summer Fashion Collection',
        format: 'text'
      },
      {
        key: 'totalSpend',
        label: 'Total Campaign Spend',
        value: 450000,
        change: 15.8,
        format: 'currency'
      }
    ],
    lastGenerated: '2024-10-30T14:20:00Z',
    status: 'ready',
    fileSize: '1.8 MB',
    downloadUrl: '/api/reports/campaign-roi-q4-2024.pdf'
  },
  {
    id: '3',
    name: 'Social Media Growth Report',
    type: 'engagement',
    description: 'Platform-wise growth analysis and audience engagement insights',
    category: 'social',
    period: {
      start: '2024-10-01',
      end: '2024-10-31',
      label: 'October 2024'
    },
    metrics: [
      {
        key: 'followerGrowth',
        label: 'Follower Growth',
        value: 12.8,
        change: 3.2,
        format: 'percentage'
      },
      {
        key: 'postEngagement',
        label: 'Avg Post Engagement',
        value: 5.4,
        change: 0.8,
        format: 'percentage'
      },
      {
        key: 'impressions',
        label: 'Total Impressions',
        value: 2450000,
        change: 22.1,
        format: 'number'
      }
    ],
    lastGenerated: '2024-10-28T16:45:00Z',
    status: 'generating',
    estimatedTime: '5 minutes'
  },
  {
    id: '4',
    name: 'Financial Summary Q4',
    type: 'financial',
    description: 'Quarterly financial overview including earnings, expenses, and profit analysis',
    category: 'earnings',
    period: {
      start: '2024-10-01',
      end: '2024-12-31',
      label: 'Q4 2024'
    },
    metrics: [
      {
        key: 'grossEarnings',
        label: 'Gross Earnings',
        value: 345000,
        change: 28.4,
        format: 'currency'
      },
      {
        key: 'netProfit',
        label: 'Net Profit',
        value: 312000,
        change: 31.2,
        format: 'currency'
      },
      {
        key: 'taxLiability',
        label: 'Tax Liability',
        value: 33000,
        format: 'currency'
      }
    ],
    lastGenerated: '2024-10-25T11:15:00Z',
    status: 'ready',
    fileSize: '3.1 MB',
    downloadUrl: '/api/reports/financial-summary-q4-2024.pdf'
  }
]

const mockReportTemplates: ReportTemplate[] = [
  {
    id: '1',
    name: 'Campaign Performance Report',
    description: 'Detailed analysis of individual campaign metrics and ROI',
    type: 'campaign',
    category: 'Analytics',
    icon: '📊',
    metrics: ['Reach', 'Engagement', 'Conversions', 'ROI', 'Cost per Action'],
    frequency: 'monthly',
    isPopular: true,
    estimatedTime: '3-5 minutes'
  },
  {
    id: '2',
    name: 'Earnings & Revenue Report',
    description: 'Financial overview with earnings breakdown and payment analysis',
    type: 'financial',
    category: 'Finance',
    icon: '💰',
    metrics: ['Total Earnings', 'Payment History', 'Tax Summary', 'Expenses'],
    frequency: 'monthly',
    isPopular: true,
    estimatedTime: '2-3 minutes'
  },
  {
    id: '3',
    name: 'Social Media Growth',
    description: 'Platform-wise follower growth and engagement analytics',
    type: 'engagement',
    category: 'Social Media',
    icon: '📈',
    metrics: ['Follower Growth', 'Engagement Rate', 'Reach', 'Impressions'],
    frequency: 'weekly',
    isPopular: true,
    estimatedTime: '4-6 minutes'
  },
  {
    id: '4',
    name: 'Brand Collaboration Summary',
    description: 'Overview of brand partnerships and collaboration outcomes',
    type: 'campaign',
    category: 'Partnerships',
    icon: '🤝',
    metrics: ['Active Partnerships', 'Collaboration Success Rate', 'Brand Ratings'],
    frequency: 'quarterly',
    isPopular: false,
    estimatedTime: '5-7 minutes'
  },
  {
    id: '5',
    name: 'Audience Demographics',
    description: 'Detailed breakdown of audience demographics and interests',
    type: 'engagement',
    category: 'Audience',
    icon: '👥',
    metrics: ['Age Groups', 'Geographic Distribution', 'Interests', 'Behaviors'],
    frequency: 'monthly',
    isPopular: false,
    estimatedTime: '3-4 minutes'
  },
  {
    id: '6',
    name: 'Content Performance Analysis',
    description: 'Analysis of top-performing content and engagement patterns',
    type: 'performance',
    category: 'Content',
    icon: '🎬',
    metrics: ['Top Posts', 'Content Types', 'Optimal Timing', 'Hashtag Performance'],
    frequency: 'weekly',
    isPopular: true,
    estimatedTime: '4-5 minutes'
  }
]

const mockScheduledReports: ScheduledReport[] = [
  {
    id: '1',
    reportId: '1',
    reportName: 'Monthly Performance Report',
    frequency: 'monthly',
    nextRun: '2024-12-01T09:00:00Z',
    lastRun: '2024-11-01T09:30:00Z',
    isActive: true,
    recipients: ['user@example.com', 'manager@example.com']
  },
  {
    id: '2',
    reportId: '3',
    reportName: 'Social Media Growth Report',
    frequency: 'weekly',
    nextRun: '2024-11-15T10:00:00Z',
    lastRun: '2024-11-08T10:15:00Z',
    isActive: true,
    recipients: ['user@example.com']
  },
  {
    id: '3',
    reportId: '4',
    reportName: 'Financial Summary',
    frequency: 'quarterly',
    nextRun: '2025-01-01T09:00:00Z',
    lastRun: '2024-10-01T09:00:00Z',
    isActive: false,
    recipients: ['user@example.com', 'accountant@example.com']
  }
]

export default function Reports() {
  const [reports] = useState<Report[]>(mockReports)
  const [reportTemplates] = useState<ReportTemplate[]>(mockReportTemplates)
  const [scheduledReports] = useState<ScheduledReport[]>(mockScheduledReports)
  const [activeTab, setActiveTab] = useState<'overview' | 'reports' | 'templates' | 'scheduled' | 'analytics'>('overview')
  const [reportFilter, setReportFilter] = useState<'all' | 'performance' | 'financial' | 'engagement' | 'campaign'>('all')
  const [showGenerateModal, setShowGenerateModal] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<ReportTemplate | null>(null)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const getStatusIcon = (status: Report['status']) => {
    switch (status) {
      case 'ready': return '✅'
      case 'generating': return '🔄'
      case 'error': return '❌'
      case 'scheduled': return '⏰'
      default: return '📄'
    }
  }

  const getTypeIcon = (type: Report['type'] | ReportTemplate['type']) => {
    switch (type) {
      case 'performance': return '📊'
      case 'financial': return '💰'
      case 'engagement': return '📈'
      case 'campaign': return '🎯'
      case 'custom': return '⚙️'
      default: return '📄'
    }
  }

  const getChangeIcon = (change: number) => {
    if (change > 0) return '📈'
    if (change < 0) return '📉'
    return '➡️'
  }

  const filteredReports = reports.filter(report => {
    if (reportFilter === 'all') return true
    return report.type === reportFilter
  })

  const reportTableColumns = [
    {
      id: 'report',
      label: 'Report Details',
      sortable: true,
      width: '350px',
      render: (_value: any, row: Report) => (
        <div className="report-cell">
          <div className="report-header">
            <div className="report-type">
              <span className="type-icon">{getTypeIcon(row.type)}</span>
              <span className="type-label">{row.type}</span>
            </div>
            <div className="report-status">
              <span className="status-icon">{getStatusIcon(row.status)}</span>
              <span className={`status-label ${row.status}`}>{row.status}</span>
            </div>
          </div>
          <h4 className="report-name">{row.name}</h4>
          <p className="report-description">{row.description}</p>
          <div className="report-meta">
            <span className="report-period">{row.period.label}</span>
            {row.fileSize && (
              <span className="file-size">Size: {row.fileSize}</span>
            )}
          </div>
        </div>
      )
    },
    {
      id: 'metrics',
      label: 'Key Metrics',
      width: '250px',
      render: (_value: any, row: Report) => (
        <div className="metrics-cell">
          {row.metrics.slice(0, 3).map((metric, index) => (
            <div key={index} className="metric-item">
              <span className="metric-label">{metric.label}:</span>
              <span className="metric-value">
                {metric.format === 'currency' && formatCurrency(metric.value as number)}
                {metric.format === 'number' && formatNumber(metric.value as number)}
                {metric.format === 'percentage' && `${metric.value}%`}
                {metric.format === 'text' && metric.value}
                {metric.change !== undefined && (
                  <span className={`metric-change ${metric.change >= 0 ? 'positive' : 'negative'}`}>
                    {getChangeIcon(metric.change)} {metric.change >= 0 ? '+' : ''}{metric.change}%
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      )
    },
    {
      id: 'lastGenerated',
      label: 'Last Generated',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: Report) => (
        <div className="date-cell">
          <div className="date-value">{formatDate(row.lastGenerated)}</div>
          <div className="time-value">
            {new Date(row.lastGenerated).toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </div>
      )
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'center' as const,
      render: (_value: any, row: Report) => (
        <div className="action-buttons">
          {row.status === 'ready' && (
            <>
                <Tippy content="View" placement="top" animation="scale">
                <button className="btn btn-outline btn-sm">
                <i className="bi bi-eye"></i>
              </button>
            </Tippy>
            <Tippy content="Download" placement="top" animation="scale">
            <button className="btn btn-primary btn-sm">
                <i className="bi bi-download"></i> 
              </button>
            </Tippy>

            
             
            </>
          )}
          {row.status === 'generating' && (
           <Tippy content="Generating..." placement="top" animation="scale">
           <button className="btn btn-secondary btn-sm" disabled>
              <i className="bi bi-arrow-repeat"></i> 
            </button>
           </Tippy>
           
          )}
           <Tippy content="Regenerate" placement="top" animation="scale">
           <button className="btn btn-outline btn-sm">
            <i className="bi bi-arrow-repeat"></i> 
          </button>
           </Tippy>
          
        </div>
      )
    }
  ]

  const calculateStats = () => {
    const totalReports = reports.length
    const readyReports = reports.filter(r => r.status === 'ready').length
    const generatingReports = reports.filter(r => r.status === 'generating').length
    const scheduledCount = scheduledReports.filter(s => s.isActive).length

    return {
      totalReports,
      readyReports,
      generatingReports,
      scheduledCount
    }
  }

  const stats = calculateStats()

  return (
    <div className="reports-page" data-testid="reports-page">
      <PageSectionHeader
        title="Reports & Analytics"
        subtitle="Generate comprehensive reports and insights for your campaigns and performance"
        icon="bi bi-file-earmark-bar-graph"
        badge={`${stats.totalReports} Reports`}
        actions={(
          <>
            <button className="btn btn-outline">
              <i className="bi bi-clock-history"></i> History
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => setShowScheduleModal(true)}
            >
              <i className="bi bi-calendar-plus"></i> Schedule
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => setShowGenerateModal(true)}
            >
              <i className="bi bi-plus"></i> Generate Report
            </button>
          </>
        )}
      />

      <div className="reports-content">
        {/* Reports Stats */}
        <div className="reports-stats">
          <div className="card-box bg-sec border-radius-md total">
            <div className="stat-icon icon-color-bg ">
              <i className="bi bi-file-earmark-bar-graph"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.totalReports}</div>
              <div className="stat-label text-white">Total Reports</div>
              <div className="stat-trend">
                <span className="trend-icon">📊</span>
                All time generated
              </div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md ready">
            <div className="stat-icon icon-color-bg ">
              <i className="bi bi-check-circle"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.readyReports}</div>
              <div className="stat-label text-white">Ready to Download</div>
              <div className="stat-trend">
                <span className="trend-icon">✅</span>
                Available now
              </div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md generating">
            <div className="stat-icon icon-color-bg ">
              <i className="bi bi-arrow-repeat"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.generatingReports}</div>
              <div className="stat-label text-white">Currently Generating</div>
              <div className="stat-trend">
                <span className="trend-icon">🔄</span>
                In progress
              </div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md scheduled">
            <div className="stat-icon icon-color-bg ">
              <i className="bi bi-calendar-event"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.scheduledCount}</div>
              <div className="stat-label text-white">Scheduled Reports</div>
              <div className="stat-trend">
                <span className="trend-icon">⏰</span>
                Auto-generated
              </div>
            </div>
          </div>
        </div>

        {/* Reports Tabs */}
        <div className="reports-tabs">
          <div className="tab-navigation">
            {[
              { key: 'overview', label: 'Overview', icon: 'bi bi-grid' },
              { key: 'reports', label: 'My Reports', icon: 'bi bi-file-earmark-text' },
              { key: 'templates', label: 'Templates', icon: 'bi bi-layout-text-window' },
              { key: 'scheduled', label: 'Scheduled', icon: 'bi bi-calendar-event' },
              { key: 'analytics', label: 'Analytics', icon: 'bi bi-graph-up' }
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
                <div className="overview-grid">
                  {/* Quick Actions */}
                  <div className="quick-actions-section">
                    <h3>Quick Actions</h3>
                    <div className="quick-actions-grid">
                      <button 
                        className="quick-action-card"
                        onClick={() => setShowGenerateModal(true)}
                      >
                        <div className="action-icon">📊</div>
                        <h4>Generate Report</h4>
                        <p>Create a new report from templates</p>
                      </button>
                      
                      <button 
                        className="quick-action-card"
                        onClick={() => setShowScheduleModal(true)}
                      >
                        <div className="action-icon">⏰</div>
                        <h4>Schedule Report</h4>
                        <p>Set up automatic report generation</p>
                      </button>
                      
                      <button className="quick-action-card">
                        <div className="action-icon">📈</div>
                        <h4>View Analytics</h4>
                        <p>Explore detailed performance metrics</p>
                      </button>
                      
                      <button className="quick-action-card">
                        <div className="action-icon">⚙️</div>
                        <h4>Custom Report</h4>
                        <p>Build your own custom report</p>
                      </button>
                    </div>
                  </div>

                  {/* Recent Reports */}
                  <div className="recent-reports-section">
                    <h3>Recent Reports</h3>
                    <div className="recent-reports-list">
                      {reports.slice(0, 4).map(report => (
                        <div key={report.id} className="recent-report-item">
                          <div className="report-icon">
                            {getTypeIcon(report.type)}
                          </div>
                          <div className="report-details">
                            <h4>{report.name}</h4>
                            <p>{report.period.label}</p>
                            <div className="report-meta">
                              <span className="report-date">
                                {formatDate(report.lastGenerated)}
                              </span>
                              {report.fileSize && (
                                <span className="file-size">{report.fileSize}</span>
                              )}
                            </div>
                          </div>
                          <div className="report-status">
                            <span className={`status-badge ${report.status}`}>
                              {getStatusIcon(report.status)} {report.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Popular Templates */}
                  <div className="popular-templates-section">
                    <h3>Popular Templates</h3>
                    <div className="templates-list">
                      {reportTemplates.filter(t => t.isPopular).slice(0, 3).map(template => (
                        <div key={template.id} className="template-item">
                          <div className="template-icon">
                            {template.icon}
                          </div>
                          <div className="template-details">
                            <h4>{template.name}</h4>
                            <p>{template.description}</p>
                            <div className="template-meta">
                              <span className="frequency">{template.frequency}</span>
                              <span className="duration">{template.estimatedTime}</span>
                            </div>
                          </div>
                          <button 
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              setSelectedTemplate(template)
                              setShowGenerateModal(true)
                            }}
                          >
                            Generate
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="reports-tab">
                <div className="reports-filters">
                  <div className="filter-tabs">
                    {[
                      { key: 'all', label: 'All Reports', count: reports.length },
                      { key: 'performance', label: 'Performance', count: reports.filter(r => r.type === 'performance').length },
                      { key: 'financial', label: 'Financial', count: reports.filter(r => r.type === 'financial').length },
                      { key: 'engagement', label: 'Engagement', count: reports.filter(r => r.type === 'engagement').length },
                      { key: 'campaign', label: 'Campaign', count: reports.filter(r => r.type === 'campaign').length }
                    ].map(filter => (
                      <button
                        key={filter.key}
                        className={`filter-btn ${reportFilter === filter.key ? 'active' : ''}`}
                        onClick={() => setReportFilter(filter.key as any)}
                      >
                        {filter.label} ({filter.count})
                      </button>
                    ))}
                  </div>
                </div>

                <DataTable
                  columns={reportTableColumns}
                  data={filteredReports}
                  loading={false}
                  emptyMessage={`No ${reportFilter} reports found`}
                  pagination={{
                    currentPage: 1,
                    totalPages: 2,
                    pageSize: 10,
                    totalItems: filteredReports.length,
                    onPageChange: (page) => console.log('Page:', page)
                  }}
                />
              </div>
            )}

            {activeTab === 'templates' && (
              <div className="templates-tab">
                <div className="templates-header">
                  <h3>Choose from Professional Templates</h3>
                  <p>Generate comprehensive reports using our pre-built templates or create your own custom report</p>
                </div>
                <div className="templates-grid">
                  {reportTemplates.map(template => (
                    <div key={template.id} className="template-card-box">
                      <div className="template-card-header">
                        <div className="template-info">
                          <div className="template-icon-large">
                            {template.icon}
                          </div>
                          <div className="template-details">
                            <div className="template-title-row">
                              <h4>{template.name}</h4>
                              {template.isPopular && (
                                <span className="popular-badge">🔥 Popular</span>
                              )}
                            </div>
                            <p className="template-category">{template.category}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="template-description">
                        {template.description}
                      </div>
                      
                      <div className="template-metrics">
                        <div className="metrics-label">Includes</div>
                        <div className="metrics-list">
                          {template.metrics.slice(0, 4).map((metric, index) => (
                            <span key={index} className="metric-tag">
                              {metric}
                            </span>
                          ))}
                          {template.metrics.length > 4 && (
                            <span className="metric-more">
                              +{template.metrics.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="template-meta">
                        <div className="meta-item">
                          <span className="meta-label">Frequency</span>
                          <span className="meta-value">{template.frequency}</span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-label">Est. Time</span>
                          <span className="meta-value">{template.estimatedTime}</span>
                        </div>
                      </div>
                      
                      <div className="template-actions">
                        <button className="btn btn-outline">
                          <i className="bi bi-eye"></i> Preview
                        </button>
                        <button 
                          className="btn btn-primary"
                          onClick={() => {
                            setSelectedTemplate(template)
                            setShowGenerateModal(true)
                          }}
                        >
                          <i className="bi bi-play-fill"></i> Generate
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="custom-report-section">
                  <div className="custom-report-card">
                    <div className="custom-icon">⚙️</div>
                    <div className="custom-content">
                      <h4>Need a Custom Report?</h4>
                      <p>Build your own report with specific metrics and data points tailored to your needs.</p>
                      <button className="btn btn-secondary">
                        <i className="bi bi-gear"></i> Create Custom Report
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'scheduled' && (
              <div className="scheduled-tab">
                <div className="scheduled-reports-list">
                  {scheduledReports.map(scheduled => (
                    <div key={scheduled.id} className="scheduled-report-card">
                      <div className="scheduled-header">
                        <div className="scheduled-info">
                          <h4>{scheduled.reportName}</h4>
                          <p className="frequency">Runs {scheduled.frequency}</p>
                        </div>
                        <div className="scheduled-status">
                          <span className={`status-toggle ${scheduled.isActive ? 'active' : 'inactive'}`}>
                            {scheduled.isActive ? '🟢 Active' : '🔴 Inactive'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="scheduled-details">
                        <div className="detail-row">
                          <span className="detail-label">Next Run:</span>
                          <span className="detail-value">{formatDateTime(scheduled.nextRun)}</span>
                        </div>
                        {scheduled.lastRun && (
                          <div className="detail-row">
                            <span className="detail-label">Last Run:</span>
                            <span className="detail-value">{formatDateTime(scheduled.lastRun)}</span>
                          </div>
                        )}
                        <div className="detail-row">
                          <span className="detail-label">Recipients:</span>
                          <span className="detail-value">{scheduled.recipients.length} email(s)</span>
                        </div>
                      </div>
                      
                      <div className="scheduled-actions">
                        <button className="btn btn-outline btn-sm">
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                        <button className="btn btn-secondary btn-sm">
                          <i className="bi bi-play"></i> Run Now
                        </button>
                        <button className="btn btn-danger btn-sm">
                          <i className="bi bi-trash"></i> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="analytics-tab">
                <div className="analytics-charts">
                  <div className="chart-section">
                    <h3>Report Generation Trends</h3>
                    <div className="chart-placeholder">
                      <div className="chart-visual">
                        <div className="chart-bars">
                          {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => (
                            <div key={index} className="chart-bar">
                              <div 
                                className="bar" 
                                style={{ height: `${Math.random() * 80 + 20}%` }}
                              ></div>
                              <div className="bar-label">{month}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="insights-section">
                    <h3>Report Insights</h3>
                    <div className="insights-list">
                      <div className="insight-card">
                        <div className="insight-icon">📊</div>
                        <div className="insight-content">
                          <h4>Most Popular Report</h4>
                          <p>Campaign Performance reports are generated 40% more than others</p>
                        </div>
                      </div>
                      <div className="insight-card">
                        <div className="insight-icon">⏰</div>
                        <div className="insight-content">
                          <h4>Optimal Generation Time</h4>
                          <p>Reports generated in the morning complete 25% faster</p>
                        </div>
                      </div>
                      <div className="insight-card">
                        <div className="insight-icon">📈</div>
                        <div className="insight-content">
                          <h4>Usage Trend</h4>
                          <p>Report generation has increased by 65% in the last quarter</p>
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

      {/* Generate Report Modal */}
      {showGenerateModal && (
        <div className="modal-overlay" onClick={() => setShowGenerateModal(false)}>
          <div className="modal generate-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Generate Report</h3>
              <button 
                className="close-btn"
                onClick={() => setShowGenerateModal(false)}
              >
                <i className="bi bi-x"></i>
              </button>
            </div>
            
            <div className="modal-body">
              {selectedTemplate ? (
                <div className="selected-template">
                  <div className="template-preview">
                    <div className="template-icon-large">{selectedTemplate.icon}</div>
                    <div className="template-info">
                      <h4>{selectedTemplate.name}</h4>
                      <p>{selectedTemplate.description}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="template-selection">
                  <h4>Select Report Template</h4>
                  <div className="template-options">
                    {reportTemplates.slice(0, 3).map(template => (
                      <button 
                        key={template.id}
                        className="template-option"
                        onClick={() => setSelectedTemplate(template)}
                      >
                        <div className="option-icon">{template.icon}</div>
                        <div className="option-name">{template.name}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="generate-options">
                <div className="form-field">
                  <label>Report Period</label>
                  <select>
                    <option value="last-month">Last Month</option>
                    <option value="last-quarter">Last Quarter</option>
                    <option value="last-year">Last Year</option>
                    <option value="custom">Custom Range</option>
                  </select>
                </div>
                
                <div className="form-field">
                  <label>Export Format</label>
                  <select>
                    <option value="pdf">PDF Report</option>
                    <option value="excel">Excel Spreadsheet</option>
                    <option value="csv">CSV Data</option>
                  </select>
                </div>
                
                <div className="form-field">
                  <label>Email Recipients (Optional)</label>
                  <input type="email" placeholder="Enter email addresses" />
                </div>
              </div>
              
              <div className="modal-actions">
                <button className="btn btn-outline" onClick={() => setShowGenerateModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary">
                  <i className="bi bi-play"></i> Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Report Modal */}
      {showScheduleModal && (
        <div className="modal-overlay" onClick={() => setShowScheduleModal(false)}>
          <div className="modal schedule-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Schedule Report</h3>
              <button 
                className="close-btn"
                onClick={() => setShowScheduleModal(false)}
              >
                <i className="bi bi-x"></i>
              </button>
            </div>
            
            <div className="modal-body">
              <div className="schedule-form">
                <div className="form-field">
                  <label>Report Template</label>
                  <select>
                    {reportTemplates.map(template => (
                      <option key={template.id} value={template.id}>
                        {template.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="form-field">
                  <label>Frequency</label>
                  <select>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                  </select>
                </div>
                
                <div className="form-field">
                  <label>Start Date</label>
                  <input type="date" />
                </div>
                
                <div className="form-field">
                  <label>Email Recipients</label>
                  <textarea 
                    rows={3} 
                    placeholder="Enter email addresses (one per line)"
                  ></textarea>
                </div>
              </div>
              
              <div className="modal-actions">
                <button className="btn btn-outline" onClick={() => setShowScheduleModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary">
                  <i className="bi bi-calendar-plus"></i> Schedule Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
