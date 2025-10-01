import React, { useEffect, useRef, useCallback } from 'react'

interface StackCardsProps {
  children: React.ReactNode[]
}

const StackCards: React.FC<StackCardsProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const lastScrollTopRef = useRef(0)

  const handleScroll = useCallback(() => {
    const container = containerRef.current
    const cards = cardsRef.current.filter(card => card !== null)
    
    if (!container || cards.length === 0) return

    const containerRect = container.getBoundingClientRect()
    const windowHeight = window.innerHeight + 300
    const scrollPosition = window.scrollY
    const scrollDown = scrollPosition > lastScrollTopRef.current
    lastScrollTopRef.current = scrollPosition <= 0 ? 0 : scrollPosition

    const progress = Math.max(0, (scrollPosition - containerRect.top + windowHeight) / (windowHeight * 2))

    // Apply transformations in reverse order
    const numCards = cards.length
    for (let index = numCards - 1; index >= 0; index--) {
      const card = cards[index]
      if (!card) continue

      if (index === numCards - 1) { 
        // Apply to the last card only so it scrolls faster
        if (scrollPosition > containerRect.top - windowHeight * 0.2) {
          card.classList.add('slide-up')
        } else {
          card.classList.remove('slide-up')
        }
      } else {
        if (scrollDown) {
          if (index >= numCards - progress && index !== numCards - 1) { 
            // Exclude the last card
            card.classList.add('slide-up')
          } else {
            card.classList.remove('slide-up')
          }
        } else {
          if (index > numCards - progress - 1 && index !== numCards - 1) { 
            // Exclude the last card
            card.classList.add('slide-up')
          } else {
            card.classList.remove('slide-up')
          }
        }
      }
    }
  }, [])

  useEffect(() => {
    document.addEventListener('scroll', handleScroll)
    
    return () => {
      document.removeEventListener('scroll', handleScroll)
    }
  }, [handleScroll])

  return (
    <div className="stack-cards-container" ref={containerRef}>
      {children.map((child, index) => (
        <div
          key={index}
          className="stack-cards__item"
          ref={(el) => {
            cardsRef.current[index] = el
          }}
        >
          {child}
        </div>
      ))}
    </div>
  )
}

export default StackCards
