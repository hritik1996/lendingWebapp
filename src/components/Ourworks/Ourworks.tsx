import video1 from '../../assets/image/video/List-(9_16).mp4'
function Ourworks() {
  return (
    <div className='ourworks-section padding-large'>
      <div className="container mt-4">
        <h1 className="text-center text-pink mb-4 pb-5">Our Works</h1>
       
        <div className="row bg-pink our-work-row">
        <div className="col-md-2 video-wrap">
               <div className='video-div'>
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
            <div className="col-md-10 d-flex align-items-center work-text-section mt-2 mt-md-0">
                <div>
                <h2>We do</h2>
                <p className='text-xs'>At InfluenceTie, we don’t just run campaigns — we create growth stories.
                Our work is focused on helping businesses unlock their full potential through innovative marketing strategies, powerful collaborations, and result-driven promotions.
                </p>
                <div>
                <ul>
                        <li className='text-xs'><strong>Brand Growth</strong> – Build a powerful identity that connects with people.</li>
                    <li className='text-xs'><strong>Promotions</strong> – Run campaigns that grab attention and boost visibility.</li>
                    <li className='text-xs'><strong>Influencer Marketing</strong> – Partner with the right voices to amplify reach.</li>
                    <li className='text-xs'><strong>Content Strategy</strong> – Create stories that inspire trust & conversions.</li>
                    <li className='text-xs'><strong>Digital Growth</strong> – Scale your business with smart data-driven strategies.</li>
                    <li className='text-xs'><strong>Market Expansion</strong> – Enter new markets with confidence & creativity.</li>
                    </ul>

                </div>
                </div>
            </div>        
        </div>
      </div>
    </div>
  )
}

export default Ourworks
