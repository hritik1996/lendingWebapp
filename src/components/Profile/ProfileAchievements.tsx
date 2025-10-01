import { useState } from 'react'
import './ProfileAchievements.css'

interface ProfileAchievementsProps {
  user: any
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  category: 'growth' | 'engagement' | 'content' | 'collaboration' | 'milestone'
  type: 'bronze' | 'silver' | 'gold' | 'platinum'
  progress: number
  maxProgress: number
  isUnlocked: boolean
  unlockedDate?: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  points: number
}

interface Badge {
  id: string
  name: string
  description: string
  icon: string
  color: string
  category: string
  earnedDate: string
  criteria: string
}

const mockAchievements: Achievement[] = [
  {
    id: '1',
    title: 'Rising Star',
    description: 'Gain 1,000 followers',
    icon: '⭐',
    category: 'growth',
    type: 'gold',
    progress: 1250,
    maxProgress: 1000,
    isUnlocked: true,
    unlockedDate: '2024-10-15',
    rarity: 'rare',
    points: 500
  },
  {
    id: '2',
    title: 'Engagement Master',
    description: 'Achieve 5% average engagement rate',
    icon: '💖',
    category: 'engagement',
    type: 'silver',
    progress: 4.2,
    maxProgress: 5.0,
    isUnlocked: false,
    rarity: 'epic',
    points: 300
  },
  {
    id: '3',
    title: 'Content Creator',
    description: 'Post 100 pieces of content',
    icon: '📸',
    category: 'content',
    type: 'bronze',
    progress: 156,
    maxProgress: 100,
    isUnlocked: true,
    unlockedDate: '2024-09-20',
    rarity: 'common',
    points: 200
  },
  {
    id: '4',
    title: 'Brand Partner',
    description: 'Complete 10 brand collaborations',
    icon: '🤝',
    category: 'collaboration',
    type: 'gold',
    progress: 8,
    maxProgress: 10,
    isUnlocked: false,
    rarity: 'rare',
    points: 750
  },
  {
    id: '5',
    title: 'Viral Sensation',
    description: 'Get 100K views on a single post',
    icon: '🚀',
    category: 'milestone',
    type: 'platinum',
    progress: 85200,
    maxProgress: 100000,
    isUnlocked: false,
    rarity: 'legendary',
    points: 1000
  },
  {
    id: '6',
    title: 'Community Builder',
    description: 'Get 1,000 comments in a month',
    icon: '💬',
    category: 'engagement',
    type: 'silver',
    progress: 420,
    maxProgress: 1000,
    isUnlocked: false,
    rarity: 'rare',
    points: 400
  }
]

const mockBadges: Badge[] = [
  {
    id: '1',
    name: 'Early Adopter',
    description: 'One of the first 1000 users on InfluenceTie',
    icon: '🎯',
    color: '#3b82f6',
    category: 'Platform',
    earnedDate: '2024-08-01',
    criteria: 'Joined in the first month'
  },
  {
    id: '2',
    name: 'Fashion Influencer',
    description: 'Verified fashion content creator',
    icon: '👗',
    color: '#ec4899',
    category: 'Niche',
    earnedDate: '2024-09-10',
    criteria: 'Consistently post fashion content'
  },
  {
    id: '3',
    name: 'Top Performer',
    description: 'In top 10% of creators this month',
    icon: '🏆',
    color: '#f59e0b',
    category: 'Performance',
    earnedDate: '2024-10-01',
    criteria: 'Outstanding engagement metrics'
  },
  {
    id: '4',
    name: 'Consistent Creator',
    description: 'Posted content for 30 consecutive days',
    icon: '📅',
    color: '#10b981',
    category: 'Activity',
    earnedDate: '2024-09-25',
    criteria: 'Daily posting streak'
  }
]

export default function ProfileAchievements({ user: _user }: ProfileAchievementsProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | Achievement['category']>('all')
  const [showBadges, setShowBadges] = useState(false)

  const formatProgress = (achievement: Achievement) => {
    if (achievement.category === 'engagement') {
      return `${achievement.progress}%`
    }
    if (achievement.progress >= 1000000) {
      return `${(achievement.progress / 1000000).toFixed(1)}M`
    }
    if (achievement.progress >= 1000) {
      return `${(achievement.progress / 1000).toFixed(1)}K`
    }
    return achievement.progress.toString()
  }

  const formatMaxProgress = (achievement: Achievement) => {
    if (achievement.category === 'engagement') {
      return `${achievement.maxProgress}%`
    }
    if (achievement.maxProgress >= 1000000) {
      return `${(achievement.maxProgress / 1000000).toFixed(1)}M`
    }
    if (achievement.maxProgress >= 1000) {
      return `${(achievement.maxProgress / 1000).toFixed(1)}K`
    }
    return achievement.maxProgress.toString()
  }

  const getProgressPercentage = (achievement: Achievement) => {
    return Math.min((achievement.progress / achievement.maxProgress) * 100, 100)
  }

  const getRarityColor = (rarity: Achievement['rarity']) => {
    switch (rarity) {
      case 'common': return '#6b7280'
      case 'rare': return '#3b82f6'
      case 'epic': return '#8b5cf6'
      case 'legendary': return '#f59e0b'
      default: return '#6b7280'
    }
  }

  // Utility function for achievement type colors (reserved for future use)
  // const getTypeColor = (type: Achievement['type']) => {
  //   switch (type) {
  //     case 'bronze': return '#cd7f32'
  //     case 'silver': return '#c0c0c0'
  //     case 'gold': return '#ffd700'
  //     case 'platinum': return '#e5e4e2'
  //     default: return '#6b7280'
  //   }
  // }

  const getCategoryIcon = (category: Achievement['category']) => {
    switch (category) {
      case 'growth': return 'bi bi-graph-up'
      case 'engagement': return 'bi bi-heart'
      case 'content': return 'bi bi-camera'
      case 'collaboration': return 'bi bi-handshake'
      case 'milestone': return 'bi bi-trophy'
      default: return 'bi bi-award'
    }
  }

  const filteredAchievements = activeFilter === 'all' 
    ? mockAchievements 
    : mockAchievements.filter(achievement => achievement.category === activeFilter)

  const totalPoints = mockAchievements
    .filter(a => a.isUnlocked)
    .reduce((sum, a) => sum + a.points, 0)

  const unlockedCount = mockAchievements.filter(a => a.isUnlocked).length
  const totalCount = mockAchievements.length

  return (
    <div className="profile-achievements">
      <div className="achievements-header">
        <div className="achievements-title">
          <h3>Achievements & Badges</h3>
          <p>Track your progress and showcase your accomplishments</p>
        </div>
        
        <div className="achievements-stats">
          <div className="stat-item">
            <div className="stat-icon">🏆</div>
            <div className="stat-content">
              <div className="stat-value">{unlockedCount}/{totalCount}</div>
              <div className="stat-label">Achievements</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">⭐</div>
            <div className="stat-content">
              <div className="stat-value">{totalPoints.toLocaleString()}</div>
              <div className="stat-label">Points</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">🎖️</div>
            <div className="stat-content">
              <div className="stat-value">{mockBadges.length}</div>
              <div className="stat-label">Badges</div>
            </div>
          </div>
        </div>
      </div>

      <div className="achievements-controls">
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${!showBadges ? 'active' : ''}`}
            onClick={() => setShowBadges(false)}
          >
            <i className="bi bi-trophy"></i>
            Achievements
          </button>
          <button 
            className={`toggle-btn ${showBadges ? 'active' : ''}`}
            onClick={() => setShowBadges(true)}
          >
            <i className="bi bi-award"></i>
            Badges
          </button>
        </div>

        {!showBadges && (
          <div className="category-filters">
            {[
              { key: 'all', label: 'All', icon: 'bi bi-grid' },
              { key: 'growth', label: 'Growth', icon: 'bi bi-graph-up' },
              { key: 'engagement', label: 'Engagement', icon: 'bi bi-heart' },
              { key: 'content', label: 'Content', icon: 'bi bi-camera' },
              { key: 'collaboration', label: 'Collaboration', icon: 'bi bi-handshake' },
              { key: 'milestone', label: 'Milestone', icon: 'bi bi-trophy' }
            ].map(filter => (
              <button
                key={filter.key}
                className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.key as any)}
              >
                <i className={filter.icon}></i>
                {filter.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="achievements-content">
        {!showBadges ? (
          <div className="achievements-grid">
            {filteredAchievements.map(achievement => (
              <div 
                key={achievement.id} 
                className={`achievement-card ${achievement.isUnlocked ? 'unlocked' : 'locked'} ${achievement.type}`}
              >
                <div className="achievement-header">
                  <div className="achievement-icon">
                    <span className="icon-emoji">{achievement.icon}</span>
                    {achievement.isUnlocked && (
                      <div className="unlock-badge">
                        <i className="bi bi-check-circle-fill"></i>
                      </div>
                    )}
                  </div>
                  
                  <div className="achievement-meta">
                    <div className="achievement-category">
                      <i className={getCategoryIcon(achievement.category)}></i>
                      <span>{achievement.category}</span>
                    </div>
                    <div className="achievement-rarity" style={{ color: getRarityColor(achievement.rarity) }}>
                      <span>{achievement.rarity}</span>
                    </div>
                  </div>
                </div>

                <div className="achievement-content">
                  <h4 className="achievement-title">{achievement.title}</h4>
                  <p className="achievement-description">{achievement.description}</p>
                  
                  <div className="achievement-progress">
                    <div className="progress-info">
                      <span className="progress-text">
                        {formatProgress(achievement)} / {formatMaxProgress(achievement)}
                      </span>
                      <span className="progress-percentage">
                        {Math.round(getProgressPercentage(achievement))}%
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${getProgressPercentage(achievement)}%`,
                          background: achievement.isUnlocked ? '#10b981' : '#e91e63'
                        }}
                      ></div>
                    </div>
                  </div>

                  <div className="achievement-footer">
                    <div className="achievement-points">
                      <i className="bi bi-star-fill"></i>
                      <span>{achievement.points} points</span>
                    </div>
                    {achievement.isUnlocked && achievement.unlockedDate && (
                      <div className="unlock-date">
                        <i className="bi bi-calendar"></i>
                        <span>Unlocked {new Date(achievement.unlockedDate).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="badges-grid">
            {mockBadges.map(badge => (
              <div key={badge.id} className="badge-card">
                <div className="badge-icon" style={{ background: badge.color }}>
                  <span>{badge.icon}</span>
                </div>
                <div className="badge-content">
                  <h4 className="badge-name">{badge.name}</h4>
                  <p className="badge-description">{badge.description}</p>
                  <div className="badge-meta">
                    <div className="badge-category">
                      <span>{badge.category}</span>
                    </div>
                    <div className="badge-date">
                      <i className="bi bi-calendar"></i>
                      <span>{new Date(badge.earnedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="badge-criteria">
                    <i className="bi bi-info-circle"></i>
                    <span>{badge.criteria}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {!showBadges && (
        <div className="achievements-summary">
          <div className="summary-card">
            <h4>Achievement Summary</h4>
            <div className="summary-stats">
              <div className="summary-item">
                <span className="summary-label">Progress:</span>
                <span className="summary-value">{Math.round((unlockedCount / totalCount) * 100)}% Complete</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Next Goal:</span>
                <span className="summary-value">
                  {mockAchievements.find(a => !a.isUnlocked)?.title || 'All Complete!'}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Level:</span>
                <span className="summary-value">
                  {totalPoints >= 2000 ? 'Expert' : totalPoints >= 1000 ? 'Advanced' : totalPoints >= 500 ? 'Intermediate' : 'Beginner'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
