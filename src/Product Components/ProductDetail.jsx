import ProductDetailPage from '../ProductDetail Components/ProductDetailPage'
// import { useNavigate } from 'react-router-dom'
import ProductSepcificationPage from '../ProductDetail Components/ProductSepcificationPage'
import ServiceCards from './ServiceCards'
import FooterSection from './FooterSection'
import ProductDetailSwiper from '../ProductDetail Components/ProductDetailSwiper'

const ProductDetail = () => {
  // const navigate = useNavigate()
  
  return (
    <>
      <ProductDetailPage />
      <ProductSepcificationPage />
      <ProductDetailSwiper />
      <ServiceCards />
      <FooterSection />
      {/* <button className='border p-2 bg-red-500 rounded' onClick={() => navigate('/')}>Back to Products</button> */}
    </>
  )
}

export default ProductDetail