import { Link } from 'react-router-dom'
import logo from '../../assets/image/logo.png'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="it-footer">
      <div className="container it-footer-row">
        {/* Left Side - Logo & Copyright */}
        <div className="it-foot-left">
          <Link to="/" className="it-logo" aria-label="InfluenceTie Home">
            <img src={logo} alt="InfluenceTie" />
          </Link>
          <span>© {currentYear}</span>
        </div>

        {/* Right Side - Links */}
        <nav className="it-foot-links" aria-label="Footer navigation">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  )
}
