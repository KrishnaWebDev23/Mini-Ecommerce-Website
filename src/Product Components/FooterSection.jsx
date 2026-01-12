import React from 'react'
import pay1 from '../assets/pay1.png'
import pay2 from '../assets/pay2.png'
import pay3 from '../assets/pay3.png'
import pay4 from '../assets/pay4.png'
import pay5 from '../assets/pay5.png'
import pay6 from '../assets/pay6.png'
import pay7 from '../assets/pay7.png'
import pay8 from '../assets/pay8.png'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGift } from "@fortawesome/free-solid-svg-icons";
import { faCircleQuestion } from "@fortawesome/free-regular-svg-icons";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import WebLogo from '../assets/WebLogo.svg'

const FooterSection = () => {
    return (
        <div>
            <div className='w-full px-3'>
                <div className='max-w-7xl mx-auto flex flex-wrap justify-start py-14 mt-5 gap-10 lg:gap-20 border-t border-b border-gray-300'>
                    {/* Left section */}
                    <div className='flex flex-col gap-8'>
                        {/* Logo */}
                        <span className='w-[250px]'>
                            <img className='w-full object-cover' src={WebLogo} alt="" />
                        </span>
                        <p className='text-xs sm:text-sm font-medium text-gray-800'>Amet minim mollit non deserunt ullamco est sit aliqua <br /> dolor do amet sint. Velit officia consequat duis enim velit <br /> mollit.</p>
                        <div className='w-xs flex flex-col gap-5'>
                            <h1 className='text-lg font-semibold'>Accepted Payments</h1>
                            <span className='flex flex-wrap gap-3'>
                                <img className='w-15 h-10 border border-gray-400 rounded-md p-2 object-contain' src={pay1} alt="" />
                                <img className='w-15 h-10 border border-gray-400 rounded-md p-2 object-contain' src={pay2} alt="" />
                                <img className='w-15 h-10 border border-gray-400 rounded-md p-2 object-contain' src={pay3} alt="" />
                                <img className='w-15 h-10 border border-gray-400 rounded-md p-2 object-contain' src={pay4} alt="" />
                                <img className='w-15 h-10 border border-gray-400 rounded-md p-2 object-contain' src={pay5} alt="" />
                                <img className='w-15 h-10 border border-gray-400 rounded-md p-2 object-contain' src={pay6} alt="" />
                                <img className='w-15 h-10 border border-gray-400 rounded-md p-2 object-contain' src={pay7} alt="" />
                                <img className='w-15 h-10 border border-gray-400 rounded-md p-2 ' src={pay8} alt="" />
                            </span>
                        </div>
                    </div>
                    {/* Right Section */}
                         <div className='flex flex-col gap-5'>
                            <h1 className='text-lg font-semibold'>Department</h1>
                            <span className='flex flex-col gap-2 list-none cursor-pointer [&>li]:transition-all
    [&>li:hover]:text-[#fc6355] [&>li:hover]:translate-x-1 text-sm font-normal'>
                                <li>Fashion</li>
                                <li>Education Product</li>
                                <li>Frozen Food</li>
                                <li>Beverages</li>
                                <li>Organic Grocery</li>
                                <li>Office Supplies</li>
                                <li>Beauty Products</li>
                                <li>Books</li>
                                <li>Electronics & Gadget</li>
                                <li>Travel Accessories</li>
                                <li>Fitness</li>
                                <li>Sneakers</li>
                                <li>Toys</li>
                                <li>Furniture</li>
                            </span>
                         </div>

                         <div className='flex flex-col gap-5'>
                             <h1 className='text-lg font-semibold'>About us</h1>
                             <span className='flex flex-col gap-2 list-none cursor-pointer [&>li]:transition-all
    [&>li:hover]:text-[#fc6355] [&>li:hover]:translate-x-1 text-sm font-normal'>
                                <li>About shopcart</li>
                                <li>Careers</li>
                                <li>News & Blog</li>
                                <li>Help</li>
                                <li>Press Center</li>
                                <li>Shop by location</li>
                                <li>Shopcart brands</li>
                                <li>Affiliate & Partners</li>
                                <li>Ideas & Guides</li>
                             </span>
                         </div>

                         <div className='flex flex-col gap-5'>
                             <h1 className='text-lg font-semibold'>Services</h1>
                             <span className='flex flex-col gap-2 list-none cursor-pointer [&>li]:transition-all
[&>li:hover]:text-[#fc6355] [&>li:hover]:translate-x-1 text-sm font-normal'>
                                <li>Gift Card</li>
                                <li>Mobile App</li>
                                <li>Shipping & Delivery</li>
                                <li>Order Pickup</li>
                                <li>Account Signup</li> 
                             </span>
                         </div>

                         <div className='flex flex-col gap-5'>
                             <h1 className='text-lg font-semibold'>Help</h1>
                             <span className='flex flex-col gap-2 list-none cursor-pointer [&>li]:transition-all
    [&>li:hover]:text-[#fc6355] [&>li:hover]:translate-x-1 text-sm font-normal'>
                                <li>Shopcart Help</li>
                                <li>Returns</li>
                                <li>track orders</li>
                                <li>contact us</li>
                                <li>feedback</li> 
                                <li>Security & Fraud</li> 
                             </span>
                         </div>
                </div>
                {/* Bottom Section */}
            <div className='max-w-7xl mx-auto flex justify-start gap-5 lg:gap-5 flex-wrap py-5 font-semibold text-gray-900'>
                <span className='flex gap-3 text-sm md:text-base lg:text-base'>
                    <h1 className='mr-1 md:mr-5 lg:mr-5'><FontAwesomeIcon icon={faBriefcase} className="text-xl mr-1 text-[#C34482]" />Become Seller</h1>
                    <h1 className='mr-1 md:mr-5 lg:mr-5'><FontAwesomeIcon icon={faGift} className="text-xl mr-1 text-[#C34482]" />Gift Cards</h1>
                    <h1 className='mr-1 md:mr-5 lg:mr-5'><FontAwesomeIcon icon={faCircleQuestion} className="text-xl mr-1 text-[#C34482]" />Help Canter</h1>
                </span>
                    
                <span className='flex gap-3 text-sm md:text-base lg:text-base'>
                    <h1 className='mr-5'>Terms of Service</h1>
                    <h1 className='mr-5'>Privacy & Policy</h1>
                </span>
                    
                <span className='flex gap-3 text-sm md:text-base lg:text-base'> 
                    <h1>All Right reserved by Musemind <span className='text-green-700 underline'>ui/ux design</span> agency | 2022</h1> 
                </span>
            </div>
            </div>
        </div>
    )
}

export default FooterSection



