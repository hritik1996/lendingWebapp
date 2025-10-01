import { useForm } from 'react-hook-form'

interface BasicInfoSectionProps {
  data: any
  isEditing: boolean
  onEdit: () => void
  onSave: (data: any) => void
  onCancel: () => void
  userRole: string
}

export default function BasicInfoSection({ 
  data, 
  isEditing, 
  onEdit, 
  onSave, 
  onCancel,
  userRole 
}: BasicInfoSectionProps) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      firstName: data.firstName,
      lastName: data.lastName,
      username: data.username,
      email: data.email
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
            <i className="bi bi-person section-icon"></i>
            Basic Information
          </h3>
        </div>
        
        <div className="section-content section-edit">
          <form onSubmit={handleSubmit(onSubmit)} className="edit-form">
            <div className="form-row two-cols">
              <div className="form-group">
                <label className="form-label">First Name *</label>
                <input
                  type="text"
                  className="form-input"
                  {...register('firstName', { required: 'First name is required' })}
                />
                {errors.firstName && (
                  <span className="text-danger text-sm">{errors.firstName.message as string}</span>
                )}
              </div>
              
              <div className="form-group">
                <label className="form-label">Last Name *</label>
                <input
                  type="text"
                  className="form-input"
                  {...register('lastName', { required: 'Last name is required' })}
                />
                {errors.lastName && (
                  <span className="text-danger text-sm">{errors.lastName.message as string}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Your unique username"
                  {...register('username')}
                />
                <div className="form-help">
                  This will be used in your profile URL: influencetie.com/u/username
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  className="form-input"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                />
                {errors.email && (
                  <span className="text-danger text-sm">{errors.email.message as string}</span>
                )}
                <div className="form-help">
                  This email will be used for account notifications and communications.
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
          <i className="bi bi-person section-icon"></i>
          Basic Information
        </h3>
        <button className="section-edit-btn" onClick={onEdit}>
          <i className="bi bi-pencil"></i>
          Edit
        </button>
      </div>
      
      <div className="section-content">
        <div className="section-view">
          <div className="field-group">
            <div className="field-label">Profile Name</div>
            <div className="field-value">
              {data.firstName && data.lastName 
                ? `${data.firstName} ${data.lastName}`
                : <span className="empty">Name not set</span>
              }
            </div>
          </div>

          <div className="field-group">
            <div className="field-label">Username</div>
            <div className="field-value">
              {data.username 
                ? `@${data.username}`
                : <span className="empty">Username not set</span>
              }
            </div>
          </div>

          <div className="field-group">
            <div className="field-label">Email Address</div>
            <div className="field-value">
              {data.email || <span className="empty">Email not set</span>}
            </div>
          </div>

          <div className="field-group">
            <div className="field-label">Account Type</div>
            <div className="field-value">
              <span className={`role-badge role-${userRole.toLowerCase()}`}>
                {userRole}
              </span>
            </div>
          </div>

          {data.username && (
            <div className="field-group">
              <div className="field-label">Profile URL</div>
              <div className="field-value">
                <a 
                  href={`https://influencetie.com/u/${data.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-url-link"
                >
                  influencetie.com/u/{data.username}
                  <i className="bi bi-box-arrow-up-right ms-1"></i>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
