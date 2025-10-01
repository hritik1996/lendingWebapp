import { useState } from 'react'

interface CampaignReviewStepProps {
  data: any
  onUpdate: (data: any) => void
  onSubmit: () => void
  onPrevious: () => void
  isSubmitting: boolean
}

export default function CampaignReviewStep({ 
  data, 
  onUpdate, 
  onSubmit, 
  onPrevious, 
  isSubmitting 
}: CampaignReviewStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (field: string, value: any) => {
    onUpdate({ [field]: value })
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleHashtagsChange = (value: string) => {
    const hashtags = value.split(',').map(tag => tag.trim()).filter(tag => tag)
    handleInputChange('hashtags', hashtags)
  }

  const handleLinksChange = (value: string) => {
    const links = value.split('\n').map(link => link.trim()).filter(link => link)
    handleInputChange('links', links)
  }

  const handleDoAndDontsChange = (value: string) => {
    const doAndDonts = value.split('\n').map(item => item.trim()).filter(item => item)
    handleInputChange('doAndDonts', doAndDonts)
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!data.contactInfo?.email) {
      newErrors.contactEmail = 'Contact email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contactInfo.email)) {
      newErrors.contactEmail = 'Please enter a valid email address'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit()
    }
  }

  const formatBudget = () => {
    if (data.budgetRange === 'custom' && data.customBudget) {
      return `₹${data.customBudget.toLocaleString('en-IN')}`
    }
    const budgetRange = data.budgetRange?.replace('-', ' - ₹').replace('+', '+')
    return budgetRange ? `₹${budgetRange}` : 'Not specified'
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not specified'
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="campaign-form">
      {/* Campaign Summary */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-eye section-icon"></i>
          Campaign Summary
        </h3>
        
        <div className="campaign-summary">
          <div className="summary-grid">
            <div className="summary-item">
              <label>Campaign Name</label>
              <div className="summary-value">{data.campaignName || 'Not specified'}</div>
            </div>
            
            <div className="summary-item">
              <label>Objective</label>
              <div className="summary-value">{data.campaignObjective?.replace('_', ' ') || 'Not specified'}</div>
            </div>
            
            <div className="summary-item">
              <label>Budget</label>
              <div className="summary-value">{formatBudget()}</div>
            </div>
            
            <div className="summary-item">
              <label>Duration</label>
              <div className="summary-value">{data.duration?.replace('-', ' ') || 'Not specified'}</div>
            </div>
            
            <div className="summary-item">
              <label>Start Date</label>
              <div className="summary-value">{formatDate(data.startDate)}</div>
            </div>
            
            <div className="summary-item">
              <label>End Date</label>
              <div className="summary-value">{formatDate(data.endDate)}</div>
            </div>
          </div>
          
          <div className="summary-item full-width">
            <label>Description</label>
            <div className="summary-value">{data.description || 'Not specified'}</div>
          </div>
          
          {data.category && data.category.length > 0 && (
            <div className="summary-item full-width">
              <label>Categories</label>
              <div className="summary-tags">
                {data.category.map((cat: string) => (
                  <span key={cat} className="summary-tag">{cat}</span>
                ))}
              </div>
            </div>
          )}
          
          {data.platforms && data.platforms.length > 0 && (
            <div className="summary-item full-width">
              <label>Platforms</label>
              <div className="summary-tags">
                {data.platforms.map((platform: string) => (
                  <span key={platform} className="summary-tag">{platform}</span>
                ))}
              </div>
            </div>
          )}
          
          {data.contentTypes && data.contentTypes.length > 0 && (
            <div className="summary-item full-width">
              <label>Content Types</label>
              <div className="summary-tags">
                {data.contentTypes.map((type: string) => (
                  <span key={type} className="summary-tag">{type}</span>
                ))}
              </div>
            </div>
          )}
          
          {data.influencerTiers && data.influencerTiers.length > 0 && (
            <div className="summary-item full-width">
              <label>Influencer Tiers</label>
              <div className="summary-tags">
                {data.influencerTiers.map((tier: string) => (
                  <span key={tier} className="summary-tag">{tier}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Brand Guidelines */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-book section-icon"></i>
          Brand Guidelines & Requirements
        </h3>
        
        <div className="form-group">
          <label className="form-label">Brand Guidelines</label>
          <textarea
            className="form-control"
            rows={4}
            placeholder="Provide detailed brand guidelines, tone of voice, visual requirements, etc..."
            value={data.brandGuidelines || ''}
            onChange={(e) => handleInputChange('brandGuidelines', e.target.value)}
          />
          <div className="form-text">
            Help influencers understand your brand voice and visual requirements
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Do's and Don'ts</label>
          <textarea
            className="form-control"
            rows={4}
            placeholder="List specific do's and don'ts for this campaign (one per line)&#10;Example:&#10;DO: Use natural lighting in photos&#10;DON'T: Include competitor brands in content"
            value={data.doAndDonts?.join('\n') || ''}
            onChange={(e) => handleDoAndDontsChange(e.target.value)}
          />
          <div className="form-text">
            Specify what influencers should and shouldn't do (one item per line)
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Required Hashtags</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter hashtags separated by commas (e.g., #YourBrand, #Campaign2024)"
            value={data.hashtags?.join(', ') || ''}
            onChange={(e) => handleHashtagsChange(e.target.value)}
          />
          <div className="form-text">
            Hashtags that must be included in all campaign content
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Important Links</label>
          <textarea
            className="form-control"
            rows={3}
            placeholder="Add important links (one per line)&#10;Website URL&#10;Product page&#10;Social media profiles"
            value={data.links?.join('\n') || ''}
            onChange={(e) => handleLinksChange(e.target.value)}
          />
          <div className="form-text">
            Links that influencers should reference or include (one per line)
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-person-lines-fill section-icon"></i>
          Contact Information
        </h3>
        
        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label className="form-label required">Contact Email</label>
              <input
                type="email"
                className={`form-control ${errors.contactEmail ? 'error' : ''}`}
                placeholder="your.email@company.com"
                value={data.contactInfo?.email || ''}
                onChange={(e) => handleInputChange('contactInfo', { 
                  ...data.contactInfo, 
                  email: e.target.value 
                })}
              />
              {errors.contactEmail && <div className="form-error">{errors.contactEmail}</div>}
              <div className="form-text">Primary contact for campaign communication</div>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="form-group">
              <label className="form-label">Phone Number (Optional)</label>
              <input
                type="tel"
                className="form-control"
                placeholder="+91 98765 43210"
                value={data.contactInfo?.phone || ''}
                onChange={(e) => handleInputChange('contactInfo', { 
                  ...data.contactInfo, 
                  phone: e.target.value 
                })}
              />
              <div className="form-text">For urgent campaign matters</div>
            </div>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Preferred Contact Method</label>
          <select
            className="form-control"
            value={data.contactInfo?.preferredContact || 'email'}
            onChange={(e) => handleInputChange('contactInfo', { 
              ...data.contactInfo, 
              preferredContact: e.target.value 
            })}
          >
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="platform">Platform Messages</option>
          </select>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="form-section">
        <h3 className="section-title">
          <i className="bi bi-shield-check section-icon"></i>
          Terms & Conditions
        </h3>
        
        <div className="terms-container">
          <div className="alert alert-info">
            <h5><i className="bi bi-info-circle me-2"></i>Campaign Terms</h5>
            <ul className="mb-0">
              <li>All content must comply with platform guidelines and applicable laws</li>
              <li>Influencers must disclose sponsored content as per FTC guidelines</li>
              <li>Payment will be processed after successful completion of deliverables</li>
              <li>Campaign content rights will be shared as per platform terms</li>
              <li>Any disputes will be resolved through our platform mediation process</li>
            </ul>
          </div>
          
          <div className="form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="acceptTerms"
              checked={data.acceptTerms || false}
              onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
            />
            <label className="form-check-label" htmlFor="acceptTerms">
              I agree to the <a href="/terms" target="_blank">Terms of Service</a> and 
              <a href="/privacy" target="_blank"> Privacy Policy</a>
            </label>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={onPrevious}
          disabled={isSubmitting}
        >
          <i className="bi bi-arrow-left"></i>
          Previous
        </button>
        <button
          type="button"
          className="btn-success"
          onClick={handleSubmit}
          disabled={isSubmitting || !data.acceptTerms}
        >
          {isSubmitting ? (
            <>
              <div className="loading-spinner"></div>
              Creating Campaign...
            </>
          ) : (
            <>
              <i className="bi bi-rocket"></i>
              Launch Campaign
            </>
          )}
        </button>
      </div>
    </div>
  )
}

