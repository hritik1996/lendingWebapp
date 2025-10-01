import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

const slidesData = [
  {

    title: "Advanced Discovery",
    copy: `Find the perfect influencers for your brand with our powerful search and filtering tools.`,
    features: [
      'AI-powered matching algorithm',
      'Advanced filters by niche, location, audience',
      'Real-time analytics and insights',
      'Verified influencer profiles'
    ],
    color: "lilac",

  },
  {

    title: "Seamless Collaboration",
    copy: `Manage campaigns from start to finish with built-in communication and project management tools.`,
    features: [
      'Integrated messaging system',
      'Campaign milestone tracking',
      'Content approval workflows',
      'Automated payment processing'
    ],
    color: "lilac",

  },
  {

    title: "Build Your Toolkit",
    copy: `By the end of the workshop, you’ll hopefully walk away with some
    helpful snippets, animation principles that stand the test of
    time, and the confidence to design smoother, smarter interactions.`,
    color: "orange",
    features: [
      'Real-time performance metrics',
      'ROI and conversion tracking',
      'Audience insights and demographics',
      'Custom reporting dashboards'
    ],

  },
  {
    title: "Trust & Security",
    copy: `Built-in verification, secure payments, and fraud protection for peace of mind.`,
    color: "lilac",
    features: [
      'Identity verification system',
      'Secure escrow payments',
      'Fraud detection and prevention',
      '24/7 customer support'
    ],

  },
  
];

const PlatformBenefits = () => {
  useEffect(() => {
    const slideWrappers = gsap.utils.toArray<HTMLElement>(".Content__wrapper");
    const slides = gsap.utils.toArray<HTMLElement>(".Content__slide");

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1200px) and (prefers-reduced-motion: no-preference)",
      () => {
        slideWrappers.forEach((wrapper, i) => {
          const card = slides[i];
          if (!card) return;
        
          // agar last slide hai to reset kar do aur koi scrolltrigger mat lagao
          if (i === slides.length - 1) {
            card.classList.add("last");
            gsap.set(card, {
              clearProps: "all", // sab gsap transforms hata dega
            });
            return;
          }
        
          // baaki slides animate hongi
          const scale = 0.4 + 0.025 * i;
          const rotationZ = 5;
          const rotationX = 40;
        
          gsap.to(card, {
            scale,
            rotationX,
            rotationZ,
            transformOrigin: "50% center",
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              end: "bottom bottom",
              endTrigger: slides[slides.length - 1],
              scrub: 1,
              pin: wrapper,
              // Allow GSAP to add the necessary padding so the section
              // has enough scroll space and does not overlap the next content
              pinSpacing: true,
              invalidateOnRefresh: true,
              id: String(i + 1),
            },
          });
        });
        
        
      }
    );

    return () => {
      mm.revert(); // cleanup
      ScrollTrigger.getAll().forEach((trigger: ScrollTrigger) => trigger.kill());
    };
  }, []);

  return (
    <section className="Content d-none d-lg-block">
      <div className="Content__inner">
        {slidesData.map((slide, i) => (
          <div className="Content__wrapper" key={i}>
            <div className={`Content__slide ${slide.color}`}>
              <div className="Content__slide-inner">
                <div>
                  <h2 className="Content__title heading-lg">{slide.title}</h2>
                </div>
                <div>
                  <ul className="Content__features">
                    {slide.features.map((feature, index) => (
                      <li key={index} className="Content__feature text-white">{feature}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="Content__copy text-white">{slide.copy}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="spacer"></div>
    </section>
  );
};

export default PlatformBenefits;
