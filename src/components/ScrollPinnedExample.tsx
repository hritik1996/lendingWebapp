import React from 'react'
import ScrollPinnedSection from './ScrollPinnedSection'

// Custom steps data - replace with your actual content
const customSteps = [
  {
    id: 1,
    number: "01",
    title: "Discover Perfect Influencers",
    description: "Use our AI-powered search to find influencers that perfectly match your brand values, target audience, and campaign objectives. Filter by demographics, engagement rates, and niche categories.",
    image: "/api/placeholder/500/400", // Replace with actual image paths
    color: "#667eea"
  },
  {
    id: 2,
    number: "02",
    title: "Campaign Planning & Strategy",
    description: "Create comprehensive campaign briefs, set clear deliverables, and establish timelines. Our platform helps you plan every aspect of your influencer marketing strategy with precision.",
    image: "/api/placeholder/500/400",
    color: "#764ba2"
  },
  {
    id: 3,
    number: "03", 
    title: "Real-Time Performance Analytics",
    description: "Monitor your campaigns with detailed analytics dashboard. Track engagement rates, reach, conversions, and ROI in real-time to optimize your strategy and maximize results.",
    image: "/api/placeholder/500/400",
    color: "#f093fb"
  },
  {
    id: 4,
    number: "04",
    title: "Secure Payment & Reporting",
    description: "Handle payments securely with escrow protection and milestone-based releases. Generate comprehensive reports for stakeholders with detailed performance insights and recommendations.",
    image: "/api/placeholder/500/400", 
    color: "#f5576c"
  }
]

const ScrollPinnedExample: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header Section */}
      <div className="text-center py-20 px-4">
        <h2 className="text-5xl font-bold text-gray-900 mb-6">
          How Our Platform Works
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover how our comprehensive influencer marketing platform streamlines 
          your entire workflow from discovery to reporting.
        </p>
      </div>

      {/* Scroll Pinned Section */}
      <ScrollPinnedSection steps={customSteps} />

      {/* Footer Section */}
      <div className="text-center py-20 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">
          Ready to Get Started?
        </h3>
        <p className="text-lg text-gray-600 mb-8">
          Join thousands of brands already using our platform
        </p>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300">
          Start Your Campaign Today
        </button>
      </div>
    </div>
  )
}

export default ScrollPinnedExample
