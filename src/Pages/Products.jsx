import React from 'react'
import HeroSection from '../Product Components/HeroSection'
import TopCategories from '../Product Components/TopCategories'
import CardSection from '../Product Components/CardSection'
import { useContext } from 'react'
import { ProductContext } from '../ProductDataByContextAPI'
//Swiper Js
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from "swiper/modules";
import ChooseBrandSection from '../Product Components/ChooseBrandSection'
import DiscountCard from '../Product Components/DiscountCard'
import TrendingProducts from '../Product Components/TrendingProducts'
import SizeDetectorCustomHook from '../Product Components/SizeDetectorCustomHook'
import ServiceCards from '../Product Components/ServiceCards'
import FooterSection from '../Product Components/FooterSection'

const Products = () => {
  const { allProducts } = useContext(ProductContext)
  // Phones Data
  const PhonesData = allProducts.filter(d => d.category === "smartphones");
  const MensWatchData = allProducts.filter(d => d.category === "mens-watches");
  const WomensWatchData = allProducts.filter(d => d.category === "womens-watches");
  // Watch Data
  const AllWatchesData = [...MensWatchData, ...WomensWatchData]
  // Mix Data
  const Beauty = allProducts.filter(d => d.category === "beauty");
  const Groceries = allProducts.filter(d => d.category === "groceries");
  const HomeDecoration = allProducts.filter(d => d.category === "home-decoration");
  const KitchenAccessories = allProducts.filter(d => d.category === "kitchen-accessories");
  const MensShirts = allProducts.filter(d => d.category === "mens-shirts");
  const SkinCare = allProducts.filter(d => d.category === "skin-care");
  const SportsAccessories = allProducts.filter(d => d.category === "sports-accessories");
  const Tablets = allProducts.filter(d => d.category === "tablets");
  const WomensBags = allProducts.filter(d => d.category === "womens-bags");
  const WomensDresses = allProducts.filter(d => d.category === "womens-dresses");
  const WomensJwellery = allProducts.filter(d => d.category === "womens-jewellery");
  const WomenShoes = allProducts.filter(d => d.category === "womens-shoes");
  const MenShoes = allProducts.filter(d => d.category === "mens-shoes");
  const SunGlasses = allProducts.filter(d => d.category === "sunglasses");
  const Tops = allProducts.filter(d => d.category === "tops");
  const Shirts = allProducts.filter(d => d.category === "mens-shirts")
  const AllMixData = [
               ...Beauty, 
               ...Groceries,
               ...HomeDecoration,
               ...KitchenAccessories,
               ...MensShirts, 
               ...SkinCare, 
               ...SportsAccessories, 
               ...Tablets, 
               ...WomensBags, 
               ...WomensJwellery,
               ...WomenShoes,
               ...MenShoes,
               ...SunGlasses,
               ...Shirts,
               ...Tops
          ]
  // Custom Hook
  const IsMobile = SizeDetectorCustomHook();
  console.log(AllMixData)

  return (
    <div>
      <HeroSection />
      <TopCategories />
      {/*Phone Swiper Card Section */}
      <div className='w-full flex flex-col justify-center items-center gap-10 my-5'>
        <h1 className='text-2xl md:text-3xl font-semibold px-3'>Today's Best Deals for you!</h1>

        {/* REMOVE flex-wrap div */}
        <div className="w-full px-5">
          <Swiper
            modules={[FreeMode, Pagination]}
            freeMode={true}
            spaceBetween={20}
            slidesPerView="auto"
            pagination={{
              type: "progressbar",
            }}
          >
            {PhonesData.map((item) => (
              <SwiperSlide
                key={item.id}
                className="w-auto!"   // slide width required
              >
                
                  <CardSection uid={item.uid} />
                
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
      <ChooseBrandSection />
      <DiscountCard />
      {/* Mens Watch Swiper Card Section */}
      <div className='w-full flex flex-col justify-center items-center gap-10 my-5'>
        <h1 className='text-2xl md:text-3xl font-semibold px-3'>Weekly Popular Products</h1>
        {/* REMOVE flex-wrap div */}
        <div className="w-full px-5">
          <Swiper
            modules={[FreeMode, Pagination]}
            freeMode={true}
            spaceBetween={20}
            slidesPerView="auto"
            className="py-4"
            pagination={{
              type: "progressbar",
            }}
          >
            {AllWatchesData.map((item) => (
              <SwiperSlide
                key={item.id}
                className="w-auto!"   // slide width required
              >
               
                  <CardSection uid={item.uid} />
                
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
      <TrendingProducts />
      {/* Most Selling Products Cards Section */}
      <div>
        {
          IsMobile ? (
            <div className='w-full flex flex-col justify-center items-center gap-10  my-5'>
              <h1 className='text-2xl md:text-3xl font-semibold px-3'>Today's Best Products for you!</h1>

              {/* REMOVE flex-wrap div */}
              <div className="w-full px-5">
                <Swiper
                  modules={[FreeMode, Pagination]}
                  freeMode={true}
                  spaceBetween={20}
                  slidesPerView="auto"
                  className="py-4"
                  pagination={{
                    type: "progressbar",
                  }}
                >
                  {AllMixData.map((item) => (
                    <SwiperSlide
                      key={item.id}
                      className="w-auto!"   // slide width required
                    >
                      
                        <CardSection uid={item.uid} />
                      
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

            </div>
          ) : (
            <div className='w-full flex flex-col justify-center items-center gap-15 my-5'>
              <h1 className='text-3xl font-semibold'>Today's Best Deals for you!</h1>

              {/* REMOVE flex-wrap div */}
              <div className="grid grid-cols-3 gap-5 px-3">

                {AllMixData.map((item) => (
                  
                    <CardSection uid={item.uid} />
                  

                ))}

              </div>

            </div>
          )
        }
      </div>
      <ServiceCards />
      <FooterSection />
    </div>
  )
}

export default Products