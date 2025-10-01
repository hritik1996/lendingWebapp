import { Link } from 'react-router-dom'
import './styles/Footer.css'
import logo from '../assets/image/logo.png'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-fluid footer-content">
        <div className="footer-inner-padding">
          <div className="row footer-row">
            <div className="col-md-6">
              <div className="footer-brand">
                <img src={logo} alt="logpo" className='w-100' />
                <span className="footer-copyright d-flex"><span>© </span>{new Date().getFullYear()}</span>
              </div>
            </div>
            <div className="col-md-6">
              <div className="footer-links">
                <Link className="footer-link" to="/privacy">Privacy</Link>
                <Link className="footer-link" to="/terms">Terms</Link>
                <Link className="footer-link" to="/contact">Contact</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
