import React from 'react'
import './styles/InfiniteSlider.css'

interface InfiniteSliderProps {
  children: React.ReactNode[]
  speed?: number
  direction?: 'left' | 'right'
  className?: string
  pauseOnHover?: boolean
  itemClassName?: string
}

const InfiniteSlider: React.FC<InfiniteSliderProps> = ({ 
  children,
  speed = 30, 
  direction = 'left',
  className = '',
  pauseOnHover = true,
  itemClassName = ''
}) => {
  // Duplicate children array for seamless infinite loop
  const duplicatedChildren = [...children, ...children, ...children]

  return (
    <div className={`infinite-slider-container ${className}`}>
      <div 
        className={`infinite-slider-track mb-4 ${direction === 'right' ? 'reverse' : ''} ${pauseOnHover ? 'pause-on-hover' : ''}`}
        style={{ 
          '--animation-duration': `${speed}s`
        } as React.CSSProperties}
      >
        {duplicatedChildren.map((child, index) => (
          <div 
            key={index}
            className={`infinite-slider-item ${itemClassName}`}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  )
}

export default InfiniteSlider
