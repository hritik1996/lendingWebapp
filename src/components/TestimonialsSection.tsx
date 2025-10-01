import { useState, useEffect } from 'react'
import './styles/TestimonialsSection.css'

interface Testimonial {
  name: string
  role: string
  company: string
  avatar: string
  content: string
  rating: number
  campaign: string
  results: string
}

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const testimonials: Testimonial[] = [
    {
      name: 'Ramesh',
      role: 'Marketing Director',
      company: 'FashionForward',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      content: 'InfluenceTie transformed our influencer marketing strategy. The platform made it incredibly easy to find authentic creators who truly resonated with our brand values.',
      rating: 5,
      campaign: 'Summer Collection Launch',
      results: '300% increase in engagement'
    },
    {
      name: 'Rahul Gupta',
      role: 'Founder & CEO',
      company: 'TechStartup',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      content: 'The analytics and reporting features are outstanding. We could track every metric in real-time and optimize our campaigns for maximum ROI.',
      rating: 5,
      campaign: 'Product Launch Campaign',
      results: '250% ROI achieved'
    },
    {
      name: 'Ananya Patel',
      role: 'Brand Manager',
      company: 'HealthyEats',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      content: 'The secure payment system and milestone-based approach gave us complete confidence. No more worrying about payment disputes or delivery issues.',
      rating: 5,
      campaign: 'Organic Food Awareness',
      results: '180% brand awareness lift'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <section className="py-4 bg-white">
      <div className="container-fluid py-3 px-0">
        <div className="inner-padding">
        {/* Section Header */}
        <div className="text-center mb-4">
          
          <h2 className="display-5 fw-bold mb-3">
            Trusted by India's 
            <span className="text-pink"> Leading Brands</span>
          </h2>
          <p className="black-text mx-auto text-xs" style={{ maxWidth: '600px' }}>
            See how brands across industries are achieving remarkable results with InfluenceTie
          </p>
        </div>

        {/* Main Testimonial */}
        <div className='container'>
        <div className="row justify-content-center mb-4 mt-5">
          <div className='col-lg-6'>
           {/* Bottom CTA */}
        <div className="text-center mt-md-5 pt-md-4">
          <div className="animate-fade-in-up">
            <h4 className="fw-bold mb-3">Ready to experience the difference?</h4>
            <p className="black-text mb-4 text-xs">Join thousands of brands already using InfluenceTie</p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <button className="btns-primary">
                <i className="bi bi-play-circle me-2"></i>
                Watch Demo
              </button>
              <button className="button-80">
                <i className="bi bi-calendar-check me-2"></i>
                Schedule Call
              </button>
            </div>
          </div>
        </div>
          </div>
          <div className="col-lg-6">
            <div className="py-2">
              <div className="text-left mb-4">
                {/* Stars */}
                <div className="mb-3">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <i key={i} className="bi bi-star-fill text-warning me-1"></i>
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="blockquote mb-4">
                  <p className="text-xs">
                    "{testimonials[activeTestimonial].content}"
                  </p>
                </blockquote>

                {/* Author */}
                <div className="d-flex align-items-center justify-content-start mb-4">
                  <img 
                    src={testimonials[activeTestimonial].avatar}
                    alt={testimonials[activeTestimonial].name}
                    className="rounded-circle me-3"
                    width="60"
                    height="60"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className="text-start">
                    <h6 className="fw-bold mb-0">{testimonials[activeTestimonial].name}</h6>
                    <p className="text-muted mb-0 small">
                      {testimonials[activeTestimonial].role} at {testimonials[activeTestimonial].company}
                    </p>
                  </div>
                </div>

                {/* Campaign Results */}
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="bg-primary bg-opacity-10 rounded-3 p-3">
                      <h6 className="text-pink mb-1">Campaign</h6>
                      <p className="mb-0 small">{testimonials[activeTestimonial].campaign}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="bg-success bg-opacity-10 rounded-3 p-3">
                      <h6 className="text-success mb-1">Results</h6>
                      <p className="mb-0 small fw-bold">{testimonials[activeTestimonial].results}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="d-flex justify-content-start gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`btn rounded-circle p-0 ${
                index === activeTestimonial ? 'btn-primary-dot' : 'btn-outline-secondary-dot'
              }`}
              style={{ width: '12px', height: '12px' }}
              onClick={() => setActiveTestimonial(index)}
            />
          ))}
        </div>
          </div>
        </div>
        </div>
      </div>
      </div>
    </section>
  )
}
