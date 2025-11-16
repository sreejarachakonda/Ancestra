import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './Login.css'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await axios.post('/api/login', {
        username,
        password
      })

      if (response.data.success) {
        // Store token and user info
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('username', response.data.username)
        localStorage.setItem('name', response.data.name)
        
        // Redirect to chat
        navigate('/chat')
      }
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setError('Invalid username or password')
      } else if (err.code === 'ERR_NETWORK') {
        setError('Unable to connect to server. Please make sure the backend is running.')
      } else {
        setError('Login failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card card">
          <div className="login-header">
            <h1>👵 Chat with Grandma</h1>
            <p>Login to start chatting</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input"
                required
                disabled={loading}
                placeholder="Enter username"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                required
                disabled={loading}
                placeholder="Enter password"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary login-btn"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="login-info">
            <p><strong>Test Credentials:</strong></p>
            <p>Username: <code>admin</code> / Password: <code>admin123</code></p>
            <p>Username: <code>user</code> / Password: <code>user123</code></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login

