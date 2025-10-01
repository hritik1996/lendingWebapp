import { useState } from 'react'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import DataTable from '../../components/Common/DataTable'
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import './SentEmails.css'

interface SentEmail {
  id: string
  recipient: {
    name: string
    email: string
    company?: string
    role: 'brand' | 'influencer' | 'admin'
  }
  subject: string
  preview: string
  sentDate: string
  status: 'sent' | 'delivered' | 'read' | 'replied' | 'failed'
  priority: 'normal' | 'high' | 'urgent'
  attachments?: number
  campaign?: {
    title: string
    id: string
  }
  template?: string
  readAt?: string
  repliedAt?: string
}

const mockSentEmails: SentEmail[] = [
  {
    id: '1',
    recipient: {
      name: 'Sarah Johnson',
      email: 'sarah@fashionhub.com',
      company: 'Fashion Hub',
      role: 'brand'
    },
    subject: 'Re: Collaboration Proposal - Summer Collection 2024',
    preview: 'Thank you for considering me for your summer collection campaign. I would love to discuss the details further...',
    sentDate: '2024-11-10T14:30:00Z',
    status: 'read',
    priority: 'high',
    attachments: 1,
    campaign: {
      title: 'Summer Fashion Collection 2024',
      id: 'camp-1'
    },
    template: 'collaboration_response',
    readAt: '2024-11-10T15:45:00Z'
  },
  {
    id: '2',
    recipient: {
      name: 'Michael Chen',
      email: 'michael@techcorp.com',
      company: 'TechCorp',
      role: 'brand'
    },
    subject: 'Campaign Progress Update',
    preview: 'Here is the progress update for the tech product launch campaign. I have completed the first phase...',
    sentDate: '2024-11-09T10:15:00Z',
    status: 'replied',
    priority: 'normal',
    campaign: {
      title: 'Tech Product Launch',
      id: 'camp-2'
    },
    template: 'progress_update',
    readAt: '2024-11-09T11:30:00Z',
    repliedAt: '2024-11-09T16:20:00Z'
  },
  {
    id: '3',
    recipient: {
      name: 'Amanda Rodriguez',
      email: 'amanda@fitlife.com',
      company: 'FitLife',
      role: 'brand'
    },
    subject: 'Content Submission for Review',
    preview: 'Please find attached the content for your fitness challenge campaign. I have included both Instagram posts and stories...',
    sentDate: '2024-11-08T16:45:00Z',
    status: 'delivered',
    priority: 'normal',
    attachments: 3,
    campaign: {
      title: 'Fitness Challenge 2024',
      id: 'camp-3'
    },
    template: 'content_submission'
  },
  {
    id: '4',
    recipient: {
      name: 'David Park',
      email: 'david@wanderlust.com',
      company: 'WanderLust',
      role: 'brand'
    },
    subject: 'Rate Negotiation Response',
    preview: 'Thank you for your offer. After reviewing the campaign requirements, I would like to propose the following adjustments...',
    sentDate: '2024-11-07T12:00:00Z',
    status: 'read',
    priority: 'high',
    template: 'rate_negotiation',
    readAt: '2024-11-07T14:30:00Z'
  },
  {
    id: '5',
    recipient: {
      name: 'Lisa Thompson',
      email: 'lisa@beautyco.com',
      company: 'Beauty Co',
      role: 'brand'
    },
    subject: 'Campaign Application',
    preview: 'I am very interested in your beauty product campaign and would love to be part of it. Here is my proposal...',
    sentDate: '2024-11-06T09:30:00Z',
    status: 'failed',
    priority: 'normal',
    template: 'campaign_application'
  }
]

const emailTemplates = [
  { id: 'collaboration_response', name: 'Collaboration Response', category: 'Proposals' },
  { id: 'progress_update', name: 'Progress Update', category: 'Campaign' },
  { id: 'content_submission', name: 'Content Submission', category: 'Campaign' },
  { id: 'rate_negotiation', name: 'Rate Negotiation', category: 'Business' },
  { id: 'campaign_application', name: 'Campaign Application', category: 'Proposals' },
  { id: 'follow_up', name: 'Follow Up', category: 'General' },
  { id: 'thank_you', name: 'Thank You', category: 'General' }
]

export default function SentEmails() {
  const [sentEmails] = useState<SentEmail[]>(mockSentEmails)
  const [loading] = useState(false)
  const [activeFilter, setActiveFilter] = useState<'all' | 'sent' | 'delivered' | 'read' | 'replied' | 'failed'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showCompose, setShowCompose] = useState(false)

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) return 'Today'
    if (diffDays === 2) return 'Yesterday'
    if (diffDays <= 7) return `${diffDays - 1} days ago`
    
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short'
    })
  }

  const getStatusBadge = (status: SentEmail['status']) => {
    const statusConfig = {
      sent: { label: 'Sent', className: 'status-sent'},
      delivered: { label: 'Delivered', className: 'status-delivered'},
      read: { label: 'Read', className: 'status-read', },
      replied: { label: 'Replied', className: 'status-replied' },
      failed: { label: 'Failed', className: 'status-failed'}
    }
    
    const config = statusConfig[status]
    return (
      <span className={` ${config.className}`}>
        {config.label}
      </span>
    )
  }

  const tableColumns = [
    {
      id: 'recipient',
      label: 'Recipient',
      sortable: true,
      width: '300px',
      render: (_value: any, row: SentEmail) => (
        <div className="recipient-cell">
          <div className="recipient-header">
            <div className="recipient-info">
            <Tippy content={<>{row.recipient.company && (
                <span className="recipient-company">{row.recipient.company}</span>
              )}</>} placement="top" animation="scale">
                <span className="recipient-name">{row.recipient.name}</span>
            </Tippy>
              <div className="recipient-email">{row.recipient.email}</div>
            </div>          
          </div>
        </div>
      )
    },
    {
      id: 'subject',
      label: 'Subject & Content',
      sortable: true,
      width: '350px',
      render: (_value: any, row: SentEmail) => (
        <div className="subject-cell">
          <div className="subject-header">
          <Tippy content={<> <div className="email-preview">{row.preview}</div></>} placement="top" animation="scale">
                <h4 className="email-subject">{row.subject}</h4>
            </Tippy>
            {/* <div className="email-meta">
              {getPriorityIcon(row.priority)}
              {row.attachments && (
                <span className="attachment-count">
                  <i className="bi bi-paperclip"></i> {row.attachments}
                </span>
              )}
            </div> */}
          </div>
         
          {/* <div>
          {row.campaign && (
            <div className="campaign-tag">
              <i className="bi bi-tag"></i>
              <span>{row.campaign.title}</span>
            </div>
          )}
          {row.template && (
            <div className="template-tag">
              <i className="bi bi-file-text"></i>
              <span>{emailTemplates.find(t => t.id === row.template)?.name}</span>
            </div>
          )}
          </div> */}
        </div>
      )
    },
    {
      id: 'sentDate',
      label: 'Sent Date',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: SentEmail) => (
        <div className="date-cell">
          <Tippy content={<> <div className="date-time">
            {new Date(row.sentDate).toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div></>} placement="top" animation="scale">
          <div className="date-value">{formatTimestamp(row.sentDate)}</div>
            </Tippy>
        </div>
      )
    },
    {
      id: 'status',
      label: 'Status',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: SentEmail) => (
        <div className="status-cell">
          
          {getStatusBadge(row.status)}
          {row.readAt && (
            <div className="read-time">
              Read: {formatTimestamp(row.readAt)}
            </div>
          )}
          {row.repliedAt && (
            <div className="reply-time">
              Replied: {formatTimestamp(row.repliedAt)}
            </div>
          )}
        </div>
      )
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'center' as const,
      render: (_value: any, row: SentEmail) => (
        <div className="action-buttons">

              <Tippy content={<> View</>} placement="top" animation="scale">
              <button className="btn btn-outline btn-sm">
              <i className="bi bi-eye"></i> 
            </button>
            </Tippy>
          
          {row.status === 'failed' && (
             <Tippy content={<>Resend</>} placement="top" animation="scale">
             <button className="btn btn-primary btn-sm">
              <i className="bi bi-arrow-repeat"></i> 
            </button>
           </Tippy>
            
            
          )}
          {row.status === 'read' && !row.repliedAt && (
             <Tippy content={<>Follow Up</>} placement="top" animation="scale">
              <button className="btn btn-primary btn-sm">
              <i className="bi bi-reply"></i> 
            </button>
           </Tippy>
          )}
        </div>
      )
    }
  ]

  const filteredEmails = sentEmails.filter(email => {
    // Search filter
    if (searchQuery) {
      const searchLower = searchQuery.toLowerCase()
      const matchesSearch = 
        email.subject.toLowerCase().includes(searchLower) ||
        email.recipient.name.toLowerCase().includes(searchLower) ||
        email.recipient.email.toLowerCase().includes(searchLower) ||
        email.preview.toLowerCase().includes(searchLower)
      
      if (!matchesSearch) return false
    }

    // Status filter
    if (activeFilter === 'all') return true
    return email.status === activeFilter
  })

  const stats = {
    total: sentEmails.length,
    sent: sentEmails.filter(e => e.status === 'sent').length,
    delivered: sentEmails.filter(e => e.status === 'delivered').length,
    read: sentEmails.filter(e => e.status === 'read').length,
    replied: sentEmails.filter(e => e.status === 'replied').length,
    failed: sentEmails.filter(e => e.status === 'failed').length
  }

  return (
    <div className="sent-emails-page" data-testid="sent-emails-page">
      <PageSectionHeader
        title="Sent Emails"
        subtitle="Track your outgoing messages and monitor delivery status"
        icon="bi bi-send"
        badge={`${stats.total} Sent`}
        actions={(
          <>
            <button className="btn btn-outline">
              <i className="bi bi-template"></i> Templates
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => setShowCompose(true)}
            >
              <i className="bi bi-plus"></i> Compose Email
            </button>
          </>
        )}
      />

      <div className="sent-emails-content">
        {/* Email Stats */}
        <div className="email-stats">
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg total">
              <i className="bi bi-envelope"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.total}</div>
              <div className="stat-label text-white">Total Sent</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg delivered">
              <i className="bi bi-check-circle"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.delivered + stats.read + stats.replied}</div>
              <div className="stat-label text-white">Delivered</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg read">
              <i className="bi bi-eye"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.read + stats.replied}</div>
              <div className="stat-label text-white">Opened</div>
            </div>
          </div>
          
          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg replied">
              <i className="bi bi-reply"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.replied}</div>
              <div className="stat-label text-white">Replied</div>
            </div>
          </div>

          <div className="card-box bg-sec border-radius-md">
            <div className="stat-icon icon-color-bg failed">
              <i className="bi bi-exclamation-circle"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{stats.failed}</div>
              <div className="stat-label text-white">Failed</div>
            </div>
          </div>
        </div>

        {/* Email Templates Quick Access */}
        <div className="templates-section">
          <h3>Quick Templates</h3>
          <div className="templates-grid">
            {emailTemplates.slice(0, 4).map(template => (
              <button key={template.id} className="template-card">
                <div className="template-icon">
                  <i className="bi bi-file-text"></i>
                </div>
                <div className="template-info">
                  <div className="template-name">{template.name}</div>
                  <div className="template-category">{template.category}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Email Filters */}
        <div className="email-filters">
          <div className="filters-header align-baseline gap-2 justify-content-start">
            <h3>Filter Emails</h3>
            <div className="search-box mb-0">
              <i className="bi bi-search search-icon"></i>
              <input
                type="text"
                placeholder="Search emails..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
          
          <div className="filter-tabs">
            {[
              { key: 'all', label: 'All', count: stats.total },
              { key: 'sent', label: 'Sent', count: stats.sent },
              { key: 'delivered', label: 'Delivered', count: stats.delivered },
              { key: 'read', label: 'Read', count: stats.read },
              { key: 'replied', label: 'Replied', count: stats.replied },
              { key: 'failed', label: 'Failed', count: stats.failed }
            ].map(filter => (
              <button
                key={filter.key}
                className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.key as any)}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>

        {/* Sent Emails Table */}
        <DataTable
          columns={tableColumns}
          data={filteredEmails}
          loading={loading}
          emptyMessage={`No ${activeFilter} emails found`}
          pagination={{
            currentPage: 1,
            totalPages: 2,
            pageSize: 10,
            totalItems: filteredEmails.length,
            onPageChange: (page) => console.log('Page:', page)
          }}
        />
      </div>

      {/* Compose Email Modal */}
      {showCompose && (
        <div className="compose-modal-overlay" onClick={() => setShowCompose(false)}>
          <div className="compose-modal" onClick={e => e.stopPropagation()}>
            <div className="compose-header">
              <h3>Compose Email</h3>
              <button 
                className="close-btn"
                onClick={() => setShowCompose(false)}
              >
                <i className="bi bi-x"></i>
              </button>
            </div>
            
            <div className="compose-body">
              <div className="compose-field">
                <label>To:</label>
                <input type="email" placeholder="recipient@example.com" />
              </div>
              
              <div className="compose-field">
                <label>Subject:</label>
                <input type="text" placeholder="Email subject" />
              </div>
              
              <div className="compose-field">
                <label>Template:</label>
                <select>
                  <option value="">Select template (optional)</option>
                  {emailTemplates.map(template => (
                    <option key={template.id} value={template.id}>
                      {template.name} - {template.category}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="compose-field">
                <label>Message:</label>
                <textarea 
                  rows={8} 
                  placeholder="Type your message here..."
                ></textarea>
              </div>
              
              <div className="compose-actions">
                <button className="btn btn-outline" onClick={() => setShowCompose(false)}>
                  Cancel
                </button>
                <button className="btn btn-secondary">
                  <i className="bi bi-save"></i> Save Draft
                </button>
                <button className="btn btn-primary">
                  <i className="bi bi-send"></i> Send Email
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
