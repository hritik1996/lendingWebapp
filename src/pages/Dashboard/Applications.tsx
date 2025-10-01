import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import DataTable from '../../components/Common/DataTable'
import './Applications.css'

interface Application {
  id: string
  campaign: {
    title: string
    brand: string
    budget: number
    category: string[]
  }
  status: 'pending' | 'approved' | 'rejected' | 'in_progress' | 'completed'
  appliedDate: string
  proposedRate: number
  message?: string
  deadline?: string
  responseDate?: string
}

const mockApplications: Application[] = [
  {
    id: '1',
    campaign: {
      title: 'Summer Fashion Collection 2024',
      brand: 'Fashion Hub',
      budget: 150000,
      category: ['Fashion', 'Lifestyle']
    },
    status: 'approved',
    appliedDate: '2024-11-01',
    proposedRate: 15000,
    message: 'Excited to work with your brand!',
    deadline: '2024-12-30',
    responseDate: '2024-11-03'
  },
  {
    id: '2',
    campaign: {
      title: 'Tech Product Launch',
      brand: 'TechCorp',
      budget: 300000,
      category: ['Technology', 'Gadgets']
    },
    status: 'pending',
    appliedDate: '2024-11-05',
    proposedRate: 25000,
    message: 'I love tech products and have great engagement with tech audience'
  },
  {
    id: '3',
    campaign: {
      title: 'Fitness Challenge 2024',
      brand: 'FitLife',
      budget: 75000,
      category: ['Fitness', 'Health']
    },
    status: 'in_progress',
    appliedDate: '2024-10-20',
    proposedRate: 12000,
    deadline: '2024-11-25',
    responseDate: '2024-10-22'
  },
  {
    id: '4',
    campaign: {
      title: 'Food Festival Promotion',
      brand: 'Foodie Paradise',
      budget: 50000,
      category: ['Food', 'Lifestyle']
    },
    status: 'completed',
    appliedDate: '2024-09-15',
    proposedRate: 8000,
    deadline: '2024-10-15',
    responseDate: '2024-09-18'
  },
  {
    id: '5',
    campaign: {
      title: 'Travel Destination Campaign',
      brand: 'WanderLust',
      budget: 200000,
      category: ['Travel', 'Lifestyle']
    },
    status: 'rejected',
    appliedDate: '2024-10-10',
    proposedRate: 20000,
    responseDate: '2024-10-15'
  }
]

export default function Applications() {
  const [applications] = useState<Application[]>(mockApplications)
  const [loading] = useState(false)
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'in_progress' | 'completed' | 'rejected'>('all')

  const getStatusBadge = (status: Application['status']) => {
    const statusConfig = {
      pending: { label: 'Pending', className: 'status-pending' },
      approved: { label: 'Approved', className: 'status-approved' },
      rejected: { label: 'Rejected', className: 'status-rejected' },
      in_progress: { label: 'In Progress', className: 'status-in-progress' },
      completed: { label: 'Completed', className: 'status-completed' }
    }
    
    const config = statusConfig[status]
    return <span className={`status-badge ${config.className}`}>{config.label}</span>
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const tableColumns = [
    {
      id: 'campaign',
      label: 'Campaign',
      sortable: true,
      width: '350px',
      render: (_value: any, row: Application) => (
        <div className="campaign-cell">
          <div className="campaign-header">
            <h4 className="campaign-title">{row.campaign.title}</h4>
            {getStatusBadge(row.status)}
          </div>
          <div className="campaign-brand">{row.campaign.brand}</div>
          <div className="campaign-categories">
            {row.campaign.category.map(cat => (
              <span key={cat} className="category-tag">{cat}</span>
            ))}
          </div>
          <div className="campaign-budget">Budget: {formatCurrency(row.campaign.budget)}</div>
        </div>
      )
    },
    {
      id: 'appliedDate',
      label: 'Applied Date',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: Application) => (
        <div className="date-cell">
          <div className="date-value">{formatDate(row.appliedDate)}</div>
          <div className="date-label">Application Date</div>
        </div>
      )
    },
    {
      id: 'proposedRate',
      label: 'Proposed Rate',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: Application) => (
        <div className="rate-cell">
          <div className="rate-amount">{formatCurrency(row.proposedRate)}</div>
          <div className="rate-label">Your Proposal</div>
        </div>
      )
    },
    {
      id: 'timeline',
      label: 'Timeline',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: Application) => {
        const hasDeadline = row.deadline
        const isUrgent = hasDeadline && row.deadline && new Date(row.deadline) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        
        return (
          <div className="timeline-cell">
            {hasDeadline ? (
              <>
                <div className={`deadline-date ${isUrgent ? 'urgent' : ''}`}>
                  Due: {formatDate(row.deadline!)}
                </div>
                {isUrgent && <div className="deadline-warning">⚠️ Due Soon</div>}
              </>
            ) : (
              <div className="no-deadline">Pending Response</div>
            )}
            {row.responseDate && (
              <div className="response-date">
                Responded: {formatDate(row.responseDate)}
              </div>
            )}
          </div>
        )
      }
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'center' as const,
      render: (_value: any, row: Application) => (
        <div className="action-buttons">
          <Link to={`/dashboard/applications/${row.id}`} className="btn btn-outline btn-sm">
            <i className="bi bi-eye"></i> View
          </Link>
          {row.status === 'pending' && (
            <button className="btn btn-outline btn-sm">
              <i className="bi bi-pencil"></i> Edit
            </button>
          )}
          {row.status === 'approved' && (
            <button className="btn btn-primary btn-sm">
              <i className="bi bi-play"></i> Start
            </button>
          )}
        </div>
      )
    }
  ]

  const filteredApplications = applications.filter(app => {
    if (activeTab === 'all') return true
    return app.status === activeTab
  })

  const tabCounts = {
    all: applications.length,
    pending: applications.filter(a => a.status === 'pending').length,
    approved: applications.filter(a => a.status === 'approved').length,
    in_progress: applications.filter(a => a.status === 'in_progress').length,
    completed: applications.filter(a => a.status === 'completed').length,
    rejected: applications.filter(a => a.status === 'rejected').length
  }

  const totalEarnings = applications
    .filter(a => a.status === 'completed')
    .reduce((sum, a) => sum + a.proposedRate, 0)

  return (
    <div className="applications-page">
      <PageSectionHeader
        title="My Applications"
        subtitle="Track your campaign applications and manage ongoing collaborations"
        icon="bi bi-file-earmark-text"
        badge={`${applications.length} Total`}
        actions={(
          <>
            <button className="btn btn-outline">
              <i className="bi bi-funnel"></i> Filter
            </button>
            <Link to="/dashboard/search" className="btn btn-primary">
              <i className="bi bi-plus"></i> Apply to Campaigns
            </Link>
          </>
        )}
      />

      <div className="applications-content">
        {/* Application Stats */}
        <div className="application-stats">
          <div className="stat-card">
            <div className="stat-icon pending">
              <i className="bi bi-clock"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{tabCounts.pending}</div>
              <div className="stat-label">Pending Review</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon approved">
              <i className="bi bi-check-circle"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{tabCounts.approved}</div>
              <div className="stat-label">Approved</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon in-progress">
              <i className="bi bi-play-circle"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{tabCounts.in_progress}</div>
              <div className="stat-label">In Progress</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon earnings">
              <i className="bi bi-currency-rupee"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value">{formatCurrency(totalEarnings)}</div>
              <div className="stat-label">Total Earned</div>
            </div>
          </div>
        </div>

        {/* Application Status Tabs */}
        <div className="application-tabs">
          {Object.entries(tabCounts).map(([tab, count]) => (
            <button
              key={tab}
              className={`tab-button ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab as any)}
            >
              {tab === 'in_progress' ? 'In Progress' : tab.charAt(0).toUpperCase() + tab.slice(1)} ({count})
            </button>
          ))}
        </div>

        {/* Applications Table */}
        <DataTable
          columns={tableColumns}
          data={filteredApplications}
          loading={loading}
          emptyMessage={`No ${activeTab} applications found`}
          pagination={{
            currentPage: 1,
            totalPages: 2,
            pageSize: 10,
            totalItems: filteredApplications.length,
            onPageChange: (page) => console.log('Page:', page)
          }}
        />
      </div>
    </div>
  )
}
