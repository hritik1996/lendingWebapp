import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './styles/ScrollPinnedSection.css'

interface Step {
  id: number
  number: string
  title: string
  description: string
  image: string
  color: string
}

interface ScrollPinnedSectionProps {
  steps?: Step[]
  className?: string
}

const defaultSteps: Step[] = [
  {
    id: 1,
    number: "01",
    title: "Smart Influencer Discovery",
    description: "AI-powered matching helps you find the perfect influencers aligned with your brand values, audience demographics, and campaign goals. Our advanced algorithm analyzes millions of profiles.",
    image: "/api/placeholder/500/400",
    color: "#667eea"
  },
  {
    id: 2,
    number: "02", 
    title: "Audience Deep Analytics",
    description: "Get comprehensive insights into your audience demographics, interests, engagement patterns, and behavioral data. Make data-driven decisions with our advanced analytics dashboard.",
    image: "/api/placeholder/500/400",
    color: "#764ba2"
  },
  {
    id: 3,
    number: "03",
    title: "Campaign Performance Tracking",
    description: "Monitor real-time ROI, conversion rates, engagement metrics, and campaign effectiveness. Track every aspect of your influencer marketing campaigns with detailed reporting.",
    image: "/api/placeholder/500/400", 
    color: "#f093fb"
  },
  {
    id: 4,
    number: "04",
    title: "Automated Workflow Management",
    description: "Streamline your entire influencer marketing workflow with automated brief creation, content approval, payment processing, and performance reporting.",
    image: "/api/placeholder/500/400",
    color: "#f5576c"
  }
]

const ScrollPinnedSection: React.FC<ScrollPinnedSectionProps> = ({ 
  steps = defaultSteps,
  className = ""
}) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      
      const container = containerRef.current
      const rect = container.getBoundingClientRect()
      const windowHeight = window.innerHeight
      
      // Check if section is in view
      const inView = rect.top <= 0 && rect.bottom >= windowHeight
      
      if (inView) {
        // Calculate scroll progress through the section
        const scrolled = Math.abs(rect.top)
        const sectionHeight = container.offsetHeight - windowHeight
        const progress = Math.min(scrolled / sectionHeight, 1)
        
        // Calculate active step based on progress
        const stepProgress = progress * (steps.length - 1)
        const newActiveIndex = Math.min(Math.floor(stepProgress), steps.length - 1)
        setActiveIndex(newActiveIndex)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [steps.length])

  const imageVariants = {
    initial: { opacity: 0, scale: 0.9, rotateY: -15 },
    animate: { opacity: 1, scale: 1, rotateY: 0 },
    exit: { opacity: 0, scale: 0.9, rotateY: 15 }
  }

  const numberVariants = {
    inactive: { scale: 1, opacity: 0.3 },
    active: { scale: 1.2, opacity: 1 }
  }

  const textVariants = {
    inactive: { opacity: 0.4, x: -10 },
    active: { opacity: 1, x: 0 }
  }

  return (
    <div 
      ref={containerRef}
      className={`scroll-pinned-section ${className}`}
      style={{ height: `${(steps.length + 1) * 100}vh` }}
    >
      <div className="sticky top-0 flex h-screen overflow-hidden">
        
        {/* Left Side - Sticky Image */}
        <div className="w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 relative">
          <div className="relative w-[500px] h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={steps[activeIndex].id}
                variants={imageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {/* Placeholder for image - replace with actual images */}
                <div 
                  className="w-full h-full rounded-2xl shadow-2xl flex items-center justify-center text-white text-2xl font-bold"
                  style={{ 
                    background: `linear-gradient(135deg, ${steps[activeIndex].color}, ${steps[activeIndex].color}88)`
                  }}
                >
                  Step {steps[activeIndex].number}
                  {/* Replace this div with actual image:
                  <img 
                    src={steps[activeIndex].image}
                    alt={steps[activeIndex].title}
                    className="w-full h-full object-cover rounded-2xl shadow-2xl"
                  />
                  */}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Background decoration */}
          <motion.div 
            className="absolute inset-0 opacity-10"
            animate={{ 
              background: `radial-gradient(circle at center, ${steps[activeIndex].color}22, transparent)` 
            }}
            transition={{ duration: 0.8 }}
          />
        </div>

        {/* Right Side - Scrollable Content */}
        <div className="w-1/2 flex flex-col justify-center px-16 py-20">
          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                className="relative"
                variants={textVariants}
                animate={index === activeIndex ? "active" : "inactive"}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                {/* Step Number */}
                <motion.div 
                  className="flex items-center mb-6"
                  variants={numberVariants}
                  animate={index === activeIndex ? "active" : "inactive"}
                  transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
                >
                  <span 
                    className="text-6xl font-bold mr-6 inline-block"
                    style={{ 
                      color: index === activeIndex ? step.color : '#CBD5E0',
                      textShadow: index === activeIndex ? `0 0 20px ${step.color}44` : 'none'
                    }}
                  >
                    {step.number}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-gray-300 to-transparent"></div>
                </motion.div>

                {/* Step Content */}
                <div className={`transition-all duration-500 ${
                  index === activeIndex ? 'text-gray-900' : 'text-gray-400'
                }`}>
                  <h3 className="text-3xl font-bold mb-4 leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-lg leading-relaxed max-w-lg">
                    {step.description}
                  </p>
                </div>

                {/* Active indicator line */}
                <motion.div
                  className="absolute left-0 top-0 w-1 h-full rounded-full"
                  style={{ backgroundColor: step.color, originY: 0 }}
                  initial={{ scaleY: 0 }}
                  animate={{ 
                    scaleY: index === activeIndex ? 1 : 0,
                    opacity: index === activeIndex ? 1 : 0
                  }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            ))}
          </div>
          
          {/* Progress indicator */}
          <div className="mt-16">
            <div className="flex items-center space-x-2">
              {steps.map((_, index) => (
                <motion.div
                  key={index}
                  className="h-2 bg-gray-200 rounded-full overflow-hidden flex-1"
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: steps[index].color }}
                    initial={{ width: '0%' }}
                    animate={{ 
                      width: index <= activeIndex ? '100%' : '0%'
                    }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-500">
              <span>Progress</span>
              <span>{Math.round(((activeIndex + 1) / steps.length) * 100)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScrollPinnedSection
