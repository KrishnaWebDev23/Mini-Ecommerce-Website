import React from 'react'

const ProductSepcificationPage = () => {
    return (
        <>
            <div className='w-full p-4 '>
                <div className='max-w-7xl w-full mx-auto flex flex-col gap-8'>
                    <h1 className='text-xl md:text-2xl text-center font-medium'>Product Specifications</h1>
                    <div className='w-full flex flex-wrap gap-5'>
                        <div className='w-full md:flex-1 flex flex-col gap-5 bg-[#F5F6F6] p-7 rounded-lg'>
                            {/* General Section */}
                            <h1 className='text-lg md:text-xl font-semibold text-gray-900'>General</h1>
                            <div className='flex flex-col gap-1'>
                                <SpecRow bg="white" label="Brand" value="Apple" />
                                <SpecRow label="Model" value="Model AirPods Max Wireless Headphones" />
                                <SpecRow bg="white" label="Price" value="$549.00" />
                                <SpecRow label="Release date" value="December 2020" />
                                <SpecRow bg="white" label="Model Number" value="AirPods Max" />
                                <SpecRow label="Headphone Type" value="Over-Ear" />
                                <SpecRow bg="white" label="Connectivity" value="Wireless" />
                            </div>
                        </div>

                        <div className='w-full md:flex-1 flex flex-col gap-5 bg-[#F5F6F6] p-7 rounded-lg'>
                            {/* General Section */}
                            <h1 className='text-lg md:text-xl font-semibold text-gray-900'>Product Details</h1>
                            <div className='flex flex-col gap-1'>
                                <SpecRow bg="white" label="Microphone" value="Yes" />
                                <SpecRow label="Driver Type" value="Dynamic" />
                                <SpecRow bg="white" label="Driver Size (mm)" value="40" />
                                <SpecRow label="Number of Drivers" value="1" />
                                <SpecRow bg="white" label="Water Resistant" value="No" />
                                <SpecRow label="Weight (g)" value="385.00" />
                                <SpecRow bg="white" label="Battery Life (Hrs)" value="20" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

function SpecRow({ bg, label, value }) {
    return (
        <div style={{ backgroundColor: bg }} className='flex justify-between gap-10 px-4 py-2 rounded-sm'>
            <span className=' text-xs  lg:text-sm font-medium text-gray-900'>{label}</span>
            <span className='text-xs line-clamp-1 lg:text-sm font-medium text-gray-900'>{value}</span>
        </div>
    )
}

export default ProductSepcificationPage
