import { useState } from 'react'
import PageSectionHeader from '../../components/Common/PageSectionHeader'
import DataTable from '../../components/Common/DataTable'
import './Payments.css'

interface PaymentTransaction {
  id: string
  type: 'incoming' | 'outgoing' | 'withdrawal' | 'refund' | 'fee'
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed' | 'cancelled' | 'processing'
  description: string
  campaign?: {
    id: string
    name: string
    brand: string
  }
  paymentMethod?: {
    type: 'bank' | 'paypal' | 'stripe' | 'razorpay' | 'upi'
    last4?: string
    name: string
  }
  date: string
  fee?: number
  reference: string
  recipient?: {
    name: string
    email: string
  }
  invoice?: {
    id: string
    downloadUrl: string
  }
}

interface PaymentMethod {
  id: string
  type: 'bank' | 'paypal' | 'stripe' | 'razorpay' | 'upi' | 'card'
  name: string
  details: {
    last4?: string
    bankName?: string
    accountType?: string
    email?: string
    upiId?: string
    cardType?: string
    expiryDate?: string
  }
  isDefault: boolean
  isVerified: boolean
  addedDate: string
  lastUsed?: string
}

interface Invoice {
  id: string
  number: string
  amount: number
  currency: string
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  issueDate: string
  dueDate: string
  paidDate?: string
  campaign: {
    id: string
    name: string
    brand: string
  }
  client: {
    name: string
    email: string
    company?: string
  }
  items: {
    description: string
    quantity: number
    rate: number
    amount: number
  }
  tax?: number
  discount?: number
  notes?: string
  downloadUrl?: string
}

const mockTransactions: PaymentTransaction[] = [
  {
    id: '1',
    type: 'incoming',
    amount: 15000,
    currency: 'INR',
    status: 'completed',
    description: 'Payment for Summer Fashion Campaign',
    campaign: {
      id: 'camp-1',
      name: 'Summer Fashion Collection',
      brand: 'Fashion Hub'
    },
    paymentMethod: {
      type: 'razorpay',
      name: 'Razorpay'
    },
    date: '2024-11-08T14:30:00Z',
    fee: 300,
    reference: 'TXN-2024-001234',
    recipient: {
      name: 'Fashion Hub Inc.',
      email: 'payments@fashionhub.com'
    },
    invoice: {
      id: 'INV-2024-001',
      downloadUrl: '/api/invoices/INV-2024-001.pdf'
    }
  },
  {
    id: '2',
    type: 'incoming',
    amount: 12000,
    currency: 'INR',
    status: 'pending',
    description: 'Payment for Tech Product Review',
    campaign: {
      id: 'camp-2',
      name: 'Tech Product Launch',
      brand: 'TechCorp'
    },
    paymentMethod: {
      type: 'bank',
      name: 'Bank Transfer'
    },
    date: '2024-11-07T10:15:00Z',
    reference: 'TXN-2024-001235',
    recipient: {
      name: 'TechCorp Ltd.',
      email: 'finance@techcorp.com'
    }
  },
  {
    id: '3',
    type: 'withdrawal',
    amount: 8500,
    currency: 'INR',
    status: 'processing',
    description: 'Withdrawal to Bank Account',
    paymentMethod: {
      type: 'bank',
      last4: '1234',
      name: 'HDFC Bank - ***1234'
    },
    date: '2024-11-06T16:45:00Z',
    fee: 50,
    reference: 'WTH-2024-000456'
  },
  {
    id: '4',
    type: 'incoming',
    amount: 18000,
    currency: 'INR',
    status: 'completed',
    description: 'Payment for Fitness Challenge Campaign',
    campaign: {
      id: 'camp-3',
      name: 'Fitness Challenge 2024',
      brand: 'FitLife'
    },
    paymentMethod: {
      type: 'upi',
      name: 'UPI Payment'
    },
    date: '2024-11-05T12:20:00Z',
    fee: 180,
    reference: 'TXN-2024-001236',
    invoice: {
      id: 'INV-2024-002',
      downloadUrl: '/api/invoices/INV-2024-002.pdf'
    }
  },
  {
    id: '5',
    type: 'refund',
    amount: 5000,
    currency: 'INR',
    status: 'completed',
    description: 'Refund for cancelled campaign',
    campaign: {
      id: 'camp-4',
      name: 'Holiday Campaign',
      brand: 'Retail Store'
    },
    date: '2024-11-04T09:30:00Z',
    reference: 'REF-2024-000123'
  },
  {
    id: '6',
    type: 'fee',
    amount: 250,
    currency: 'INR',
    status: 'completed',
    description: 'Platform service fee',
    date: '2024-11-03T18:00:00Z',
    reference: 'FEE-2024-000789'
  }
]

const mockPaymentMethods: PaymentMethod[] = [
  {
    id: '1',
    type: 'bank',
    name: 'HDFC Bank - Savings',
    details: {
      last4: '1234',
      bankName: 'HDFC Bank',
      accountType: 'Savings'
    },
    isDefault: true,
    isVerified: true,
    addedDate: '2024-01-15T10:00:00Z',
    lastUsed: '2024-11-06T16:45:00Z'
  },
  {
    id: '2',
    type: 'upi',
    name: 'UPI - Google Pay',
    details: {
      upiId: 'user@googlepay'
    },
    isDefault: false,
    isVerified: true,
    addedDate: '2024-02-20T14:30:00Z',
    lastUsed: '2024-11-05T12:20:00Z'
  },
  {
    id: '3',
    type: 'paypal',
    name: 'PayPal Account',
    details: {
      email: 'user@example.com'
    },
    isDefault: false,
    isVerified: true,
    addedDate: '2024-03-10T09:15:00Z',
    lastUsed: '2024-10-28T11:45:00Z'
  },
  {
    id: '4',
    type: 'card',
    name: 'Visa Credit Card',
    details: {
      last4: '5678',
      cardType: 'Visa',
      expiryDate: '12/26'
    },
    isDefault: false,
    isVerified: false,
    addedDate: '2024-10-01T16:20:00Z'
  }
]

const mockInvoices: Invoice[] = [
  {
    id: '1',
    number: 'INV-2024-001',
    amount: 15000,
    currency: 'INR',
    status: 'paid',
    issueDate: '2024-11-01T00:00:00Z',
    dueDate: '2024-11-15T00:00:00Z',
    paidDate: '2024-11-08T14:30:00Z',
    campaign: {
      id: 'camp-1',
      name: 'Summer Fashion Collection',
      brand: 'Fashion Hub'
    },
    client: {
      name: 'Fashion Hub Inc.',
      email: 'payments@fashionhub.com',
      company: 'Fashion Hub Inc.'
    },
    items: {
      description: 'Instagram Posts & Stories - Summer Fashion Campaign',
      quantity: 5,
      rate: 3000,
      amount: 15000
    },
    downloadUrl: '/api/invoices/INV-2024-001.pdf'
  },
  {
    id: '2',
    number: 'INV-2024-002',
    amount: 18000,
    currency: 'INR',
    status: 'paid',
    issueDate: '2024-10-25T00:00:00Z',
    dueDate: '2024-11-10T00:00:00Z',
    paidDate: '2024-11-05T12:20:00Z',
    campaign: {
      id: 'camp-3',
      name: 'Fitness Challenge 2024',
      brand: 'FitLife'
    },
    client: {
      name: 'FitLife Corp.',
      email: 'billing@fitlife.com',
      company: 'FitLife Corporation'
    },
    items: {
      description: 'YouTube Video & Social Media Promotion - Fitness Challenge',
      quantity: 1,
      rate: 18000,
      amount: 18000
    },
    downloadUrl: '/api/invoices/INV-2024-002.pdf'
  },
  {
    id: '3',
    number: 'INV-2024-003',
    amount: 12000,
    currency: 'INR',
    status: 'sent',
    issueDate: '2024-11-05T00:00:00Z',
    dueDate: '2024-11-20T00:00:00Z',
    campaign: {
      id: 'camp-2',
      name: 'Tech Product Launch',
      brand: 'TechCorp'
    },
    client: {
      name: 'TechCorp Ltd.',
      email: 'finance@techcorp.com',
      company: 'TechCorp Limited'
    },
    items: {
      description: 'Product Review Video & Social Media Coverage',
      quantity: 1,
      rate: 12000,
      amount: 12000
    }
  }
]

export default function Payments() {
  const [transactions] = useState<PaymentTransaction[]>(mockTransactions)
  const [paymentMethods] = useState<PaymentMethod[]>(mockPaymentMethods)
  const [invoices] = useState<Invoice[]>(mockInvoices)
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'methods' | 'invoices' | 'analytics'>('overview')
  const [transactionFilter, setTransactionFilter] = useState<'all' | 'incoming' | 'outgoing' | 'pending'>('all')
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)
  const [showAddMethodModal, setShowAddMethodModal] = useState(false)

  const formatCurrency = (amount: number, currency: string = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const getTransactionIcon = (type: PaymentTransaction['type']) => {
    switch (type) {
      case 'incoming': return '💰'
      case 'outgoing': return '💸'
      case 'withdrawal': return '🏦'
      case 'refund': return '↩️'
      case 'fee': return '💳'
      default: return '💵'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': case 'paid': return '✅'
      case 'pending': case 'sent': return '⏳'
      case 'processing': return '🔄'
      case 'failed': case 'cancelled': return '❌'
      case 'overdue': return '⚠️'
      default: return '📄'
    }
  }

  const getPaymentMethodIcon = (type: PaymentMethod['type']) => {
    switch (type) {
      case 'bank': return '🏦'
      case 'upi': return '📱'
      case 'paypal': return '💙'
      case 'stripe': return '💜'
      case 'razorpay': return '💚'
      case 'card': return '💳'
      default: return '💰'
    }
  }

  const filteredTransactions = transactions.filter(transaction => {
    if (transactionFilter === 'all') return true
    if (transactionFilter === 'incoming') return transaction.type === 'incoming'
    if (transactionFilter === 'outgoing') return ['outgoing', 'withdrawal', 'fee'].includes(transaction.type)
    if (transactionFilter === 'pending') return transaction.status === 'pending'
    return true
  })

  const transactionTableColumns = [
    {
      id: 'transaction',
      label: 'Transaction Details',
      sortable: true,
      width: '350px',
      render: (_value: any, row: PaymentTransaction) => (
        <div className="transaction-cell">
          <div className="transaction-header">
            <div className="transaction-type">
              <span className="type-icon">{getTransactionIcon(row.type)}</span>
              <span className="type-label">{row.type}</span>
            </div>
            <div className="transaction-status">
              <span className="status-icon">{getStatusIcon(row.status)}</span>
              <span className={`status-label ${row.status}`}>{row.status}</span>
            </div>
          </div>
          <h4 className="transaction-description">{row.description}</h4>

          {/* <Tippy content="Total Budget" placement="top" animation="scale">
          <div className="budget-amount">{formatCurrency(row.budget)}</div>
          </Tippy> */}
          {row.campaign && (
            <div className="campaign-info">
              <span className="campaign-name">{row.campaign.name}</span>
              <span className="brand-name">by {row.campaign.brand}</span>
            </div>
          )}
          <div className="transaction-meta">
            <span className="reference">Ref: {row.reference}</span>
            {row.paymentMethod && (
              <span className="payment-method">
                {getPaymentMethodIcon(row.paymentMethod.type)} {row.paymentMethod.name}
              </span>
            )}
          </div>
        </div>
      )
    },
    {
      id: 'amount',
      label: 'Amount',
      sortable: true,
      align: 'right' as const,
      render: (_value: any, row: PaymentTransaction) => (
        <div className="amount-cell">
          <div className={`amount-value ${row.type}`}>
            {row.type === 'incoming' ? '+' : '-'}{formatCurrency(row.amount, row.currency)}
          </div>
          {row.fee && (
            <div className="fee-amount">
              Fee: {formatCurrency(row.fee, row.currency)}
            </div>
          )}
        </div>
      )
    },
    {
      id: 'date',
      label: 'Date',
      sortable: true,
      align: 'center' as const,
      render: (_value: any, row: PaymentTransaction) => (
        <div className="date-cell">
          <div className="date-value">{formatDate(row.date)}</div>
          <div className="time-value">
            {new Date(row.date).toLocaleTimeString('en-IN', {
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
      render: (_value: any, row: PaymentTransaction) => (
        <div className="action-buttons">
          <button className="btn btn-outline btn-sm">
            <i className="bi bi-eye"></i> View
          </button>
          {row.invoice && (
            <button className="btn btn-primary btn-sm">
              <i className="bi bi-download"></i> Invoice
            </button>
          )}
        </div>
      )
    }
  ]

  const calculateStats = () => {
    const totalEarnings = transactions
      .filter(t => t.type === 'incoming' && t.status === 'completed')
      .reduce((sum, t) => sum + t.amount, 0)

    const pendingPayments = transactions
      .filter(t => t.status === 'pending')
      .reduce((sum, t) => sum + t.amount, 0)

    const thisMonthEarnings = transactions
      .filter(t => {
        const transactionDate = new Date(t.date)
        const currentDate = new Date()
        return t.type === 'incoming' && 
               t.status === 'completed' &&
               transactionDate.getMonth() === currentDate.getMonth() &&
               transactionDate.getFullYear() === currentDate.getFullYear()
      })
      .reduce((sum, t) => sum + t.amount, 0)

    const totalFees = transactions
      .filter(t => t.fee)
      .reduce((sum, t) => sum + (t.fee || 0), 0)

    return {
      totalEarnings,
      pendingPayments,
      thisMonthEarnings,
      totalFees,
      totalTransactions: transactions.length,
      completedTransactions: transactions.filter(t => t.status === 'completed').length
    }
  }

  const stats = calculateStats()

  return (
    <div className="payments-page" data-testid="payments-page">
      <PageSectionHeader
        title="Payments & Billing"
        subtitle="Manage your earnings, payment methods, and financial transactions"
        icon="bi bi-credit-card"
        badge={`${stats.totalTransactions} Transactions`}
        actions={(
          <>
            <button className="btn btn-outline">
              <i className="bi bi-download"></i> Export
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => setShowAddMethodModal(true)}
            >
              <i className="bi bi-plus"></i> Add Method
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => setShowWithdrawModal(true)}
            >
              <i className="bi bi-bank"></i> Withdraw
            </button>
          </>
        )}
      />

      <div className="payments-content">
        {/* Payment Stats */}
        <div className="payment-stats">
          <div className=" card-box bg-sec border-radius-md  earnings">
            <div className="stat-icon icon-color-bg  ">
              <i className="bi bi-wallet2"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{formatCurrency(stats.totalEarnings)}</div>
              <div className="stat-label text-white">Total Earnings</div>
              <div className="stat-trend">
               
                +15% from last month
              </div>
            </div>
          </div>
          
          <div className=" card-box bg-sec border-radius-md  pending">
            <div className="stat-icon icon-color-bg  ">
              <i className="bi bi-clock"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{formatCurrency(stats.pendingPayments)}</div>
              <div className="stat-label text-white">Pending Payments</div>
              <div className="stat-trend">
            
                2 transactions pending
              </div>
            </div>
          </div>
          
          <div className=" card-box bg-sec border-radius-md  monthly">
            <div className="stat-icon icon-color-bg  ">
              <i className="bi bi-calendar-month"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{formatCurrency(stats.thisMonthEarnings)}</div>
              <div className="stat-label text-white">This Month</div>
              <div className="stat-trend">
               
                {stats.completedTransactions} completed
              </div>
            </div>
          </div>
          
          <div className=" card-box bg-sec border-radius-md  fees">
            <div className="stat-icon icon-color-bg  ">
              <i className="bi bi-receipt"></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-white">{formatCurrency(stats.totalFees)}</div>
              <div className="stat-label text-white">Total Fees</div>
              <div className="stat-trend">
               
                Platform & transaction fees
              </div>
            </div>
          </div>
        </div>

        {/* Payment Tabs */}
        <div className="payment-tabs">
          <div className="tab-navigation">
            {[
              { key: 'overview', label: 'Overview', icon: 'bi bi-grid' },
              { key: 'transactions', label: 'Transactions', icon: 'bi bi-list-ul' },
              { key: 'methods', label: 'Payment Methods', icon: 'bi bi-credit-card' },
              { key: 'invoices', label: 'Invoices', icon: 'bi bi-file-earmark-text' },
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
                  {/* Recent Transactions */}
                  <div className="recent-transactions-section">
                    <h3>Recent Transactions</h3>
                    <div className="transactions-list">
                      {transactions.slice(0, 5).map(transaction => (
                        <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
                          <div className="transaction-icon">
                            {getTransactionIcon(transaction.type)}
                          </div>
                          <div className="transaction-details">
                            <h4>{transaction.description}</h4>
                            <p>{transaction.campaign?.name || 'Platform Transaction'}</p>
                            <div className="transaction-date">
                              {formatDate(transaction.date)}
                            </div>
                          </div>
                          <div className="transaction-amount">
                            <div className={`amount ${transaction.type}`}>
                              {transaction.type === 'incoming' ? '+' : '-'}{formatCurrency(transaction.amount)}
                            </div>
                            <div className="status">
                              {getStatusIcon(transaction.status)} {transaction.status}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="payment-methods-section">
                    <h3>Payment Methods</h3>
                    <div className="methods-list">
                      {paymentMethods.slice(0, 3).map(method => (
                        <div key={method.id} className={`method-item ${method.isDefault ? 'default' : ''}`}>
                          <div className="method-icon">
                            {getPaymentMethodIcon(method.type)}
                          </div>
                          <div className="method-details">
                            <h4>{method.name}</h4>
                            <p>{method.details.bankName || method.details.email || method.details.upiId}</p>
                            {method.isDefault && (
                              <span className="default-badge">Default</span>
                            )}
                          </div>
                          <div className="method-status">
                            {method.isVerified ? '✅' : '⏳'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Invoices */}
                  <div className="recent-invoices-section">
                    <h3>Recent Invoices</h3>
                    <div className="invoices-list">
                      {invoices.slice(0, 3).map(invoice => (
                        <div key={invoice.id} className="invoice-item">
                          <div className="invoice-icon">
                            📄
                          </div>
                          <div className="invoice-details">
                            <h4>{invoice.number}</h4>
                            <p>{invoice.campaign.name}</p>
                            <div className="invoice-date">
                              Due: {formatDate(invoice.dueDate)}
                            </div>
                          </div>
                          <div className="invoice-amount">
                            <div className="amount">
                              {formatCurrency(invoice.amount)}
                            </div>
                            <div className="status">
                              {getStatusIcon(invoice.status)} {invoice.status}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="transactions-tab">
                <div className="transactions-filters">
                  <div className="filter-tabs">
                    {[
                      { key: 'all', label: 'All Transactions', count: transactions.length },
                      { key: 'incoming', label: 'Incoming', count: transactions.filter(t => t.type === 'incoming').length },
                      { key: 'outgoing', label: 'Outgoing', count: transactions.filter(t => ['outgoing', 'withdrawal', 'fee'].includes(t.type)).length },
                      { key: 'pending', label: 'Pending', count: transactions.filter(t => t.status === 'pending').length }
                    ].map(filter => (
                      <button
                        key={filter.key}
                        className={`filter-btn ${transactionFilter === filter.key ? 'active' : ''}`}
                        onClick={() => setTransactionFilter(filter.key as any)}
                      >
                        {filter.label} ({filter.count})
                      </button>
                    ))}
                  </div>
                </div>

                <DataTable
                  columns={transactionTableColumns}
                  data={filteredTransactions}
                  loading={false}
                  emptyMessage={`No ${transactionFilter} transactions found`}
                  pagination={{
                    currentPage: 1,
                    totalPages: 2,
                    pageSize: 10,
                    totalItems: filteredTransactions.length,
                    onPageChange: (page) => console.log('Page:', page)
                  }}
                />
              </div>
            )}

            {activeTab === 'methods' && (
              <div className="methods-tab">
                <div className="methods-grid">
                  {paymentMethods.map(method => (
                    <div key={method.id} className={`payment-method-card ${method.isDefault ? 'default' : ''}`}>
                      <div className="method-card-header">
                        <div className="method-info">
                          <div className="method-icon-large">
                            {getPaymentMethodIcon(method.type)}
                          </div>
                          <div className="method-details">
                            <h4>{method.name}</h4>
                            <p className="method-type">{method.type.toUpperCase()}</p>
                            {method.details.last4 && (
                              <p className="method-number">****{method.details.last4}</p>
                            )}
                            {method.details.email && (
                              <p className="method-email">{method.details.email}</p>
                            )}
                            {method.details.upiId && (
                              <p className="method-upi">{method.details.upiId}</p>
                            )}
                          </div>
                        </div>
                        <div className="method-badges">
                          {method.isDefault && (
                            <span className="badge default">Default</span>
                          )}
                          <span className={`badge verification ${method.isVerified ? 'verified' : 'pending'}`}>
                            {method.isVerified ? '✅ Verified' : '⏳ Pending'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="method-stats">
                        <div className="stat-item px-2 mb-2 ">
                          <span className="stat-label">Added:</span>
                          <span className="stat-value">{formatDate(method.addedDate)}</span>
                        </div>
                        {method.lastUsed && (
                          <div className="stat-item px-2 ">
                            <span className="stat-label">Last Used:</span>
                            <span className="stat-value">{formatDate(method.lastUsed)}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="method-actions">
                        <button className="btn btn-outline btn-sm">
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                        {/* {!method.isDefault && (
                          <button className="btn btn-secondary btn-sm">
                            <i className="bi bi-star"></i> Set Default
                          </button>
                        )} */}
                        <button className="btn btn-danger btn-sm">
                          <i className="bi bi-trash"></i> Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <div className="add-method-card">
                    <div className="add-method-content">
                      <div className="add-icon">
                        <i className="bi bi-plus-circle"></i>
                      </div>
                      <h4>Add Payment Method</h4>
                      <p>Add a new payment method to receive payments</p>
                      <button 
                        className="btn btn-primary"
                        onClick={() => setShowAddMethodModal(true)}
                      >
                        <i className="bi bi-plus"></i> Add Method
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'invoices' && (
              <div className="invoices-tab">
                <div className="invoices-grid">
                  {invoices.map(invoice => (
                    <div key={invoice.id} className="invoice-card">
                      <div className="invoice-card-header">
                        <div className="invoice-info">
                          <h4>{invoice.number}</h4>
                          <p className="invoice-campaign">{invoice.campaign.name}</p>
                          <p className="invoice-client">{invoice.client.company || invoice.client.name}</p>
                        </div>
                        <div className="invoice-status">
                          <span className={`status-badge ${invoice.status}`}>
                            {getStatusIcon(invoice.status)} {invoice.status}
                          </span>
                        </div>
                      </div>
                      
                      <div className="invoice-amount">
                        <div className="amount-large">
                          {formatCurrency(invoice.amount, invoice.currency)}
                        </div>
                      </div>
                      
                      <div className="invoice-dates">
                        <div className="date-item">
                          <span className="date-label">Issue Date:</span>
                          <span className="date-value">{formatDate(invoice.issueDate)}</span>
                        </div>
                        <div className="date-item">
                          <span className="date-label">Due Date:</span>
                          <span className="date-value">{formatDate(invoice.dueDate)}</span>
                        </div>
                        {invoice.paidDate && (
                          <div className="date-item">
                            <span className="date-label">Paid Date:</span>
                            <span className="date-value">{formatDate(invoice.paidDate)}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="invoice-actions">
                        <button className="btn btn-outline btn-sm">
                          <i className="bi bi-eye"></i> View
                        </button>
                        {invoice.downloadUrl && (
                          <button className="btn btn-primary btn-sm">
                            <i className="bi bi-download"></i> Download
                          </button>
                        )}
                        {invoice.status === 'draft' && (
                          <button className="btn btn-secondary btn-sm">
                            <i className="bi bi-send"></i> Send
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="analytics-tab">
                <div className="analytics-grid">
                  <div className="earnings-chart">
                    <h3>Earnings Trend</h3>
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

                  <div className="payment-breakdown">
                    <h3>Payment Method Breakdown</h3>
                    <div className="breakdown-list">
                      <div className="breakdown-item">
                        <div className="breakdown-info">
                          <span className="method-icon">🏦</span>
                          <span className="method-name">Bank Transfer</span>
                        </div>
                        <div className="breakdown-stats">
                          <span className="percentage">45%</span>
                          <span className="amount">{formatCurrency(25000)}</span>
                        </div>
                      </div>
                      <div className="breakdown-item">
                        <div className="breakdown-info">
                          <span className="method-icon">📱</span>
                          <span className="method-name">UPI</span>
                        </div>
                        <div className="breakdown-stats">
                          <span className="percentage">30%</span>
                          <span className="amount">{formatCurrency(18000)}</span>
                        </div>
                      </div>
                      <div className="breakdown-item">
                        <div className="breakdown-info">
                          <span className="method-icon">💚</span>
                          <span className="method-name">Razorpay</span>
                        </div>
                        <div className="breakdown-stats">
                          <span className="percentage">25%</span>
                          <span className="amount">{formatCurrency(15000)}</span>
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

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="modal-overlay" onClick={() => setShowWithdrawModal(false)}>
          <div className="modal withdraw-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Withdraw Funds</h3>
              <button 
                className="close-btn"
                onClick={() => setShowWithdrawModal(false)}
              >
                <i className="bi bi-x"></i>
              </button>
            </div>
            
            <div className="modal-body">
              <div className="available-balance">
                <h4>Available Balance</h4>
                <div className="balance-amount">{formatCurrency(45000)}</div>
              </div>
              
              <div className="withdraw-form">
                <div className="form-field">
                  <label>Withdraw Amount</label>
                  <input type="number" placeholder="Enter amount" />
                </div>
                
                <div className="form-field">
                  <label>Payment Method</label>
                  <select>
                    {paymentMethods.filter(m => m.isVerified).map(method => (
                      <option key={method.id} value={method.id}>
                        {method.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="fee-info">
                  <div className="fee-row">
                    <span>Withdrawal Fee:</span>
                    <span>{formatCurrency(50)}</span>
                  </div>
                  <div className="fee-row total">
                    <span>You'll Receive:</span>
                    <span>{formatCurrency(7950)}</span>
                  </div>
                </div>
              </div>
              
              <div className="modal-actions">
                <button className="btn btn-outline" onClick={() => setShowWithdrawModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary">
                  <i className="bi bi-bank"></i> Withdraw
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Payment Method Modal */}
      {showAddMethodModal && (
        <div className="modal-overlay" onClick={() => setShowAddMethodModal(false)}>
          <div className="modal add-method-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Payment Method</h3>
              <button 
                className="close-btn"
                onClick={() => setShowAddMethodModal(false)}
              >
                <i className="bi bi-x"></i>
              </button>
            </div>
            
            <div className="modal-body">
              <div className="method-types">
                <div className="method-type-card">
                  <div className="method-type-icon">🏦</div>
                  <h4>Bank Account</h4>
                  <p>Add your bank account for direct transfers</p>
                  <button className="btn btn-outline">Select</button>
                </div>
                
                <div className="method-type-card">
                  <div className="method-type-icon">📱</div>
                  <h4>UPI</h4>
                  <p>Link your UPI ID for instant payments</p>
                  <button className="btn btn-outline">Select</button>
                </div>
                
                <div className="method-type-card">
                  <div className="method-type-icon">💙</div>
                  <h4>PayPal</h4>
                  <p>Connect your PayPal account</p>
                  <button className="btn btn-outline">Select</button>
                </div>
              </div>
              
              <div className="modal-actions">
                <button className="btn btn-outline" onClick={() => setShowAddMethodModal(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
