import React from 'react'
import service1 from '../assets/service1.png'
import service2 from '../assets/service2.png'
import service3 from '../assets/service3.png'

const ServiceCards = () => {
    return (
        <div>
            <div className='w-full py-5 px-3'>
                <div className='max-w-7xl pb-10 mx-auto text-center'>
                    <h1 class="text-2xl md:text-3xl font-semibold px-3 mb-8">
                        Services To Help You Shop
                    </h1>
                    {/* Cards */}
                    <div className='grid md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-3 gap-5'>
                        <div className='bg-[#F5F6F6] rounded-xl flex flex-col'>
                            <span className='text-left p-9'>
                                <h1 className='text-xl md:text-2xl font-bold text-gray-800 hover:text-[#003D29]'>Frequently Asked <br /> Questions</h1>
                                <p className='text-md font-semibold text-gray-800  pt-3'>Updates on safe Shopping in <br /> our Stores</p>
                            </span>
                            <span className='overflow-hidden cursor-pointer rounded-b-xl'>
                                <img className='w-full object-cover transition-transform duration-300 ease-out hover:scale-120' src={service1} />
                            </span>
                        </div>

                        <div className='bg-[#F5F6F6] rounded-xl flex flex-col'>
                            <span className='text-left p-9'>
                                <h1 className='text-xl md:text-2xl font-bold text-gray-800 hover:text-[#003D29]'>Online Payment<br />Process</h1>
                                <p className='text-md font-semibold text-gray-800  pt-3'>Updates on safe Shopping in <br /> our Stores</p>
                            </span>
                            <span className='overflow-hidden cursor-pointer rounded-b-xl'>
                                <img className='w-full object-cover transition-transform duration-300 ease-out hover:scale-120' src={service2} />
                            </span>
                        </div>

                        <div className='bg-[#F5F6F6] rounded-xl flex flex-col'>
                            <span className='text-left p-9'>
                                <h1 className='text-xl md:text-2xl font-bold text-gray-800 hover:text-[#003D29]'>Home Delivery<br />Options</h1>
                                <p className='text-md font-semibold text-gray-800  pt-3'>Updates on safe Shopping in <br /> our Stores</p>
                            </span>
                            <span className='overflow-hidden cursor-pointer rounded-b-xl'>
                                <img className='w-full object-cover transition-transform duration-300 ease-out hover:scale-120' src={service3} />
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServiceCards
