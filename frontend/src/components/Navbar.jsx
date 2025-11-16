import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsLoggedIn(!!token)
  }, [location])

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    localStorage.removeItem('name')
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🏛️</span>
          <span className="logo-text">Ancestra</span>
        </Link>
        
        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <Link 
              to="/" 
              className={isActive('/') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/explore-heritage" 
              className={isActive('/explore-heritage') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              Explore Heritage
            </Link>
          </li>
          <li>
            <Link 
              to="/chat" 
              className={isActive('/chat') || isActive('/grandma-ai') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              Chat with Grandma
            </Link>
          </li>
          <li>
            <Link 
              to="/quiz" 
              className={isActive('/quiz') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              Quiz
            </Link>
          </li>
          <li>
            <Link 
              to="/vr-tours" 
              className={isActive('/vr-tours') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              AR/VR 360° Tours
            </Link>
          </li>
          <li>
            <Link 
              to="/about" 
              className={isActive('/about') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              to="/contact" 
              className={isActive('/contact') ? 'active' : ''}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </li>
          {isLoggedIn ? (
            <li>
              <button 
                onClick={handleLogout}
                className="logout-btn"
              >
                Logout
              </button>
            </li>
          ) : (
            <li>
              <Link 
                to="/login" 
                className={isActive('/login') ? 'active' : ''}
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar

