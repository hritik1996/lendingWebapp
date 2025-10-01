import { useState } from 'react'
import { CAMPAIGN_OBJECTIVES, CAMPAIGN_CATEGORIES } from '../../constants/campaigns'

interface CampaignSetupStepProps {
  data: any
  onUpdate: (data: any) => void
  onNext: () => void
}

export default function CampaignSetupStep({ data, onUpdate, onNext }: CampaignSetupStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (field: string, value: any) => {
    onUpdate({ [field]: value })
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleCategoryToggle = (category: string) => {
    const currentCategories = data.category || []
    const updatedCategories = currentCategories.includes(category)
      ? currentCategories.filter((c: string) => c !== category)
      : [...currentCategories, category]
    
    handleInputChange('category', updatedCategories)
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!data.campaignName?.trim()) {
      newErrors.campaignName = 'Campaign name is required'
    }

    if (!data.campaignObjective) {
      newErrors.campaignObjective = 'Please select a campaign objective'
    }

    // Description is now optional

    if (!data.category || data.category.length === 0) {
      newErrors.category = 'Please select at least one category'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateForm()) {
      onNext()
    }
  }

  return (
    <div className="campaign-form">
      {/* Campaign Name */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-megaphone section-icon"></i>
          Basic Information
        </h3>
        
        <div className="form-group">
          <label className="form-label required">Campaign Name</label>
          <input
            type="text"
            className={`form-control ${errors.campaignName ? 'error' : ''}`}
            placeholder="Give your campaign a name"
            value={data.campaignName || ''}
            onChange={(e) => handleInputChange('campaignName', e.target.value)}
          />
          {errors.campaignName && <div className="form-error">{errors.campaignName}</div>}
          <div className="form-text">Choose a clear, descriptive name for your campaign</div>
        </div>
      </div>

      {/* Campaign Objective */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-target section-icon"></i>
          Campaign Objective
        </h3>
        
        <div className="form-group">
          <label className="form-label required">Select Campaign Objective</label>
          <div className="selection-grid">
            {CAMPAIGN_OBJECTIVES.map((objective) => (
              <div
                key={objective.value}
                className={`selection-card ${data.campaignObjective === objective.value ? 'selected' : ''}`}
                onClick={() => handleInputChange('campaignObjective', objective.value)}
              >
                <div className="card-header">
                  <h4 className="card-title">{objective.label}</h4>
                </div>
                <p className="card-description">{objective.description}</p>
              </div>
            ))}
          </div>
          {errors.campaignObjective && <div className="form-error">{errors.campaignObjective}</div>}
        </div>
      </div>

      {/* Campaign Description - Simplified */}
      <div className="form-section">
        <div className="form-group">
          <label className="form-label">Campaign Description (Optional)</label>
          <textarea
            className="form-control"
            rows={3}
            placeholder="Brief description of your campaign..."
            value={data.description || ''}
            onChange={(e) => handleInputChange('description', e.target.value)}
          />
          <div className="form-text">
            {data.description?.length || 0}/300 characters
          </div>
        </div>
      </div>

      {/* Campaign Categories */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-tags section-icon"></i>
          Campaign Categories
        </h3>
        
        <div className="form-group">
          <label className="form-label required">Select Categories</label>
          <div className="tag-container">
            {CAMPAIGN_CATEGORIES.map((category) => (
              <div
                key={category}
                className={`tag-item ${data.category?.includes(category) ? 'selected' : ''}`}
                onClick={() => handleCategoryToggle(category)}
              >
                {category}
              </div>
            ))}
          </div>
          {errors.category && <div className="form-error">{errors.category}</div>}
          <div className="form-text">
            Select categories that best describe your campaign ({data.category?.length || 0} selected)
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="form-actions">
        <div></div>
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
