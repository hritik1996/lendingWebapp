import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function TestRegistration() {
  const [email, setEmail] = useState('test@example.com')
  const [password, setPassword] = useState('123456')
  const [isLoading, setIsLoading] = useState(false)
  const [response, setResponse] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  
  const { register, user } = useAuth()

  const handleTestRegister = async () => {
    setIsLoading(true)
    setError(null)
    setResponse(null)
    
    try {
      const result = await register({
        email,
        password,
        role: 'INFLUENCER',
        firstName: 'Test',
        lastName: 'User',
        phone: '+911234567890'
      })
      
      setResponse(result)
      console.log('Test registration result:', result)
    } catch (err: any) {
      setError(err.message)
      console.error('Test registration error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h3>Test Registration API</h3>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              
              <button
                className="btn btn-primary"
                onClick={handleTestRegister}
                disabled={isLoading}
              >
                {isLoading ? 'Testing...' : 'Test Registration'}
              </button>
              
              {error && (
                <div className="alert alert-danger mt-3">
                  <strong>Error:</strong> {error}
                </div>
              )}
              
              {response && (
                <div className="alert alert-success mt-3">
                  <strong>Success!</strong>
                  <pre>{JSON.stringify(response, null, 2)}</pre>
                </div>
              )}
              
              {user && (
                <div className="alert alert-info mt-3">
                  <strong>Current User:</strong>
                  <pre>{JSON.stringify(user, null, 2)}</pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
