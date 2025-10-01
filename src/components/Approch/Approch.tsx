import video1 from '../../assets/image/video/gallary-video.mp4'
import chart from '../../assets/image/video/chart-new.mp4'
function Approch() {
  return (
    <div>
      <div className="container pt-3 mt-3 mt-md-5 mb-md-5 pb-3 pb-md-3 pt-md-5">
        <h1 className="text-center text-pink mb-3 mb-md-4 pb-md-5 pt-lg-2 pb-3">Our Approach</h1>
       
        <div className="row">
            <div className="col-md-6 d-flex align-items-center">
                <div>
                <h2>Collaboration</h2>
                <p>We believe in the power of collaboration and innovation. Our approach is built on a foundation of trust,
                transparency, and a commitment to delivering measurable results.
                Imagine the boldness of creativity fuelled by the precision of analytics, guided by your brand’s unique purpose — that's the Influencer way. We design impactful campaigns that captivate attention, inspire action, and boost CTR, views, and conversions.
                 Bringing your bespoke creative strategy to life for game-changing commercial performance.
                </p>
                </div>
            </div>
            <div className="col-md-6">
               <div>
               <video
                src={video1}
                autoPlay
                loop
                muted
                playsInline
                className="w-100 h-100 video-section"
                />    
               </div>
            </div>
            <div className="col-md-6">
               <div>
               <video
                src={chart}
                autoPlay
                loop
                muted
                playsInline
                className="w-100 h-100 video-section"
                />    
               </div>
               
            </div>
            <div className="col-md-6 d-flex align-items-center mt-3 mt-sm-0">
                <div>
                <h2>Transforming Data into Growth</h2>
                <p className='text-xs'>At Influencer, we don't just reference data — we bring it to life. 
                    Our Influencer Marketing Platform and Impact Studio help us transform data into actionable strategies, morphing followers into dedicated customers. 
                    We work with you to determine which KPI's matter most and refocus your efforts there.
                </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Approch
