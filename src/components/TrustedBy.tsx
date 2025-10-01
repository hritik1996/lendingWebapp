import { useEffect, useState, useRef } from 'react'
import './styles/TrustedBy.css'

const TrustedBy: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  const testimonials = [
    {
      quote: "InfluenceTie transformed our influencer marketing strategy. We reached 15M+ users across India with authentic creator partnerships that drove real conversions.",
      author: "Priya Sharma",
      position: "Head of Digital Marketing",
      company: "Flipkart",
      avatar: "bi bi-person-circle",
      rating: 5
    },
    {
      quote: "The platform's AI-powered matching helped us find the perfect food influencers. Our campaign engagement increased by 400% in just 3 months.",
      author: "Rahul Gupta",
      position: "Brand Manager",
      company: "Zomato",
      avatar: "bi bi-person-circle",
      rating: 4
    },
    {
      quote: "Working with InfluenceTie has been a game-changer. The quality of creators and campaign management tools are unmatched in the Indian market.",
      author: "Ananya Patel",
      position: "Marketing Head",
      company: "Myntra",
      avatar: "bi bi-person-circle",
      rating: 5
    }
  ]

  useEffect(() => {
    // Set visible immediately to ensure content shows
    setIsVisible(true)
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="trusted-by-section" ref={sectionRef}>
     

      <div className="container">
        <div className="trusted-by-header">
         
          <h2 className="trusted-by-title">
          What Our Partners  <span className="text-pink">Say</span>
          </h2>
          <p className="black-text text-xs">
            Hear from our partners about their experience with InfluenceTie
          </p>
        </div>
        {/* Testimonials */}
        <div className="testimonials-section">
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className={` review-card ${isVisible ? 'animate-in' : ''}`}
                style={{ animationDelay: `${(index + 6) * 0.1}s` }}
              >
                <div className="testimonial-content">
                  <div className="testimonial-quote mb-0">
                   
                    <div>
                     <div>
                      <p className='text-xs'>{testimonial.quote}</p>
                       
                      </div>
                    <div className="author-info d-flex gap-2">
                       <div className="author-avatar">
                        <i className={testimonial.avatar} mb-0></i>
                       </div>
                        <div className=''>
                        <div className="author-name">{testimonial.author}</div>
                            <div className="author-position">{testimonial.position}</div>
                            <div className="author-company">{testimonial.company}</div>
                            <div className="testimonial-rating">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <i key={i} className="bi bi-star-fill"></i>
                            ))}
                          </div>
                        </div>
                  </div>
                    </div>
                  
                  </div>
                 
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="trusted-cta">
          <div className="trusted-cta-content">
            <h3 className="trusted-cta-title">Ready to Join These Successful Brands?</h3>
            <p className="trusted-cta-subtitle text-xs">
              Start your influencer marketing journey today and see why leading brands choose our platform.
            </p>
            <div className="trusted-cta-buttons">
              <a href="/register" className="btns-primary">
               
                Get Started Free
              </a>
              <a href="/contact" className="button-80">
              
                Book a Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustedBy
