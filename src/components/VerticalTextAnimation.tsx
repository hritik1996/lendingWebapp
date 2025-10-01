import React, { useEffect, useState } from 'react'
import './styles/VerticalTextAnimation.css'

interface VerticalTextAnimationProps {
  text: string
  className?: string
  animationType?: 'slideUp' | 'bounce' | 'fade' | 'typewriter'
  delay?: number
  speed?: number
  splitBy?: 'word' | 'character'
  gap?: number // space (in px) after each item
}

const VerticalTextAnimation: React.FC<VerticalTextAnimationProps> = ({
  text,
  className = '',
  animationType = 'slideUp',
  delay = 100,
  speed = 0.6,
  splitBy = 'word',
  gap = 6
}) => {
  const [visibleItems, setVisibleItems] = useState<number[]>([])

  // Split text by words or characters
  const textItems = splitBy === 'word' 
    ? text.split(' ').filter(word => word.length > 0)
    : text.split('')

  useEffect(() => {
    const timer = setTimeout(() => {
      textItems.forEach((_, index) => {
        setTimeout(() => {
          setVisibleItems(prev => [...prev, index])
        }, index * delay)
      })
    }, 300) // Initial delay

    return () => clearTimeout(timer)
  }, [textItems.length, delay])

  return (
    <div className={`vertical-text-container ${className}`}>
      {textItems.map((item, index) => (
        <span
          key={index}
          className={`vertical-text-item ${animationType} ${
            visibleItems.includes(index) ? 'visible' : ''
          }`}
          style={{
            animationDuration: `${speed}s`,
            animationDelay: `${index * delay}ms`,
            marginRight: splitBy === 'word' && index < textItems.length - 1 ? `${gap}px` : undefined
          }}
        >
          {item}
        </span>
      ))}
    </div>
  )
}

export default VerticalTextAnimation
