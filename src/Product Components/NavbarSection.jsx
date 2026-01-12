import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import WebLogo from '../assets/WebLogo.svg'
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { CartContextData } from '../CartContext';
import { faUser } from "@fortawesome/free-solid-svg-icons";

const NavbarSection = () => {
    const [Open, setOpen] = useState(false);
    const { CartItems } = useContext(CartContextData)
    const totalItems = CartItems.reduce((acc,sum) => acc + sum.qty,0)
    

    return (
        <div>
            <div className='fixed top-0 left-0 w-full shadow-sm bg-white z-50'>
                <div className='max-w-7xl mx-auto flex justify-between items-center p-3'>
                    {/* Logo */}
                    <img src={WebLogo} alt="" />
                    {/* DesktopNav */}
                    <nav className='hidden md:flex gap-5 text-lg '>
                        <Link
                            className="hover:text-[#005337] font-normal text-gray-900 relative transition-colors duration-300   
                        after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-0 after:bg-[#005337] after:rounded-full after:transition-all after:duration-300 hover:after:w-full" to='/' >Products</Link>

                        <h1 className="cursor-pointer hover:text-[#005337] font-normal text-gray-900 relative transition-colors duration-300   
                        after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-0 after:bg-[#005337] after:rounded-full after:transition-all after:duration-300 hover:after:w-full" >Orders</h1>

                        <h1 className="cursor-pointer hover:text-[#005337] font-normal text-gray-900 relative transition-colors duration-300   
                        after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-0 after:bg-[#005337] after:rounded-full after:transition-all after:duration-300 hover:after:w-full" >Deals</h1>

                        <Link className="hover:text-[#005337] font-normal text-gray-900 relative transition-colors duration-300   
                        after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-0 after:bg-[#005337] after:rounded-full after:transition-all after:duration-300 hover:after:w-full" to='/contact'>Contact Us</Link>
                    </nav>
                    {/* Desktop Buttons */}
                    <div className='hidden md:flex gap-5 text-lg'>
                        <Link to="/account" className='relative flex gap-2 items-center cursor-pointer'>
                            <FontAwesomeIcon icon={faUser} className="text-xl" />
                            <h2 className='text-lg font-normal text-gray-900'>Account</h2>
                        </Link>
                
                        <Link to="/cart" className="relative flex gap-2 items-center">
                            <FontAwesomeIcon
                                icon={faCartShopping}
                                className="text-xl cursor-pointer text-gray-900"
                            />
                            
                            {totalItems > 0 && (
                                <span className="absolute -top-3 right-8 bg-[#09a16f] text-white text-xs 
                                 w-6 h-6 flex items-center justify-center rounded-full">
                                {totalItems}
                                </span> 
                            )}
                            <span>Cart</span>
                        </Link>

                    </div>
                    {/* Mobile Hamburger */}
                    <button
                        className='md:hidden text-2xl cursor-pointer'
                        onClick={() => setOpen(!Open)}
                    >
                        <FontAwesomeIcon
                            icon={Open ? faXmark : faBars}
                            className={`transition-transform duration-500 transform ${Open ? 'rotate-180 scale-110' : 'rotate-0 scale-100'}`}
                        />
                    </button>
                </div>

                {/* Mobile Dropdown Menu */}
                {Open && (
                    <div className='md:hidden flex flex-col gap-4 p-4 bg-gray-100 text-lg animate-slideDown'>
                        <Link to="/" onClick={() => setOpen(false)}>Products</Link>
                        <h1 className='cursor-pointer'>Orders</h1>
                        <h1 className='cursor-pointer'>Deals</h1>
                        <Link to="/contact" onClick={() => setOpen(false)}>Contact Us</Link>

                        <hr className='border-gray-300' />

                        <Link to="/account" onClick={() => setOpen(false)}>Login</Link>
                        <Link to="/cart" onClick={() => setOpen(false)}>Cart</Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default NavbarSection