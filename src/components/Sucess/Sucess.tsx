
import Lottie from "lottie-react";
import animationData from "../../assets/animation/analytics.json";
import reach from "../../assets/animation/reach.json";
import socialmedia from "../../assets/animation/socialmedia.json";
function Sucess() {
  return (
    <div className="container">
     <div className="benefits-header mb-0">
        <h2 className="benefits-title text-center">Driven By Your 
       <span className="text-pink"> Succeed</span>
       </h2><p className="benefits-subtitle text-center">We’re all about helping brands grow with Influencer Marketing.
         Below are the areas we can support you with.”</p></div>

        <div className='sucess-content-wrap container d-flex'>
           <div className='bg-black info-content content-box-1'>
          <div className='lottie-icons'><Lottie animationData={animationData} loop={true} /></div>
           <p className='mt-3 text-xs'>
           Pay-Per-Click Ads
            </p> 
            <p className='text-xs'>
            Helping to drive relevant traffic that converts into genuine leads and/or sales. Ads that we create and run include Google Ads, Microsoft Ads, Meta ads, Programmatic Media Buying and more. 
            </p>
           </div>
           <div className='bg-black info-content content-box-2'>
           <div className='lottie-icons'><Lottie animationData={reach} loop={true} /></div>
           <p className='mt-3 text-xs'>
           Search Engine Optimisation Pay-Per-Click Ads2
            </p> 
            <p className='text-xs'>
            White-hat SEO to improve your organic visibility online. Using techniques approved by the major search engines to make sure your business 
            shows up for the right searches to drive relevant traffic to your site
            </p>
           </div>
           <div className='bg-black info-content content-box-3'>
           <div className='lottie-icons'><Lottie animationData={socialmedia} loop={true} /></div>
           <p className='mt-3 text-xs'>
           Social Media Marketing
            </p> 
            <p className='text-xs'>
            Grow your audience and drive engagement through our comprehensive social media management services. We handle everything from content creation and scheduling to audience engagement and analytics, helping you connect with your audience in meaningful ways. 
            </p>
           </div>
        </div>
    </div>
  )
}

export default Sucess
