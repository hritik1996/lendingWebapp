// ScrollSection.jsx
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import  image1 from '../assets/image/instagramMain.png'
import  image2 from '../assets/image/onbordingpage.png'
import  image3 from '../assets/image/Emaildesh.png'
import  image4 from '../assets/image/payment.png'
import  image5 from '../assets/image/chat-wab.jpg'
import  image6 from '../assets/image/onboardingpage2.svg'

gsap.registerPlugin(ScrollTrigger);

const PIN_HEIGHT = 800; // visible area height (you asked 800px)



const steps = [
  {
    id: 1,
    image: image1,
    title: 'Smart Influencer Discovery',
    description: 'Find the perfect creators with AI-powered matching based on audience demographics, engagement rates, and brand alignment.',
    color: 'primary',
    benefits: ['Advanced filters', 'AI matching', 'Audience insights', 'Performance metrics']
  },
  {
    id: 2,
    image: image2,
    title: 'Secure Payment System',
    description: 'Milestone-based payments with escrow protection. Pay only when deliverables are approved and campaigns are successful.',
    color: 'success',
    benefits: ['Escrow protection', 'Milestone payments', 'Dispute resolution', 'GST compliance']
  },
  {
    id: 3,
    image: image3,
    title: 'Real-Time Analytics',
    description: 'Track campaign performance with detailed insights, ROI metrics, and comprehensive reporting dashboards.',
    color: 'warning',
    benefits: ['Live tracking', 'ROI analysis', 'Custom reports', 'Performance insights']
  },
  {
    id: 4,
    image: image4,
    title: 'Seamless Communication',
    description: 'Built-in messaging system with file sharing, brief templates, and automated workflow notifications.',
    color: 'info',
    benefits: ['In-app messaging', 'File sharing', 'Brief templates', 'Notifications']
  },
  {
    id: 5,
    image: image5,
    title: 'Campaign Management',
    description: 'End-to-end campaign management from planning to execution with Kanban boards and timeline tracking.',
    color: 'danger',
    benefits: ['Kanban boards', 'Timeline tracking', 'Team collaboration', 'Status updates']
  },
  {
    id: 6,
    image: image6,
    title: 'Quality Assurance',
    description: 'Verified influencers, content approval workflows, and brand safety measures to ensure campaign quality.',
    color: 'secondary',
    benefits: ['Verified creators', 'Content approval', 'Brand safety', 'Quality control']
  }
]



export default function ScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null); // overall container (controls scroll length)
  const pinRef = useRef<HTMLDivElement>(null); // element that will be pinned (visible 800px)
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const pin = pinRef.current;
    if (!container || !pin) return;
  
    // mobile fallback
    if (window.innerWidth < 900) {
      container.style.height = "auto";
      return;
    }
  
    const N = steps.length;
    const totalHeight = PIN_HEIGHT * N;            // total container height
    const pinDistance = PIN_HEIGHT * (N - 1);      // pinned scroll distance
  
    container.style.height = `${totalHeight}px`;
    pin.style.height = `${PIN_HEIGHT}px`;
  
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: `+=${pinDistance}`,
      pin: pin,
      pinSpacing: true,
      scrub: 0.2,
      onUpdate: (self: any) => {
        // USE (N-1) and round — gives evenly spaced steps across the pinned distance
        const idx = Math.round(self.progress * (N - 1));
        const safeIdx = Math.min(N - 1, Math.max(0, idx));
        setActiveIndex(safeIdx);
      },
    });
  
    // ensure ScrollTrigger recalculates on resize and after images load
    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleRefresh);
    window.addEventListener("load", handleRefresh);
    // small timeout to handle late-loading images
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
  
    return () => {
      clearTimeout(t);
      trigger.kill();
      window.removeEventListener("resize", handleRefresh);
      window.removeEventListener("load", handleRefresh);
      ScrollTrigger.getAll().forEach((t: any) => t.kill());
      container.style.height = "";
      pin.style.height = "";
    };
  }, []);
  

  return (
    <div className="scroll-pin-container" ref={containerRef}>
      <div className="pin-wrapper" ref={pinRef}>
        <div className="pin-inner">
          {/* LEFT: Image */}
          <div className="pin-left">
            <img
              src={steps[activeIndex].image}
              alt={steps[activeIndex].title}
              className="pin-image"
              draggable="false"
            />
          </div>

          {/* CENTER: Text / Info */}
          <div className="pin-center">
            <div className="pin-content">
              <div className="pin-number">{activeIndex + 1 < 10 ? `0${activeIndex + 1}` : activeIndex + 1}</div>
              <h2 className="pin-title">{steps[activeIndex].title}</h2>
              <p className="pin-desc">{steps[activeIndex].description}</p>
              <ul className="pin-benefits">
                {steps[activeIndex].benefits.map((benefit, index) => (
                  <li key={index} className="pin-benefit">{benefit}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT: Vertical numbers list (shows all steps and highlights current) */}
          <div className="pin-right">
            <div className="numbers-list">
              {steps.map((s, i) => (
                <div key={s.id} className={`number-item ${i === activeIndex ? "active" : ""}`}>
                  {i + 1 < 10 ? `0${i + 1}` : i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
