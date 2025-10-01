import { useState } from 'react'

export default function TestGoogleAuth() {
  const [selectedRole, setSelectedRole] = useState<'BRAND' | 'INFLUENCER'>('BRAND')

  const testGoogleAuth = () => {
    const url = `https://api.influencetie.com/api/v1/auth/google?role=${selectedRole}`
    console.log('Testing Google Auth with URL:', url)
    console.log('Selected Role:', selectedRole)
    
    // Open in new tab for testing
    window.open(url, '_blank')
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Test Google OAuth Role Parameter</h2>
      
      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input
            type="radio"
            value="BRAND"
            checked={selectedRole === 'BRAND'}
            onChange={(e) => setSelectedRole(e.target.value as 'BRAND')}
          />
          Brand
        </label>
        <br />
        <label>
          <input
            type="radio"
            value="INFLUENCER"
            checked={selectedRole === 'INFLUENCER'}
            onChange={(e) => setSelectedRole(e.target.value as 'INFLUENCER')}
          />
          Influencer
        </label>
      </div>

      <button 
        onClick={testGoogleAuth}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#e91e63',
          color: 'white',
          border: 'none',
          borderRadius: '0.5rem',
          cursor: 'pointer'
        }}
      >
        Test Google Auth as {selectedRole}
      </button>

      <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
        <p><strong>Current URL will be:</strong></p>
        <code>https://api.influencetie.com/api/v1/auth/google?role={selectedRole}</code>
      </div>

      <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f5f5f5', borderRadius: '0.5rem' }}>
        <h4>Debug Info:</h4>
        <p><strong>Selected Role:</strong> {selectedRole}</p>
        <p><strong>Expected Backend Behavior:</strong></p>
        <ul>
          <li>Backend should receive role={selectedRole} in query params</li>
          <li>Backend should store this role in session</li>
          <li>When user is created, role should be set to {selectedRole}</li>
        </ul>
      </div>
    </div>
  )
}
