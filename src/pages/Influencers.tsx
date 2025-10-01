import { useState } from 'react'
import InfluencerHeader from '../components/InfluencerHeader'
import InfluencerFilters from '../components/InfluencerFilters'
import InfluencerCard from '../components/InfluencerCard'
import './styles/Influencers.css'

interface Influencer {
  id: string
  name: string
  username: string
  avatar: string
  followers: number
  engagement: number
  category: string
  location: string
  rate: number
  platforms: string[]
}

// Mock data
const mockInfluencers: Influencer[] = [
  {
    id: '1',
    name: 'Ram Sharma',
    username: '@ramsharma',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    followers: 125000,
    engagement: 4.2,
    category: 'Fashion',
    location: 'Mumbai, India',
    rate: 15000,
    platforms: ['Instagram', 'YouTube']
  },
  {
    id: '2',
    name: 'Rahul Gupta',
    username: '@rahultech',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    followers: 89000,
    engagement: 3.8,
    category: 'Technology',
    location: 'Bangalore, India',
    rate: 12000,
    platforms: ['Instagram', 'Twitter']
  },
  {
    id: '3',
    name: 'Ananya Patel',
    username: '@ananyafood',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    followers: 67000,
    engagement: 5.1,
    category: 'Food',
    location: 'Delhi, India',
    rate: 8000,
    platforms: ['Instagram', 'TikTok']
  }
]

export default function Influencers() {
  const [sortBy, setSortBy] = useState('followers')
  const [influencers] = useState(mockInfluencers)

  const handleClearFilters = () => {
    console.log('Filters cleared')
  }

  const handleSortChange = (value: string) => {
    setSortBy(value)
  }

  return (
    <div className="influencers-page">
      <div className="container-fluid px-0">
        <InfluencerHeader 
          totalInfluencers={influencers.length}
          sortBy={sortBy}
          onSortChange={handleSortChange}
        />
        
        <div className="inner-padding">
          <div className="row">
            <div className="col-lg-3 mb-4">
              <InfluencerFilters onClearFilters={handleClearFilters} />
            </div>
            
            <div className="col-lg-9">
              <div className="influencers-grid">
                {influencers.map((influencer) => (
                  <InfluencerCard 
                    key={influencer.id} 
                    influencer={influencer} 
                  />
                ))}
              </div>
              
              <nav aria-label="Influencers pagination" className="pagination-nav">
                <ul className="pagination justify-content-center">
                  <li className="page-item">
                    <a className="page-link" href="#" aria-label="Previous">
                      Previous
                    </a>
                  </li>
                  <li className="page-item active">
                    <a className="page-link" href="#">1</a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">2</a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">3</a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#" aria-label="Next">
                      Next
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}