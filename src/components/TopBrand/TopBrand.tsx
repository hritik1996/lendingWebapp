import BrandSlider from '../BrandSlider'
import { Cocola, Amazon, Asos,SpotifyLogo,Havas,Visa,Phlips,Google } from '../SvgIcon/SvgIcon'
function TopBrand() {
    interface Brand {
        name: string
        logo: React.JSX.Element
        category: string
        color: string
        single?: boolean

      }
      const brands: Brand[] = [
        { name: 'Flipkart', logo: <Amazon />, category: 'E-commerce', color: '#047BD6' },
        { name: 'Zomato', logo: <Cocola />, category: 'Food Delivery', color: '#E23744' },
        { name: 'Paytm', logo: <Visa />, category: 'Fintech', color: '#00BAF2' },
        { name: 'Swiggy', logo: <SpotifyLogo />, category: 'Food Delivery', color: '#FC8019' },
        { name: 'Myntra', logo: <Asos />, category: 'Fashion', color: '#FF3F6C' },
        { name: 'BYJU\'S', logo: <Google />, category: 'EdTech', color: '#8E44AD' },
        { name: 'Ola', logo: <Phlips />, category: 'Transportation', color: '#FFE234' },
        { name: 'BigBasket', logo: <Havas />, category: 'Grocery', color: '#84C225' }
      ]
  return (
    <div className='container mt-2 mb-2 mt-md-5 mb-md-5 '>
      <BrandSlider brands={brands} svglogo={true} className={"top-brand-slider"} single={true} />
    </div>
  )
}

export default TopBrand
