import React, { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './styles/StatsSection.css'

interface StatItem {
  icon: string
  number: string
  label: string
  description: string
  color?: string
}

const STATS: StatItem[] = [
  {
    icon: 'fas fa-users',
    number: '2.5M',
    label: 'Active Influencers',
    description: 'Verified creators across all platforms',
  },
  {
    icon: 'fas fa-building',
    number: '15K',
    label: 'Trusted Brands',
    description: 'Companies growing with our platform',
  },
  {
    icon: 'fas fa-handshake',
    number: '500K',
    label: 'Successful Campaigns',
    description: 'Completed collaborations and counting',
  },
  {
    icon: 'fas fa-chart-line',
    number: '98.5%',
    label: 'Success Rate',
    description: 'Campaign completion and satisfaction',
  },
  {
    icon: 'fas fa-globe',
    number: '150+',
    label: 'Countries',
    description: 'Global reach and presence',
    color: 'danger',
  },
  {
    icon: 'fas fa-dollar-sign',
    number: '$50M',
    label: 'Creator Earnings',
    description: 'Total paid to influencers',
    color: 'purple',
  },
]

const StatsSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedNumbers, setAnimatedNumbers] = useState<{ [key: string]: number }>({})
  const sectionRef = useRef<HTMLDivElement>(null)
  const stats: StatItem[] = STATS

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            // Animate numbers
            stats.forEach((stat, index) => {
              setTimeout(() => {
                animateNumber(stat.number, index)
              }, index * 200)
            })
          }
        })
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    // GSAP scroll animations for header and grid
    const ctx = gsap.context(() => {
      const section = sectionRef.current
      if (!section) return

      gsap.set(section.querySelector('.stats-header'), { opacity: 0 })
      gsap.set(section.querySelector('.stats-grid'), { opacity: 0 })

      gsap.fromTo(
        section.querySelector('.stats-header'),
        { x: () => -window.innerWidth, opacity: 0, force3D: true },
        {
          x: 0,
          opacity: 1,
          duration: 1.6,
          ease: 'power3.out',
          overwrite: 'auto',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      gsap.fromTo(
        section.querySelector('.stats-grid'),
        { x: () => window.innerWidth, opacity: 0, force3D: true },
        {
          x: 0,
          opacity: 1,
          duration: 1.8,
          ease: 'power3.out',
          overwrite: 'auto',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Optional: stagger children cards slightly when grid enters
      gsap.from(section.querySelectorAll('.stats-grid .stat-card'), {
        y: 20,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: section.querySelector('.stats-grid'),
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => {
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  const animateNumber = (targetNumber: string, index: number) => {
    const numericValue = parseFloat(targetNumber.replace(/[^\d.]/g, ''))
    const duration = 2000
    const steps = 60
    const increment = numericValue / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= numericValue) {
        current = numericValue
        clearInterval(timer)
      }
      
      setAnimatedNumbers(prev => ({
        ...prev,
        [index]: current
      }))
    }, duration / steps)
  }

  const formatNumber = (num: number, originalString: string) => {
    if (originalString.includes('%')) {
      return `${num.toFixed(1)}%`
    } else if (originalString.includes('M')) {
      return `${(num / 1000000).toFixed(1)}M`
    } else if (originalString.includes('K')) {
      return `${(num / 1000).toFixed(0)}K`
    } else if (originalString.includes('$')) {
      return `$${num.toFixed(0)}M`
    } else if (originalString.includes('+')) {
      return `${num.toFixed(0)}+`
    }
    return num.toFixed(0)
  }

  return (
    <section className="stats-section" ref={sectionRef}>
     
      <div className="container">

       

        <div className="stats-header">
          <div className="stats-badge">
          </div>
          <h2 className="stats-title">
            Trusted by <span className="text-pink">Millions Worldwide</span>
          </h2>
          <p className="stats-subtitle">
            Join the fastest-growing influencer marketing platform connecting creators 
            and brands across the globe with measurable results.
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className={`stat-card justify-content-center ${isVisible ? 'animate-in' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="stat-card-inner">
                <div className={`stat-icons `}>
                <div className="stat-number">
                    {animatedNumbers[index] !== undefined 
                      ? formatNumber(animatedNumbers[index], stat.number)
                      : '0'
                    }
                  </div>
                </div>
                <div className="stat-content">
                 
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-description">{stat.description}</div>
                </div>
                <div className="stat-glow"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
