import { useAuth } from '../../context/AuthContext'
import InfluencerDiscovery from './InfluencerDiscovery'
import SearchOffers from './SearchOffers'

export default function Search() {
  const { user } = useAuth()
  const isInfluencer = user?.role === 'INFLUENCER'
  
  // Influencers search for offers/campaigns
  if (isInfluencer) {
    return <SearchOffers />
  }
  
  // Brands search for influencers with advanced discovery
  return <InfluencerDiscovery />
}
