import React from 'react'
import { useContext } from 'react'
import {CartContextData} from '../CartContext'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { ToastContext } from '../ToastContext';


const CartProductDisplay = () => {
    const {CartItems,removeToCart} = useContext(CartContextData)
    // Toast Context
    const {showToast} = useContext(ToastContext)
  return (
    <div className='w-full my-5'>
        <div className='max-w-7xl mx-auto p-4 flex flex-col gap-8'>
            {/* Heading */}
            <div className='grid grid-cols-6 gap-2 text-xs sm:text-[16px] text-center sm:text-left py-4 px-1 sm:p-4 text-gray-900 font-medium border-b border-gray-300'>
                <p>Items</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            {/* Products */}
                {
                    CartItems.length > 0 ? <div className='flex flex-col gap-4'>
                        {CartItems.map(item => 
                    <div key={item.uid} className='grid grid-cols-6 gap-4 px-4 py-2 items-center cursor-pointer transition duration-300 shadow-sm hover:shadow-md  rounded-md sm:text-[16px] text-sm bg-gray-100'>
                        <img src={item.thumbnail} alt={item.title} className="h-16 w-16 object-cover" />
                        <p className="truncate ">{item.title}</p>
                        <p>${(item.price).toFixed(0)}</p>
                        <p className='px-5'>{item.qty}</p>
                        <p>${(item.price * item.qty).toFixed(0)}</p>
                        <button 
                        onClick={() => {
                            removeToCart(item.uid)
                            showToast("Product removed from cart", "warning")
                        }} 
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-400 hover:text-white transition duration-300" 
                        >
                            <FontAwesomeIcon
                                icon={faXmark}
                                className="text-sm cursor-pointer"
                            />
                        </button>
                    </div>
                )}
                </div> 
                : <p className="text-center text-gray-500 py-8 flex items-center justify-center gap-2">Your cart is empty <span className="animate-bounce">🛒</span></p>
            }
        </div>
    </div>
  )
}

export default CartProductDisplay
