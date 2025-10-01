import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import VerifyEmail from './pages/VerifyEmail'
import TestRegistration from './pages/TestRegistration'
import ForgotPassword from './pages/ForgotPassword'
import AuthCallback from './pages/AuthCallback'
import TestGoogleAuth from './pages/TestGoogleAuth'
import LogoutSuccess from './pages/LogoutSuccess'
import SessionExpired from './pages/SessionExpired'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Contact from './pages/Contact'
import Influencers from './pages/Influencers'
import Campaigns from './pages/Campaigns'
import HeroSection from './components/HeroSection'
import DashboardLayout from './components/Dashboard/DashboardLayout'
import DashboardHome from './pages/Dashboard/DashboardHome'
import Profile from './pages/Dashboard/Profile'
import Search from './pages/Dashboard/Search'
import Proposals from './pages/Dashboard/Proposals'
import DashboardCampaigns from './pages/Dashboard/Campaigns'
import Applications from './pages/Dashboard/Applications'
import Inbox from './pages/Dashboard/Inbox'
import SentEmails from './pages/Dashboard/SentEmails'
import Analytics from './pages/Dashboard/Analytics'
import Media from './pages/Dashboard/Media'
import Monitoring from './pages/Dashboard/Monitoring'
import Payments from './pages/Dashboard/Payments'
import Billing from './pages/Dashboard/Billing'
import Reports from './pages/Dashboard/Reports'
import CreateCampaign from './pages/Dashboard/CreateCampaign'
import Settings from './pages/Dashboard/Settings'

import StatsSection from './components/StatsSection'
import PlatformBenefits from './components/PlatformBenefits'
import HowItWorks from './components/HowItWorks'
import TestimonialsSection from './components/TestimonialsSection'
import TrustedBy from './components/TrustedBy'
import CTASection from './components/CTASection'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import './App.css'
import '../src/styles/layout.scss'
import Describe from './components/Describe/Describe.tsx'
import Approch from './components/Approch/Approch.tsx'
import Ourworks from './components/Ourworks/Ourworks.tsx'
import TopBrand from './components/TopBrand/TopBrand.tsx'
// Loading animation imports temporarily commented out for development
// import { useEffect,useState } from "react";
// import loadingVideo from '../src/assets/image/video/logo-video.gif'
import Sucess from './components/Sucess/Sucess.tsx'
function App() {
  // Loading animation temporarily commented out for development
  // const [isLoading, setIsLoading] = useState(true);
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setIsLoading(false);
  //   }, 4000);
  //   return () => clearTimeout(timer);
  // }, []);

  // if (isLoading) {
  //   return (
  //     <div className='w-100 h-100 loader-container-withbg'>
  //       <div className="loader-container">
  //       <img src={loadingVideo} alt="loading" className='w-100 loading-video' />
  //     </div>
  //     </div>
  //   );
  // }



  return (
    <Routes>
      {/* Dashboard Routes - No Header/Footer */}
      <Route path="/dashboard/*" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="search" element={<Search />} />
        <Route path="campaigns" element={<DashboardCampaigns />} />
        <Route path="campaigns/create" element={<CreateCampaign />} />
        <Route path="proposals" element={<Proposals />} />
        <Route path="applications" element={<Applications />} />
        <Route path="lists" element={<Page title="Lists" />} />
        <Route path="inbox" element={<Inbox />} />
        <Route path="sent" element={<SentEmails />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="media" element={<Media />} />
        <Route path="monitoring" element={<Monitoring />} />
        <Route path="payments" element={<Payments />} />
        <Route path="reports" element={<Reports />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="billing" element={<Billing />} />
      </Route>

      {/* Regular Pages - With Header/Footer */}
      <Route path="*" element={
    <div className="d-flex flex-column min-vh-100 w-100">
      <Header />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
              <Route path="/verify-email" element={<VerifyEmail />} />
              <Route path="/test-registration" element={<TestRegistration />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/test-google-auth" element={<TestGoogleAuth />} />
          <Route path="/logout-success" element={<LogoutSuccess />} />
          <Route path="/session-expired" element={<SessionExpired />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/onboarding/influencer" element={<OnboardingInfluencer />} />
          <Route path="/onboarding/brand" element={<OnboardingBrand />} />
          <Route path="/influencers" element={<Influencers />} />
          <Route path="/influencer/:id" element={<InfluencerProfile />} />
          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/campaigns/:id" element={<CampaignDetails />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/settings/profile" element={<SettingsProfile />} />
          <Route path="/settings/billing" element={<SettingsBilling />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
      } />
    </Routes>
  )
}

function Page({ title }: { title: string }) {
  return (
    <div className="container py-5">
      <div className="p-5 bg-white rounded-4 shadow-soft border">
        <h1 className="mb-0">{title}</h1>
        <p className="text-muted mt-2">Placeholder</p>
      </div>
    </div>
  )
}

const Landing = () => (
  <div>
    <HeroSection />
    <TopBrand />
    <Sucess />
    <Approch />
    <Describe />
    <StatsSection />
    {/* <FeaturesSection /> */}
    <PlatformBenefits />
    <Ourworks />
    <HowItWorks />
    <TestimonialsSection />
    <TrustedBy />
    <CTASection />
  </div>
)

// Login, Register, and ForgotPassword components are now imported from separate files
const OnboardingInfluencer = () => (
  <div className="register-container">
    <div className="register-background bg-gradient-primary">
      <div className="register-shape register-shape-1 animate-float"></div>
      <div className="register-shape register-shape-2 animate-pulse"></div>
      <div className="register-shape register-shape-3 animate-float"></div>
    </div>

    <div className="container-fluid px-0 register-content">
      <div className="inner-padding">
        <div className="row min-vh-100 align-items-center justify-content-center">
          <div className="col-lg-6 d-none d-lg-block">
            <div className="register-branding">
              <div className="animate-fade-in-up">
                <Link to="/" className="register-brand-link">
                  <h2 className="register-brand-title">InfluenceTie</h2>
                </Link>
                
                <h1 className="display-4 fw-bold mb-4 register-main-title">
                  Welcome to the
                  <span className="d-block">Influencer Hub!</span>
                </h1>
                
                <p className="lead mb-5 register-description">
                  Start connecting with top brands, create amazing campaigns, and grow your influence.
                </p>

                <div className="row g-4 mb-5">
                  <div className="col-6">
                    <div className="register-trust-indicator">
                      <div className="register-trust-icon">
                        <i className="bi bi-star-fill text-white"></i>
                      </div>
                      <div>
                        <div className="register-trust-title">Premium</div>
                        <div className="register-trust-subtitle">Campaigns</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="register-trust-indicator">
                      <div className="register-trust-icon">
                        <i className="bi bi-cash-stack text-white"></i>
                      </div>
                      <div>
                        <div className="register-trust-title">High</div>
                        <div className="register-trust-subtitle">Earnings</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 mt-5 mb-4">
            <div className="d-flex justify-content-center">
              <div className="animate-slide-in-right register-form-container">
                <div className="register-form-card shadow-xl">
                  <div className="register-form-header text-center">
                    <div className="register-form-icon">
                      <i className="bi bi-person-check-fill text-pink fs-2"></i>
                    </div>
                    <h2 className="register-form-title">Welcome, Influencer!</h2>
                    <p className="register-form-subtitle">Your account has been created successfully.</p>
                  </div>

                  <div className="p-4">
                    <div className="alert alert-success mb-4">
                      <i className="bi bi-check-circle-fill me-2"></i>
                      Registration completed! Start exploring campaigns.
                    </div>

                    <div className="d-grid gap-3">
                      <Link to="/dashboard" className="btns-hover btns-primary">
                        <i className="bi bi-speedometer2 me-2"></i>
                        Go to Dashboard
                      </Link>
                      <Link to="/influencers" className="btn btn-outline-secondary">
                        <i className="bi bi-search me-2"></i>
                        Browse Campaigns
                      </Link>
                    </div>

                    <div className="text-center mt-4">
                      <small className="text-muted">
                        Complete your profile to get better campaign matches
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const OnboardingBrand = () => (
  <div className="register-container">
    <div className="register-background bg-gradient-primary">
      <div className="register-shape register-shape-1 animate-float"></div>
      <div className="register-shape register-shape-2 animate-pulse"></div>
      <div className="register-shape register-shape-3 animate-float"></div>
    </div>

    <div className="container-fluid px-0 register-content">
      <div className="inner-padding">
        <div className="row min-vh-100 align-items-center justify-content-center">
          <div className="col-lg-6 d-none d-lg-block">
            <div className="register-branding">
              <div className="animate-fade-in-up">
                <Link to="/" className="register-brand-link">
                  <h2 className="register-brand-title">InfluenceTie</h2>
                </Link>
                
                <h1 className="display-4 fw-bold mb-4 register-main-title">
                  Welcome to the
                  <span className="d-block">Brand Portal!</span>
                </h1>
                
                <p className="lead mb-5 register-description">
                  Connect with top influencers, launch successful campaigns, and grow your brand reach.
                </p>

                <div className="row g-4 mb-5">
                  <div className="col-6">
                    <div className="register-trust-indicator">
                      <div className="register-trust-icon">
                        <i className="bi bi-people-fill text-white"></i>
                      </div>
                      <div>
                        <div className="register-trust-title">50K+</div>
                        <div className="register-trust-subtitle">Influencers</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="register-trust-indicator">
                      <div className="register-trust-icon">
                        <i className="bi bi-graph-up text-white"></i>
                      </div>
                      <div>
                        <div className="register-trust-title">98%</div>
                        <div className="register-trust-subtitle">Success Rate</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 mt-5 mb-4">
            <div className="d-flex justify-content-center">
              <div className="animate-slide-in-right register-form-container">
                <div className="register-form-card shadow-xl">
                  <div className="register-form-header text-center">
                    <div className="register-form-icon">
                      <i className="bi bi-building-check text-pink fs-2"></i>
                    </div>
                    <h2 className="register-form-title">Welcome, Brand!</h2>
                    <p className="register-form-subtitle">Your company account is ready to go.</p>
                  </div>

                  <div className="p-4">
                    <div className="alert alert-success mb-4">
                      <i className="bi bi-check-circle-fill me-2"></i>
                      Registration completed! Start finding influencers.
                    </div>

                    <div className="d-grid gap-3">
                      <Link to="/dashboard" className="btns-hover btns-primary">
                        <i className="bi bi-speedometer2 me-2"></i>
                        Go to Dashboard
                      </Link>
                      <Link to="/campaigns" className="btn btn-outline-secondary">
                        <i className="bi bi-megaphone me-2"></i>
                        Create Campaign
                      </Link>
                    </div>

                    <div className="text-center mt-4">
                      <small className="text-muted">
                        Set up your first campaign to start collaborating
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

// Influencers component is now imported from separate file
const InfluencerProfile = () => <Page title="Influencer Profile" />
// Campaigns component is now imported from separate file
const CampaignDetails = () => <Page title="Campaign Details" />
const Messages = () => <Page title="Messages" />
const SettingsProfile = () => <Page title="Settings • Profile" />
const SettingsBilling = () => <Page title="Settings • Billing" />
const Admin = () => <Page title="Admin" />

export default App
