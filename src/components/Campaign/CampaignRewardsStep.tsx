import { useState } from 'react'
import { BUDGET_RANGES, CAMPAIGN_DURATION } from '../../constants/campaigns'

interface CampaignRewardsStepProps {
  data: any
  onUpdate: (data: any) => void
  onNext: () => void
  onPrevious: () => void
}

interface Deliverable {
  type: string
  quantity: number
  description: string
}

export default function CampaignRewardsStep({ data, onUpdate, onNext, onPrevious }: CampaignRewardsStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showCustomBudget, setShowCustomBudget] = useState(false)

  const handleInputChange = (field: string, value: any) => {
    onUpdate({ [field]: value })
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleBudgetChange = (budgetRange: string) => {
    if (budgetRange === 'custom') {
      setShowCustomBudget(true)
      handleInputChange('budgetRange', 'custom')
    } else {
      setShowCustomBudget(false)
      handleInputChange('budgetRange', budgetRange)
      handleInputChange('customBudget', undefined)
    }
  }

  const handleDeliverableChange = (index: number, field: keyof Deliverable, value: any) => {
    const deliverables = [...(data.deliverables || [])]
    deliverables[index] = { ...deliverables[index], [field]: value }
    handleInputChange('deliverables', deliverables)
  }

  const addDeliverable = () => {
    const deliverables = [...(data.deliverables || []), { type: '', quantity: 1, description: '' }]
    handleInputChange('deliverables', deliverables)
  }

  const removeDeliverable = (index: number) => {
    const deliverables = data.deliverables.filter((_: any, i: number) => i !== index)
    handleInputChange('deliverables', deliverables)
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!data.budgetRange) {
      newErrors.budgetRange = 'Please select a budget range'
    }

    if (data.budgetRange === 'custom' && (!data.customBudget || data.customBudget < 1000)) {
      newErrors.customBudget = 'Custom budget must be at least ₹1,000'
    }

    if (!data.duration) {
      newErrors.duration = 'Please select campaign duration'
    }

    if (!data.startDate) {
      newErrors.startDate = 'Please select start date'
    }

    if (!data.endDate) {
      newErrors.endDate = 'Please select end date'
    }

    if (data.startDate && data.endDate && new Date(data.startDate) >= new Date(data.endDate)) {
      newErrors.endDate = 'End date must be after start date'
    }

    // Validate deliverables
    if (data.deliverables && data.deliverables.length > 0) {
      data.deliverables.forEach((deliverable: Deliverable, index: number) => {
        if (!deliverable.type) {
          newErrors[`deliverable_${index}_type`] = 'Deliverable type is required'
        }
        if (!deliverable.quantity || deliverable.quantity < 1) {
          newErrors[`deliverable_${index}_quantity`] = 'Quantity must be at least 1'
        }
      })
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateForm()) {
      onNext()
    }
  }

  const deliverableTypes = [
    'Instagram Post', 'Instagram Story', 'Instagram Reel', 'YouTube Video', 
    'YouTube Short', 'Facebook Post', 'Twitter Post', 'LinkedIn Post',
    'Blog Article', 'Product Review', 'Unboxing Video', 'Tutorial Video'
  ]

  return (
    <div className="campaign-form">
      {/* Budget Selection */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-currency-rupee section-icon"></i>
          Campaign Budget
        </h3>
        
        <div className="form-group">
          <label className="form-label required">Select Budget Range</label>
          <div className="selection-grid">
            {BUDGET_RANGES.map((budget) => (
              <div
                key={budget.value}
                className={`selection-card ${data.budgetRange === budget.value ? 'selected' : ''}`}
                onClick={() => handleBudgetChange(budget.value)}
              >
                <div className="card-header">
                  <h4 className="card-title">{budget.label}</h4>
                </div>
                <p className="card-description">{budget.description}</p>
              </div>
            ))}
            <div
              className={`selection-card ${data.budgetRange === 'custom' ? 'selected' : ''}`}
              onClick={() => handleBudgetChange('custom')}
            >
              <div className="card-header">
                <h4 className="card-title">Custom Budget</h4>
              </div>
              <p className="card-description">Set your own budget amount</p>
            </div>
          </div>
          {errors.budgetRange && <div className="form-error">{errors.budgetRange}</div>}
        </div>

        {showCustomBudget && (
          <div className="form-group">
            <label className="form-label required">Custom Budget Amount</label>
            <div className="input-group">
              <span className="input-group-text">₹</span>
              <input
                type="number"
                className={`form-control ${errors.customBudget ? 'error' : ''}`}
                placeholder="Enter budget amount"
                min="1000"
                value={data.customBudget || ''}
                onChange={(e) => handleInputChange('customBudget', parseInt(e.target.value))}
              />
            </div>
            {errors.customBudget && <div className="form-error">{errors.customBudget}</div>}
            <div className="form-text">Minimum budget is ₹1,000</div>
          </div>
        )}
      </div>

      {/* Campaign Duration */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-calendar section-icon"></i>
          Campaign Duration
        </h3>
        
        <div className="form-group">
          <label className="form-label required">Select Duration</label>
          <div className="selection-grid">
            {CAMPAIGN_DURATION.map((duration) => (
              <div
                key={duration.value}
                className={`selection-card ${data.duration === duration.value ? 'selected' : ''}`}
                onClick={() => handleInputChange('duration', duration.value)}
              >
                <div className="card-header">
                  <h4 className="card-title">{duration.label}</h4>
                </div>
                <p className="card-description">{duration.description}</p>
              </div>
            ))}
          </div>
          {errors.duration && <div className="form-error">{errors.duration}</div>}
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label className="form-label required">Start Date</label>
              <input
                type="date"
                className={`form-control ${errors.startDate ? 'error' : ''}`}
                value={data.startDate || ''}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => handleInputChange('startDate', e.target.value)}
              />
              {errors.startDate && <div className="form-error">{errors.startDate}</div>}
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="form-group">
              <label className="form-label required">End Date</label>
              <input
                type="date"
                className={`form-control ${errors.endDate ? 'error' : ''}`}
                value={data.endDate || ''}
                min={data.startDate || new Date().toISOString().split('T')[0]}
                onChange={(e) => handleInputChange('endDate', e.target.value)}
              />
              {errors.endDate && <div className="form-error">{errors.endDate}</div>}
            </div>
          </div>
        </div>
      </div>

      {/* Deliverables */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-check-square section-icon"></i>
          Campaign Deliverables (Optional)
        </h3>
        
        <div className="form-group">
          <label className="form-label">Define Expected Deliverables</label>
          
          {data.deliverables?.map((deliverable: Deliverable, index: number) => (
            <div key={index} className="deliverable-item">
              <div className="row">
                <div className="col-md-4">
                  <select
                    className={`form-control ${errors[`deliverable_${index}_type`] ? 'error' : ''}`}
                    value={deliverable.type}
                    onChange={(e) => handleDeliverableChange(index, 'type', e.target.value)}
                  >
                    <option value="">Select Type</option>
                    {deliverableTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  {errors[`deliverable_${index}_type`] && (
                    <div className="form-error">{errors[`deliverable_${index}_type`]}</div>
                  )}
                </div>
                
                <div className="col-md-2">
                  <input
                    type="number"
                    className={`form-control ${errors[`deliverable_${index}_quantity`] ? 'error' : ''}`}
                    placeholder="Qty"
                    min="1"
                    value={deliverable.quantity}
                    onChange={(e) => handleDeliverableChange(index, 'quantity', parseInt(e.target.value))}
                  />
                  {errors[`deliverable_${index}_quantity`] && (
                    <div className="form-error">{errors[`deliverable_${index}_quantity`]}</div>
                  )}
                </div>
                
                <div className="col-md-5">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Description (optional)"
                    value={deliverable.description}
                    onChange={(e) => handleDeliverableChange(index, 'description', e.target.value)}
                  />
                </div>
                
                <div className="col-md-1">
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => removeDeliverable(index)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={addDeliverable}
          >
            <i className="bi bi-plus"></i>
            Add Deliverable
          </button>
          
          <div className="form-text">
            Specify what you expect influencers to deliver (posts, videos, etc.)
          </div>
        </div>
      </div>

      {/* Payment Terms */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-credit-card section-icon"></i>
          Payment Information
        </h3>
        
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          <strong>Payment Terms:</strong> Payment will be processed after successful completion of campaign deliverables. 
          Our platform ensures secure transactions and milestone-based payments for larger campaigns.
        </div>
        
        <div className="form-group">
          <label className="form-label">Additional Payment Notes (Optional)</label>
          <textarea
            className="form-control"
            rows={3}
            placeholder="Any specific payment terms or conditions..."
            value={data.paymentNotes || ''}
            onChange={(e) => handleInputChange('paymentNotes', e.target.value)}
          />
          <div className="form-text">
            Specify any additional payment terms or milestone conditions
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={onPrevious}
        >
          <i className="bi bi-arrow-left"></i>
          Previous
        </button>
        <button
          type="button"
          className="btn-primary"
          onClick={handleNext}
        >
          Next Step
          <i className="bi bi-arrow-right"></i>
        </button>
      </div>
    </div>
  )
}

