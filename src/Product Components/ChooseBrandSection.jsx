import React from 'react'
import brand1 from '../assets/brand1.png'
import brand2 from '../assets/brand2.png'
import brand3 from '../assets/brand3.png'
import brand4 from '../assets/brand4.png'
import brand5 from '../assets/brand5.png'
import brand6 from '../assets/brand6.png'
import brand7 from '../assets/brand7.png'
import brand8 from '../assets/brand8.png'

const ChooseBrandSection = () => {
  return (
    <div className='w-full flex flex-col gap-8 justify-start items-center py-10 px-3'>
        <h1 className='text-2xl md:text-3xl font-semibold px-3'>Choose By Brand</h1>
        <div className='
                  max-w-7xl w-full grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mx-auto py-5 [&>div]:flex
                  [&>div]:items-center
                  [&>div]:gap-4
                  [&>div]:p-5
                  [&>div]:rounded-lg
                  [&>div]:bg-[#e9e9e9]
                  [&>div]:border
                  [&>div]:border-transparent
                  [&>div]:cursor-pointer
                  [&>div]:transition-all
                  [&>div]:duration-200
                  [&>div]:ease-in-out
                  [&>div:hover]:border-gray-900'
                  >
            <div>
                <img className='transition-transform duration-300 ease-out hover:scale-115' src={brand1} alt="" />
                <span>
                  <h1 className='text-lg font-semibold mb-1'>Staples</h1>
                  <p className='text-sm font-medium text-gray-800'>Delivery with in 24 hours</p>
                </span>
            </div>

            <div>
                <img className='transition-transform duration-300 ease-out hover:scale-115' src={brand2} alt="" />
                <span>
                  <h1 className='text-lg font-semibold mb-1'>Sprouts</h1>
                  <p className='text-sm font-medium text-gray-800'>Delivery with in 24 hours</p>
                </span>
            </div>

            <div>
                <img className='transition-transform duration-300 ease-out hover:scale-115' src={brand3} alt="" />
                <span>
                  <h1 className='text-lg font-semibold mb-1'>Grocery outlet</h1>
                  <p className='text-sm font-medium text-gray-800'>Delivery with in 24 hours</p>
                </span>
            </div>

           <div>
                <img className='transition-transform duration-300 ease-out hover:scale-115' src={brand4} alt="" />
                <span>
                  <h1 className='text-lg font-semibold mb-1'>Mollie stones</h1>
                  <p className='text-sm font-medium text-gray-800'>Delivery with in 24 hours</p>
                </span>
            </div>

            <div>
                <img className='transition-transform duration-300 ease-out hover:scale-115' src={brand5} alt="" />
                <span>
                  <h1 className='text-lg font-semibold mb-1'>Sports Basement</h1>
                  <p className='text-sm font-medium text-gray-800'>Delivery with in 24 hours</p>
                </span>
            </div>

            <div>
                <img className='transition-transform duration-300 ease-out hover:scale-115' src={brand6} alt="" />
                <span>
                  <h1 className='text-lg font-semibold mb-1'>Container Store</h1>
                  <p className='text-sm font-medium text-gray-800'>Delivery with in 24 hours</p>
                </span>
            </div>

            <div>
                <img className='transition-transform duration-300 ease-out hover:scale-115' src={brand7} alt="" />
                <span>
                  <h1 className='text-lg font-semibold mb-1'>Target</h1>
                  <p className='text-sm font-medium text-gray-800'>Delivery with in 24 hours</p>
                </span>
            </div>

             <div>
                <img className='transition-transform duration-300 ease-out hover:scale-115' src={brand8} alt="" />
                <span>
                  <h1 className='text-lg font-semibold mb-1'>Bevmo!</h1>
                  <p className='text-sm font-medium text-gray-800'>Delivery with in 24 hours</p>
                </span>
            </div>
        </div>
    </div>
  )
}

export default ChooseBrandSection