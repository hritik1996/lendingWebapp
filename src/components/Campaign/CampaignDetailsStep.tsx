import { useState } from 'react'
import { SOCIAL_PLATFORMS, CONTENT_TYPES, INFLUENCER_TIERS, CAMPAIGN_GOALS, CAMPAIGN_REQUIREMENTS } from '../../constants/campaigns'

interface CampaignDetailsStepProps {
  data: any
  onUpdate: (data: any) => void
  onNext: () => void
  onPrevious: () => void
}

export default function CampaignDetailsStep({ data, onUpdate, onNext, onPrevious }: CampaignDetailsStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleArrayToggle = (field: string, value: string) => {
    const currentArray = data[field] || []
    const updatedArray = currentArray.includes(value)
      ? currentArray.filter((item: string) => item !== value)
      : [...currentArray, value]
    
    onUpdate({ [field]: updatedArray })
    
    // Clear error when user makes selection
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleTargetAudienceChange = (field: string, value: any) => {
    const updatedTargetAudience = {
      ...data.targetAudience,
      [field]: value
    }
    onUpdate({ targetAudience: updatedTargetAudience })
  }


  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!data.platforms || data.platforms.length === 0) {
      newErrors.platforms = 'Please select at least one platform'
    }

    if (!data.contentTypes || data.contentTypes.length === 0) {
      newErrors.contentTypes = 'Please select at least one content type'
    }

    if (!data.influencerTiers || data.influencerTiers.length === 0) {
      newErrors.influencerTiers = 'Please select at least one influencer tier'
    }

    if (!data.campaignGoals || data.campaignGoals.length === 0) {
      newErrors.campaignGoals = 'Please select at least one campaign goal'
    }

    if (!data.targetAudience?.ageRange) {
      newErrors.ageRange = 'Please select target age range'
    }

    if (!data.targetAudience?.gender) {
      newErrors.gender = 'Please select target gender'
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
      {/* Social Platforms */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-share section-icon"></i>
          Social Media Platforms
        </h3>
        
        <div className="form-group">
          <label className="form-label required">Select Platforms</label>
          <div className="selection-grid">
            {SOCIAL_PLATFORMS.map((platform) => (
              <div
                key={platform.value}
                className={`selection-card ${data.platforms?.includes(platform.value) ? 'selected' : ''}`}
                onClick={() => handleArrayToggle('platforms', platform.value)}
              >
                <div className="card-header">
                  <i className={`${platform.icon} card-icon`}></i>
                  <h4 className="card-title">{platform.label}</h4>
                </div>
              </div>
            ))}
          </div>
          {errors.platforms && <div className="form-error">{errors.platforms}</div>}
          <div className="form-text">
            Select platforms where you want your campaign to run ({data.platforms?.length || 0} selected)
          </div>
        </div>
      </div>

      {/* Content Types */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-camera section-icon"></i>
          Content Types
        </h3>
        
        <div className="form-group">
          <label className="form-label required">Select Content Types</label>
          <div className="selection-grid">
            {CONTENT_TYPES.map((contentType) => (
              <div
                key={contentType.value}
                className={`selection-card ${data.contentTypes?.includes(contentType.value) ? 'selected' : ''}`}
                onClick={() => handleArrayToggle('contentTypes', contentType.value)}
              >
                <div className="card-header">
                  <h4 className="card-title">{contentType.label}</h4>
                </div>
                <p className="card-description">{contentType.description}</p>
              </div>
            ))}
          </div>
          {errors.contentTypes && <div className="form-error">{errors.contentTypes}</div>}
          <div className="form-text">
            Choose the type of content you want influencers to create ({data.contentTypes?.length || 0} selected)
          </div>
        </div>
      </div>

      {/* Influencer Tiers */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-people section-icon"></i>
          Influencer Tiers
        </h3>
        
        <div className="form-group">
          <label className="form-label required">Select Influencer Tiers</label>
          <div className="selection-grid">
            {INFLUENCER_TIERS.map((tier) => (
              <div
                key={tier.value}
                className={`selection-card ${data.influencerTiers?.includes(tier.value) ? 'selected' : ''}`}
                onClick={() => handleArrayToggle('influencerTiers', tier.value)}
              >
                <div className="card-header">
                  <h4 className="card-title">{tier.label}</h4>
                </div>
                <p className="card-description">{tier.description}</p>
              </div>
            ))}
          </div>
          {errors.influencerTiers && <div className="form-error">{errors.influencerTiers}</div>}
          <div className="form-text">
            Select the size of influencers you want to work with ({data.influencerTiers?.length || 0} selected)
          </div>
        </div>
      </div>

      {/* Target Audience */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-bullseye section-icon"></i>
          Target Audience
        </h3>
        
        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label className="form-label required">Age Range</label>
              <select
                className={`form-control ${errors.ageRange ? 'error' : ''}`}
                value={data.targetAudience?.ageRange || ''}
                onChange={(e) => handleTargetAudienceChange('ageRange', e.target.value)}
              >
                <option value="">Select Age Range</option>
                <option value="13-17">13-17 years</option>
                <option value="18-24">18-24 years</option>
                <option value="25-34">25-34 years</option>
                <option value="35-44">35-44 years</option>
                <option value="45-54">45-54 years</option>
                <option value="55+">55+ years</option>
                <option value="all">All Ages</option>
              </select>
              {errors.ageRange && <div className="form-error">{errors.ageRange}</div>}
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="form-group">
              <label className="form-label required">Gender</label>
              <select
                className={`form-control ${errors.gender ? 'error' : ''}`}
                value={data.targetAudience?.gender || ''}
                onChange={(e) => handleTargetAudienceChange('gender', e.target.value)}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="all">All Genders</option>
              </select>
              {errors.gender && <div className="form-error">{errors.gender}</div>}
            </div>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Target Location (Optional)</label>
          <select
            className="form-control"
            value={data.targetAudience?.location?.[0] || ''}
            onChange={(e) => handleTargetAudienceChange('location', e.target.value ? [e.target.value] : [])}
          >
            <option value="">All India</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Chennai">Chennai</option>
            <option value="Kolkata">Kolkata</option>
            <option value="Pune">Pune</option>
            <option value="Ahmedabad">Ahmedabad</option>
          </select>
          <div className="form-text">
            Select primary target location for your campaign
          </div>
        </div>
      </div>

      {/* Campaign Goals */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-flag section-icon"></i>
          Campaign Goals
        </h3>
        
        <div className="form-group">
          <label className="form-label required">Select Campaign Goals</label>
          <div className="selection-grid">
            {CAMPAIGN_GOALS.map((goal) => (
              <div
                key={goal.value}
                className={`selection-card ${data.campaignGoals?.includes(goal.value) ? 'selected' : ''}`}
                onClick={() => handleArrayToggle('campaignGoals', goal.value)}
              >
                <div className="card-header">
                  <i className={`${goal.icon} card-icon`}></i>
                  <h4 className="card-title">{goal.label}</h4>
                </div>
              </div>
            ))}
          </div>
          {errors.campaignGoals && <div className="form-error">{errors.campaignGoals}</div>}
          <div className="form-text">
            What do you want to achieve with this campaign? ({data.campaignGoals?.length || 0} selected)
          </div>
        </div>
      </div>

      {/* Campaign Requirements */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-list-check section-icon"></i>
          Campaign Requirements (Optional)
        </h3>
        
        <div className="form-group">
          <label className="form-label">Select Requirements</label>
          <div className="selection-grid">
            {CAMPAIGN_REQUIREMENTS.map((requirement) => (
              <div
                key={requirement.value}
                className={`selection-card ${data.requirements?.includes(requirement.value) ? 'selected' : ''}`}
                onClick={() => handleArrayToggle('requirements', requirement.value)}
              >
                <div className="card-header">
                  <h4 className="card-title">{requirement.label}</h4>
                </div>
                <p className="card-description">{requirement.description}</p>
              </div>
            ))}
          </div>
          <div className="form-text">
            Set specific requirements for influencers ({data.requirements?.length || 0} selected)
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
