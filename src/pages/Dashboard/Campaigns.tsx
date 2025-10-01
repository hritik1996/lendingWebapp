import { useState } from 'react'
import { Link } from 'react-router-dom'
import DataTable from '../../components/Common/DataTable'
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import './Campaigns.css'

import PageSectionHeader from '../../components/Common/PageSectionHeader'
import './Campaigns.css'

interface Campaign {
  id: string
  title: string
  brand: string
  status: 'draft' | 'active' | 'completed' | 'paused'
  budget: number
  applications: number
  deadline: string
  createdAt: string
  category: string[]
  description: string
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    title: 'Summer Fashion Collection 2024',
    brand: 'Fashion Hub',
    status: 'active',
    budget: 150000,
    applications: 28,
    deadline: '2024-12-30',
    createdAt: '2024-11-01',
    category: ['Fashion', 'Lifestyle'],
    description: 'Promote our new summer collection through Instagram posts and stories'
  },
  {
    id: '2',
    title: 'Tech Product Launch',
    brand: 'TechCorp',
    status: 'active',
    budget: 300000,
    applications: 45,
    deadline: '2024-12-15',
    createdAt: '2024-10-20',
    category: ['Technology', 'Gadgets'],
    description: 'Launch campaign for our new smartphone'
  },
  {
    id: '3',
    title: 'Fitness Challenge 2024',
    brand: 'FitLife',
    status: 'completed',
    budget: 75000,
    applications: 52,
    deadline: '2024-11-30',
    createdAt: '2024-09-15',
    category: ['Fitness', 'Health'],
    description: '30-day fitness challenge with daily workout content'
  }
]

export default function Campaigns() {
  const [campaigns] = useState<Campaign[]>(mockCampaigns)
  const [loading] = useState(false)
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'applied' | 'completed'>('all')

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
      render: (_value: any, row: Campaign) => (
        <div className="campaign-cell">
          <div className="campaignheader mb-0 p-0">
          <Tippy
            content={
              <>
                <strong>Brand:</strong> {row.brand} <br />
                <strong>Description:</strong> {row.description}
              </>
            }
            placement="top"
            animation="scale"
            theme="light"
          >
            <h4 className="campaign-title">{row.title}</h4>
          </Tippy>

          </div>
          {/* <div className="campaign-brand">{row.brand}</div>
          <p className="campaign-description">{row.description}</p> */}
        </div>
      )
    },
    {
      id: 'budget',
      label: 'Budget',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: Campaign) => (
        <div className="budget-cell">
          <Tippy content="Total Budget" placement="top" animation="scale">
          <div className="budget-amount">{formatCurrency(row.budget)}</div>
          </Tippy>
        </div>
      )
    },
    {
      id: 'applications',
      label: 'Applications',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: Campaign) => (
        <div className="applications-cell">
           <Tippy content="Influencers Applied" placement="top" animation="scale">
           <div className="applications-count">{row.applications}</div>
      </Tippy>
        </div>
      )
    },
    {
      id: 'deadline',
      label: 'Deadline',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: Campaign) => {
        const isUrgent = new Date(row.deadline) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        return (
          <div className={`deadline-cell ${isUrgent ? 'urgent' : ''}`}>
           
            <Tippy content={<> {isUrgent && <div className="deadline-warning">⚠️ Due Soon</div>}</>} placement="top" animation="scale">
            <div className="deadline-date">{formatDate(row.deadline)}</div>
        </Tippy>
           
          </div>
        )
      }
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'center' as const,
      render: (_value: any, row: Campaign) => (
        <div className="action-buttons">
          <Tippy content="View" placement="top" animation="scale">
          <Link to={`/dashboard/campaigns/${row.id}`} className="btn btn-outline-primary btn-sm">
            <i className="bi bi-eye"></i>
          </Link>
      </Tippy>
         
          {row.status === 'active' && (
            <Tippy content="Apply" placement="top" animation="scale">
            <button className="btn btn-primary btn-sm">
              <i className="bi bi-send"></i> 
            </button>
        </Tippy>
            
          )}
        </div>
      )
    }
  ]

  const filteredCampaigns = campaigns.filter(campaign => {
    if (activeTab === 'all') return true
    if (activeTab === 'active') return campaign.status === 'active'
    if (activeTab === 'completed') return campaign.status === 'completed'
    return false
  })

  const tabCounts = {
    all: campaigns.length,
    active: campaigns.filter(c => c.status === 'active').length,
    applied: 12, // Mock data
    completed: campaigns.filter(c => c.status === 'completed').length
  }

  return (
    <div className="campaigns-page">
      <PageSectionHeader
        title="Campaigns"
        subtitle="Discover and apply for brand campaigns that match your content style"
        icon="bi bi-megaphone"
        actions={(
          <>
            <button className="btn btn-outline"><i className="bi bi-funnel"></i> Filters</button>
            <Link to="/dashboard/campaigns/create" className="btn btn-primary"><i className="bi bi-plus"></i> Create Campaign</Link>
          </>
        )}
      />

      <div className="campaigns-content">
        {/* Campaign Stats */}
        <div className="campaign-stats">
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon active">
              <i className="bi bi-megaphone"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{tabCounts.active}</div>
              <div className="stat-label text-white">Active Campaigns</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon applied">
              <i className="bi bi-send"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{tabCounts.applied}</div>
              <div className="stat-label text-white">Applied</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon completed">
              <i className="bi bi-check-circle"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{tabCounts.completed}</div>
              <div className="stat-label text-white">Completed</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon earnings">
              <i className="bi bi-currency-rupee"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">₹45K</div>
              <div className="stat-label text-white ">Total Earnings</div>
            </div>
          </div>
        </div>

        {/* Campaign Tabs */}
        <div className="campaign-tabs">
          {Object.entries(tabCounts).map(([tab, count]) => (
            <button
              key={tab}
              className={`tab-button ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab as any)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} ({count})
            </button>
          ))}
        </div>

        {/* Modern Campaigns Section Header */}
        <div 
          className="campaigns-section-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            margin: '1.5rem 0',
            padding: '1.25rem',
            background: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '0.75rem',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div className="section-title-area">
            <h3 className="section-title" style={{ margin: 0, fontSize: '1.125rem', fontWeight: '600', color: '#1f2937' }}>
              Campaigns
            </h3>
            <span className="section-subtitle" style={{ fontSize: '0.875rem', color: '#6b7280', marginLeft: '0.5rem' }}>
              {filteredCampaigns.length} results
            </span>
          </div>
          
          <div className="section-controls" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div className="search-control">
              <div className="search-input-wrapper" style={{ position: 'relative' }}>
                <i className="bi bi-search" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '0.875rem' }}></i>
                <input 
                  type="text" 
                  className="search-input"
                  placeholder="Search campaigns..."
                  aria-label="Search campaigns"
                  style={{
                    paddingLeft: '2.5rem',
                    paddingRight: '1rem',
                    paddingTop: '0.5rem',
                    paddingBottom: '0.5rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    width: '200px',
                    minWidth: '150px'
                  }}
                />
              </div>
            </div>
            
            <div className="sort-control" style={{ position: 'relative' }}>
              <select 
                className="sort-select" 
                aria-label="Sort campaigns"
                style={{
                  appearance: 'none',
                  padding: '0.5rem 2rem 0.5rem 0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  background: 'white',
                  cursor: 'pointer'
                }}
              >
                <option value="newest">Newest</option>
                <option value="budget-high">Budget (High→Low)</option>
                <option value="budget-low">Budget (Low→High)</option>
                <option value="deadline">Deadline (Sooner)</option>
                <option value="applicants">Most Applied</option>
              </select>
              <i className="bi bi-chevron-down" style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '0.75rem', pointerEvents: 'none' }}></i>
            </div>
            
            <div className="view-toggle" style={{ display: 'flex', border: '1px solid #d1d5db', borderRadius: '0.5rem', overflow: 'hidden' }}>
              <button 
                className="view-btn" 
                aria-label="Grid view" 
                title="Grid view"
                style={{
                  padding: '0.5rem 0.75rem',
                  border: 'none',
                  background: '#f9fafb',
                  color: '#6b7280',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                <i className="bi bi-grid-3x3-gap"></i>
              </button>
              <button 
                className="view-btn active" 
                aria-label="List view" 
                title="List view"
                style={{
                  padding: '0.5rem 0.75rem',
                  border: 'none',
                  background: '#E4004B',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                <i className="bi bi-list"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Campaigns Table */}
        <DataTable
          columns={tableColumns}
          data={filteredCampaigns}
          loading={loading}
          emptyMessage={`No ${activeTab} campaigns found`}
          pagination={{
            currentPage: 1,
            totalPages: 3,
            pageSize: 10,
            totalItems: filteredCampaigns.length,
            onPageChange: (page) => console.log('Page:', page)
          }}
        />
      </div>
    </div>
  )
}
