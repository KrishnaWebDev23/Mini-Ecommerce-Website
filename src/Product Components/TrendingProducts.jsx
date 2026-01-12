import React from 'react'
import TrendImg1 from '../assets/TrendImg1.png'
import TrendImg2 from '../assets/TrendImg2.png'

const TrendingProducts = () => {
  return (
    <div>
        {/* Container */}
        <div className='w-full px-3 py-10'>
            {/* Grand Parent */}
            <div className='max-w-7xl mx-auto flex gap-10 pb-10 flex-col justify-center'>
                {/* Heading */}
                <h1 className='text-2xl md:text-3xl font-semibold px-3 text-center'>Trending Products For You!</h1>
                {/* Parent */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                    {/* Left card */}
                    <div className='flex flex-col flex-1 bg-[#f6f4f4] rounded-lg'>
                        <span className='overflow-hidden rounded-t-lg'>
                            <img className='w-full object-cover transition-transform duration-300 ease-out hover:scale-120' src={TrendImg1} />
                        </span>
                        <span className='flex flex-col items-start gap-2 p-8'>
                            <h1 className='text-2xl font-bold text-gray-800'>Furniture Village</h1>
                            <p className='font-normal text-gray-900'>Delivery with in 24 hours</p>
                            <button className='mt-5 font-bold text-md md:text-xl text-white bg-[#231F1E] py-3 px-5 rounded-4xl hover:bg-[#003D29] transition duration-200 cursor-pointer'>Shop Now</button>
                        </span>
                    </div>
                    {/* Right Card */}
                     <div className='flex flex-col flex-1 bg-[#f6f4f4] rounded-lg'>
                        <span className='overflow-hidden rounded-t-lg'>
                            <img className='w-full object-cover transition-transform duration-300 ease-out hover:scale-120' src={TrendImg2} />
                        </span>
                        <span className='flex flex-col items-start gap-2 p-8'>
                            <h1 className='text-2xl font-bold text-gray-800'>Fashion World</h1>
                            <p className='font-normal text-gray-900'>Delivery with in 24 hours</p>
                            <button className='mt-5 font-bold text-md md:text-xl text-white bg-[#231F1E] py-3 px-5 rounded-4xl hover:bg-[#003D29] transition duration-200 cursor-pointer'>Shop Now</button>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default TrendingProducts