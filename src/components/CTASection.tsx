import { Link } from 'react-router-dom'
import './styles/CTASection.css'

export default function CTASection() {
  return (
    <section className="cta-gradient position-relative overflow-hidden">
      <div className='wave-wrap'></div>
      {/* Background Shapes */}
      <div className="container-fluid position-relative py-5 px-0" style={{ zIndex: 2 }}>
        <div className="inner-padding">
        <div className="row justify-content-center text-center text-white">
          <div className="col-lg-8">
            <div className="animate-fade-in-up">
              {/* Badge */}
             

              {/* Main Heading */}
              <h2 className="display-4 fw-bold mb-4 heading-2">
                Ready to Transform Your 
                <span className="d-block">Brand's Influence?</span>
              </h2>

              {/* Description */}
              <p className="lead mb-5 opacity-90 mx-auto text-xs" style={{ maxWidth: '600px' }}>
                Join thousands of successful brands and influencers who trust InfluenceTie 
                for their marketing campaigns. Start your free account today and discover 
                the power of authentic partnerships.
              </p>

              {/* CTA Buttons */}
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center mb-5">
                <Link 
                  to="/register" 
                  className="btns-primary"
                >
                  <i className="bi bi-rocket-takeoff me-2"></i>
                  Start Free Trial
                </Link>
                <Link 
                  to="/campaigns" 
                  className="button-80 d-flex align-items-center justify-content-center"
                >
                  <i className="bi bi-play-circle me-2"></i>
                  View Campaigns
                </Link>
              </div>

              {/* Role Selection */}
              <div className="row g-4 mt-4">
                <div className="col-md-6">
                  <Link 
                    to="/onboarding/brand" 
                    className="card bg-white bg-opacity-10 border-0 text-white text-decoration-none hover-lift h-100 backdrop-blur"
                  >
                    <div className="card-body p-4 text-center">
                      <div className="bg-white bg-opacity-20 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                        <i className="bi bi-building fs-3 text-pink"></i>
                      </div>
                      <h5 className="fw-bold mb-2">I'm a Brand</h5>
                      <p className="mb-3 opacity-90">
                        Find influencers, launch campaigns, and track performance
                      </p>
                      <div className="d-flex justify-content-center gap-3 text-sm opacity-75">
                        <span><i className="bi bi-check me-1"></i>Campaign Management</span>
                        <span><i className="bi bi-check me-1"></i>Analytics</span>
                      </div>
                    </div>
                  </Link>
                </div>

                <div className="col-md-6">
                  <Link 
                    to="/onboarding/influencer" 
                    className="card bg-white bg-opacity-10 border-0 text-white text-decoration-none hover-lift h-100 backdrop-blur"
                  >
                    <div className="card-body p-4 text-center">
                      <div className="bg-white bg-opacity-20 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                        <i className="bi bi-person-hearts fs-3 text-pink"></i>
                      </div>
                      <h5 className="fw-bold mb-2">I'm an Influencer</h5>
                      <p className="mb-3 opacity-90">
                        Get discovered, collaborate with brands, and earn money
                      </p>
                      <div className="d-flex justify-content-center gap-3 text-sm opacity-75">
                        <span><i className="bi bi-check me-1"></i>Brand Partnerships</span>
                        <span><i className="bi bi-check me-1"></i>Secure Payments</span>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="row g-4 mt-5 pt-2 border-top border-white border-opacity-20">
                <div className="col-md-4">
                  <div className="d-flex align-items-center justify-content-center opacity-90">
                    <i className="bi bi-shield-check fs-4 me-2"></i>
                    <span>Secure & Trusted</span>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="d-flex align-items-center justify-content-center opacity-90">
                    <i className="bi bi-headset fs-4 me-2"></i>
                    <span>24/7 Support</span>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="d-flex align-items-center justify-content-center opacity-90">
                    <i className="bi bi-award fs-4 me-2"></i>
                    <span>Industry Leading</span>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-2 pt-2">
                <p className="mb-2 opacity-75">Questions? We're here to help!</p>
                <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center align-items-center">
                  <a href="mailto:hello@influencetie.com" className="text-white text-decoration-none opacity-90 hover-opacity-100">
                    <i className="bi bi-envelope me-2"></i>
                    hello@influencetie.com
                  </a>
                  <a href="tel:+911234567890" className="text-white text-decoration-none opacity-90 hover-opacity-100">
                    <i className="bi bi-telephone me-2"></i>
                    +91 12345 67890
                  </a>
                  <button className="btn btn-outline-light btn-sm rounded-pill px-4">
                    <i className="bi bi-calendar-check me-2"></i>
                    Schedule Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
