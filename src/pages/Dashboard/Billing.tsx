import PageSectionHeader from '../../components/Common/PageSectionHeader'
import './Billing.css'

export default function Billing() {
  return (
    <div className="billing-page">
      <PageSectionHeader
        title="Billing"
        subtitle="Manage your plan, invoices, and payment methods"
        icon="bi bi-credit-card"
      />

      <div className="billing-grid">
        <div className="billing-left">
          <PlanCard />
          <PaymentMethods />
        </div>
        <div className="billing-right">
          <SummaryStats />
          <InvoicesTable />
        </div>
      </div>
    </div>
  )
}

function SummaryStats() {
  const items = [
    { icon: 'bi bi-receipt', label: 'Total Invoices', value: '12' },
    { icon: 'bi bi-check-circle', label: 'Paid', value: '11' },
    { icon: 'bi bi-exclamation-triangle', label: 'Due', value: '1' },
    { icon: 'bi bi-currency-rupee', label: 'This Month', value: '₹3,499' }
  ]
  return (
    <div className="card summary-card">
      <div className="card-header"><h3>Summary</h3></div>
      <div className="summary-stats">
        {items.map((it) => (
          <div key={it.label} className="summary-item">
            <div className="summary-icon"><i className={it.icon}></i></div>
            <div className="summary-content">
              <div className="summary-value">{it.value}</div>
              <div className="summary-label">{it.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PlanCard() {
  return (
    <div className="card plan-card">
      <div className="card-header"><h3>Current Plan</h3></div>
      <div className="plan-content">
        <div className="plan-info">
          <div className="plan-name">Growth</div>
          <div className="plan-price">₹3,499<span>/month</span></div>
          <ul className="plan-features">
            <li><i className="bi bi-check2"></i> 10 campaigns / month</li>
            <li><i className="bi bi-check2"></i> Advanced analytics</li>
            <li><i className="bi bi-check2"></i> Priority support</li>
          </ul>
        </div>
        <div className="plan-actions">
          <button className="btn btn-primary">Upgrade</button>
          <button className="btn btn-outline">Manage</button>
        </div>
      </div>
    </div>
  )
}

function PaymentMethods() {
  return (
    <div className="card payment-card">
      <div className="card-header"><h3>Payment Methods</h3></div>
      <div className="payment-list">
        <div className="payment-item">
          <div className="payment-icon visa">VISA</div>
          <div className="payment-info">
            <div className="payment-title">•••• •••• •••• 1234</div>
            <div className="payment-sub">Expires 07/28</div>
          </div>
          <div className="payment-actions">
            <button className="btn btn-outline btn-sm">Make default</button>
            <button className="btn btn-outline btn-sm">Remove</button>
          </div>
        </div>
        <button className="btn btn-primary w-100"><i className="bi bi-plus-lg"></i> Add payment method</button>
      </div>
    </div>
  )
}

function InvoicesTable() {
  const invoices = [
    { id: 'INV-0123', date: '12 Sep 2025', amount: 3499, status: 'Paid' },
    { id: 'INV-0122', date: '12 Aug 2025', amount: 3499, status: 'Paid' },
    { id: 'INV-0121', date: '12 Jul 2025', amount: 3499, status: 'Paid' },
    { id: 'INV-0120', date: '12 Jun 2025', amount: 3499, status: 'Paid' }
  ]
  const formatCurrency = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
  return (
    <div className="card invoices-card">
      <div className="card-header"><h3>Invoices</h3></div>
      <div className="table responsive">
        <div className="thead">
          <div>Invoice</div>
          <div>Date</div>
          <div>Amount</div>
          <div>Status</div>
          <div>Action</div>
        </div>
        {invoices.map((inv) => (
          <div key={inv.id} className="trow">
            <div className="cell">{inv.id}</div>
            <div className="cell">{inv.date}</div>
            <div className="cell">{formatCurrency(inv.amount)}</div>
            <div className={`cell status ${inv.status.toLowerCase()}`}>{inv.status}</div>
            <div className="cell">
              <button className="btn btn-outline btn-sm"><i className="bi bi-download"></i> Download</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


