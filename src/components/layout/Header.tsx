import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/image/logo.png'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <header className={`it-header ${mobileMenuOpen ? 'it-header--open' : ''}`}>
      <nav className="it-nav container px-2 px-md-0" role="navigation" aria-label="Main navigation">
        {/* Logo */}
        <Link to="/" className="it-logo" aria-label="InfluenceTie Home">
          <img src={logo} alt="InfluenceTie" />
        </Link>

        {/* Mobile Menu Toggle */}
        <button 
          className="it-burger"
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        {/* Desktop Actions */}
        <div className="it-actions">
          <Link 
            to="/login" 
            className="btns-primary"
            aria-label="Sign in to your account"
          >
            Sign in
          </Link>
          <Link 
            to="/register" 
            className="button-80"
            aria-label="Get started with InfluenceTie"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        id="mobile-menu"
        className="it-mobile-menu"
        role="menu"
        aria-hidden={!mobileMenuOpen}
      >
        <Link 
          to="/login" 
          className="it-mobile-link"
          onClick={() => setMobileMenuOpen(false)}
          role="menuitem"
        >
          Sign in
        </Link>
        <Link 
          to="/register" 
          className="btn it-cta"
          onClick={() => setMobileMenuOpen(false)}
          role="menuitem"
        >
          Get Started
        </Link>
      </div>
    </header>
  )
}
