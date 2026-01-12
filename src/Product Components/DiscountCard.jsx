import React from 'react'
import disImg1 from '../assets/disImg1.png'
import disImg2 from '../assets/disImg2.png'
import disImg3 from '../assets/disImg3.png'
import disImg4 from '../assets/disImg4.png'

const DiscountCard = () => {
    return (
        <div className='w-full'>
            <div className='max-w-7xl mx-auto flex flex-col gap-10 py-10 px-3'>
                <h1 className='text-2xl md:text-3xl font-semibold px-3 text-center'>Get Up To 70% Off</h1>
                <div className='grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-6'>
                    <div className='flex flex-col gap-5 bg-[#F2E4D9] rounded-lg'>
                        <span className='flex flex-col p-8 gap-2'>
                            <h3 className='text-2xl font-bold text-gray-800'>Save</h3>
                            <h1 className='text-5xl font-bold text-[#CB9917]'>$100</h1>
                            <p className='pt-5 text-base font-medium text-gray-800'>Explore Our Furniture & Home <br /> Furnishing Range</p>
                        </span>
                        <span className='rounded-b-lg  overflow-hidden'>
                            <img src={disImg1} className='w-full object-cover transition-transform duration-300 ease-out hover:scale-120' />
                        </span>
                    </div>

                    <div className='flex flex-col gap-5 bg-[#F9DCDC] rounded-lg'>
                        <span className='flex flex-col p-8 gap-2'>
                            <h3 className='text-2xl font-bold text-gray-800'>Save</h3>
                            <h1 className='text-5xl font-bold text-[#961F1F]'>$29</h1>
                            <p className='pt-5 text-base font-medium text-gray-800'>Explore Our Furniture & Home <br /> Furnishing Range</p>
                        </span>
                        <span className='rounded-b-lg  overflow-hidden'>
                            <img src={disImg2} className='w-full object-cover transition-transform duration-300 ease-out hover:scale-120' />
                        </span>
                    </div>

                    <div className='flex flex-col gap-5 bg-[#F2E4D9] rounded-lg'>
                        <span className='flex flex-col p-8 gap-2'>
                            <h3 className='text-2xl font-bold text-gray-800'>Save</h3>
                            <h1 className='text-5xl font-bold text-[#94623C]'>$67</h1>
                            <p className='pt-5 text-base font-medium text-gray-800'>Explore Our Furniture & Home <br /> Furnishing Range</p>
                        </span>
                        <span className='rounded-b-lg  overflow-hidden'>
                            <img src={disImg3} className='w-full object-cover transition-transform duration-300 ease-out hover:scale-120' />
                        </span>
                    </div>

                    <div className='flex flex-col gap-5 bg-[#D2F7EC] rounded-lg'>
                        <span className='flex flex-col p-8 gap-2'>
                            <h3 className='text-2xl font-bold text-gray-800'>Save</h3>
                            <h1 className='text-5xl font-bold text-[#003D29]'>$59</h1>
                            <p className='pt-5 text-base font-medium text-gray-800'>Explore Our Furniture & Home <br /> Furnishing Range</p>
                        </span>
                        <span className='rounded-b-lg  overflow-hidden'>
                            <img src={disImg4} className='w-full object-cover transition-transform duration-300 ease-out hover:scale-120' />
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DiscountCard