import { useForm } from 'react-hook-form'

interface ContactInfoSectionProps {
  data: any
  isEditing: boolean
  onEdit: () => void
  onSave: (data: any) => void
  onCancel: () => void
}

export default function ContactInfoSection({ 
  data, 
  isEditing, 
  onEdit, 
  onSave, 
  onCancel 
}: ContactInfoSectionProps) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      phone: data.phone,
      website: data.website
    }
  })

  const onSubmit = (formData: any) => {
    onSave(formData)
  }

  if (isEditing) {
    return (
      <div className="profile-section">
        <div className="section-header">
          <h3 className="section-title">
            <i className="bi bi-telephone section-icon"></i>
            Contact Information
          </h3>
        </div>
        
        <div className="section-content section-edit">
          <form onSubmit={handleSubmit(onSubmit)} className="edit-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+1 (555) 123-4567"
                  {...register('phone', {
                    pattern: {
                      value: /^[\+]?[1-9][\d]{0,15}$/,
                      message: 'Invalid phone number format'
                    }
                  })}
                />
                {errors.phone && (
                  <span className="text-danger text-sm">{errors.phone.message as string}</span>
                )}
                <div className="form-help">
                  <i className="bi bi-eye-slash me-1"></i>
                  Only visible to users you are negotiating collaborations with
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Website</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://yourwebsite.com"
                  {...register('website', {
                    pattern: {
                      value: /^https?:\/\/.+\..+/,
                      message: 'Please enter a valid URL (including http:// or https://)'
                    }
                  })}
                />
                {errors.website && (
                  <span className="text-danger text-sm">{errors.website.message as string}</span>
                )}
                <div className="form-help">
                  Your personal or business website URL
                </div>
              </div>
            </div>

            <div className="edit-actions">
              <button type="button" className="btn-cancel" onClick={onCancel}>
                Cancel
              </button>
              <button type="submit" className="btn-save">
                <i className="bi bi-check-lg me-1"></i>
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-section">
      <div className="section-header">
        <h3 className="section-title">
          <i className="bi bi-telephone section-icon"></i>
          Contact Information
        </h3>
        <button className="section-edit-btn" onClick={onEdit}>
          <i className="bi bi-pencil"></i>
          Edit
        </button>
      </div>
      
      <div className="section-content">
        <div className="section-view">
          <div className="field-group">
            <div className="field-label">Phone Number</div>
            <div className="field-value">
              {data.phone ? (
                <span className="private">
                  <i className="bi bi-eye-slash"></i>
                  Only visible to users you are negotiating collaborations with
                </span>
              ) : (
                <span className="empty">Add your number to get delivery notifications</span>
              )}
            </div>
          </div>

          <div className="field-group">
            <div className="field-label">Website</div>
            <div className="field-value">
              {data.website ? (
                <a 
                  href={data.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="website-link"
                >
                  {data.website}
                  <i className="bi bi-box-arrow-up-right ms-1"></i>
                </a>
              ) : (
                <span className="empty">Not available</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
