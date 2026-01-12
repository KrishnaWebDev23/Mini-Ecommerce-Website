import React from 'react'
import handbag from '../assets/63e8c4e52d6553668075697e_hand bag-min.png'
import sneaker from '../assets/63e8c4e64b769118272f244f_sneakers-min.png'
import travel from '../assets/63e8c4e71eb4ad6d07e7568f_travel-min.png'
import books  from '../assets/63e8c4e460afc22b7ea53520_books-min.png'
import tech from '../assets/63e8c4e754ac2e32897cb53b_tech-min.png'
import furniture from '../assets/63e8c4e570738029a725e686_Furniture-min.png'

const TopCategories = () => {
  return (
    <div>
            <div className='flex flex-col gap-8 justify-start items-center px-4 py-10 '>
                 <h1 className='text-2xl md:text-3xl font-semibold px-3'>Shop our top categories</h1>
                <div className='max-w-7xl w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5 flex-wrap'>
                    <div className='relative w-full h-full flex justify-center cursor-pointer transition-transform duration-500 ease-out hover:scale-110'>
                        <img src={handbag} className='rounded-xl w-full h-full object-cover' />
                        <p className='absolute text-center text-white text-xl font-semibold py-5'>Handbag</p>
                    </div>
    
                    <div className='relative w-full h-full flex justify-center cursor-pointer transition-transform duration-500 ease-out hover:scale-110'>
                        <img src={sneaker} className='rounded-xl w-full h-full object-cover' />
                        <p className='absolute text-center text-white text-xl font-semibold py-5'>Sneaker</p>
                    </div>

                     <div className='relative w-full h-full flex justify-center cursor-pointer transition-transform duration-500 ease-out hover:scale-110'>
                        <img src={travel} className='rounded-xl w-full h-full object-cover' />
                        <p className='absolute text-center text-white text-xl font-semibold py-5'>Travel</p>
                    </div>

                     <div className='relative w-full h-full flex justify-center cursor-pointer transition-transform duration-500 ease-out hover:scale-110'>
                        <img src={books} className='rounded-xl w-full h-full object-cover' />
                        <p className='absolute text-center text-white text-xl font-semibold py-5'>Books</p>
                    </div>
                    
                     <div className='relative w-full h-full flex justify-center cursor-pointer transition-transform duration-500 ease-out hover:scale-110'>
                        <img src={tech} className='rounded-xl w-full h-full object-cover' />
                        <p className='absolute text-center text-white text-xl font-semibold py-5'>Tech</p>
                    </div>

                     <div className='relative w-full h-full flex justify-center cursor-pointer transition-transform duration-500 ease-out hover:scale-110'>
                        <img src={furniture} className='rounded-xl w-full h-full object-cover' />
                        <p className='absolute text-center text-white text-xl font-semibold py-5'>Furniture</p>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default TopCategories