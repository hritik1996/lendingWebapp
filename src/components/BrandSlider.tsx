import React from 'react'
import InfiniteSlider from './InfiniteSlider'
import './styles/BrandSlider.css'

interface Brand {
  name: string
  logo: string | React.JSX.Element
  category: string
  color: string
}

interface BrandSliderProps {
  brands: Brand[]
  speed?: number
  direction?: 'left' | 'right'
  svglogo?: boolean,
  className?: string
  single?: boolean
}

const BrandSlider: React.FC<BrandSliderProps> = ({ 
  brands, 
  speed = 30, 
  direction = 'left' ,
  svglogo,
  className,
  single
}) => {

  console.log(svglogo)
  return (
    <InfiniteSlider 
      speed={speed} 
      direction={direction}
      className="brand-slider"
    >


      {brands.map((brand, index) => (
        <div key={`${brand.name}-${index}`} className={` ${className}`}>

          {
            !single && (
              <div className="brand-slider-logo">             
              </div>
            )
          }
          
          {
            svglogo && (
              <div className="brand-slider-logo">
                {brand.logo}
              </div>
            )
          }
          {
            !svglogo && (
              <div className="brand-slider-info">
                <div className="brand-slider-name">{brand.name}</div>
                <div className="brand-slider-category">{brand.category}</div>
              </div>
            )
          }
        </div>
      ))}
    </InfiniteSlider>
  )
}

export default BrandSlider
