import React from 'react'
import { useContext } from 'react'
import { ProductContext } from '../ProductDataByContextAPI';
import CardSection from '../Product Components/CardSection'
//Swiper Js
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from "swiper/modules";

const ProductDetailSwiper = () => {
  const { allProducts } = useContext(ProductContext);
  const mobileAccessories = allProducts.filter(p => p.category === "mobile-accessories")
  const PhoneList = allProducts.filter(p => p.category === "smartphones").slice(5,12)
  
  return (
    <div>
        {/* Swiper section - 1 */}
      <div className='w-full flex flex-col justify-center items-center gap-10 my-5'>
        <h1 className='text-2xl md:text-3xl font-semibold px-3'>Similar Items You Might Like</h1>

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
            {PhoneList.map((item) => (
              <SwiperSlide
                key={item.id}
                className="!w-auto"   // slide width required
              >
                
                  <CardSection uid={item.uid} />
               
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
        {/* Swiper section - 2 */}
       <div className='w-full flex flex-col justify-center items-center gap-10 my-5'>
        <h1 className='text-2xl md:text-3xl font-semibold px-3'>You might be interested</h1>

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
            {mobileAccessories.map((item) => (
              <SwiperSlide
                key={item.id}
                className="!w-auto"   // slide width required
              >
                
                  <CardSection uid={item.uid} />
                
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>


    </div>
  )
}

export default ProductDetailSwiper
