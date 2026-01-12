
import { useContext } from 'react'
import { ProductContext } from '../ProductDataByContextAPI'
import { useState, useEffect } from 'react'
import { useParams, } from 'react-router-dom'
import { CartContextData } from '../CartContext';
import { ToastContext } from '../ToastContext';
import { useNavigate } from 'react-router-dom';
//Icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faStarHalfAlt } from "@fortawesome/free-solid-svg-icons";
import { faTruck } from "@fortawesome/free-regular-svg-icons";
import { faRotateLeft } from "@fortawesome/free-solid-svg-icons";

const ProductDetailPage = () => {
    const { uid } = useParams()
    const { allProducts } = useContext(ProductContext);

    const allProductsData = allProducts.find(p => p.uid === uid);
    // Navigate to cart
    const navigate = useNavigate();
    //Cart Context
    const {addToCart} = useContext(CartContextData)
    // Toast Context
    const {showToast} = useContext(ToastContext)

    const [ChangeImg, setChangeImg] = useState(allProductsData ? allProductsData.thumbnail : null)
    const [quantity, setQuantity] = useState(1)
    // Update main image when product data is loaded
    useEffect(() => {
        if (allProductsData) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setChangeImg(allProductsData.thumbnail);
            setQuantity(1)
        }
    }, [allProductsData, uid])

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [uid]);

    if (!allProductsData) {
        return <div>Loading...</div>;
    }
    return (
        <div>
            <div key={uid} className='w-full flex justify-center select-none'>
                <div className='max-w-7xl w-full my-5 p-4 flex flex-col md:flex-row justify-center gap-10 '>
                    {/* Image section */}
                    <div className='flex-1 flex flex-col gap-4'>
                        <div className='w-full bg-[#F5F6F6] rounded-lg flex justify-center items-center py-10'>
                            <div className='w-full max-w-xs aspect-square overflow-hidden'>
                                <img
                                    className='w-full h-full object-contain'
                                    src={ChangeImg}
                                    alt=""
                                />
                            </div>
                        </div>
                        {/* Bottom images */}
                        <div className='w-full rounded-lg flex items-center gap-5'>
                            {
                                allProductsData.images.map((img, index) => (
                                    <div
                                        key={index}
                                        className='w-25 aspect-square overflow-hidden bg-[#F5F6F6] rounded-xl flex justify-center items-center p-2 cursor-pointer'>
                                        <img onClick={() => setChangeImg(img)} src={img} className='w-full h-full object-contain' alt="" />
                                    </div>
                                ))
                            }
                        </div>
                    </div>

                    {/* Description section */}
                    <div className='flex-1 flex flex-col'>
                        {/* Title section */}
                        <div className='flex flex-col gap-2 border-b pb-3 border-gray-400'>
                            <h1 className='md:text-3xl text-xl font-semibold'>{allProductsData.title}</h1>
                            <p className='text-xs md:line-clamp-2 line-clamp-2 text-gray-700'>{allProductsData.description}</p>
                            <span className='flex items-center text-xs'>
                                <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-md" />
                                <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-md" />
                                <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-md" />
                                <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-md" />
                                <FontAwesomeIcon icon={faStarHalfAlt} className="text-yellow-500 text-md" />
                                <h3 className='text-xs px-1 text-gray-700'>(159)</h3>
                            </span>
                        </div>
                        {/* Price and Emi */}
                        <div className='py-4 border-b border-gray-400 flex flex-col gap-1'>
                            <h1 className='text-xl font-medium'>${allProductsData.price} or 99.99/month</h1>
                            <p className='text-gray-700 text-xs'>Suggested payments with 6 months special financing</p>
                        </div>
                        {/* Quantity */}
                        <div className='w-full py-5 flex flex-wrap items-center gap-5'>
                            <span className='w-30 flex justify-center items-center p-2 px-20 rounded-full gap-6 bg-[#F5F6F6]'>
                                <button className='text-3xl text-gray-800 font-extralight cursor-pointer' onClick={() => setQuantity(quantity > 1 ? quantity - 1 : quantity)}>−</button>
                                <p className='text-lg text-gray-800 font-normal'>{quantity}</p>
                                <button className='text-3xl text-gray-800 font-extralight cursor-pointer' onClick={() => setQuantity(quantity + 1)}>+</button>
                            </span>
                            <p className='text-md'>Only <span className='text-orange-400 text-md'>12 Items</span> Left! Don't miss it</p>
                        </div>
                        {/* buttons */}
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 flex-1">
                            <button 
                            onClick={() => {
                                addToCart(allProductsData)
                                navigate('/cart')
                            }}
                            className="border p-3 px-18 rounded-full font-normal bg-[#003D29] text-white cursor-pointer">
                                Buy Now
                            </button>
                            <button 
                            onClick={() => {
                                 addToCart(allProductsData)
                                 showToast("Product added to cart","success")
                            }}
                            className="border border-[#003D29] p-3 px-18 rounded-full font-normal text-[#003D29] cursor-pointer">
                                Add to Cart
                            </button>
                        </div>

                        {/* delivery options */}
                        <div className='flex-1 md:max-w-lg py-8 flex flex-col '>
                            <div className='border border-gray-300 flex items-center p-4 rounded gap-3'>
                                <FontAwesomeIcon icon={faTruck} className="text-xl text-orange-400" />
                                <span>
                                    <h1 className='font-semibold'>Free Delivery</h1>
                                    <p className='text-xs underline text-gray-800 cursor-pointer'>Enter your Postal code for Delivery Availability</p>
                                </span>
                            </div>

                            <div className='border border-gray-300 flex items-center p-4 rounded gap-3'>
                                <FontAwesomeIcon icon={faRotateLeft} className="text-xl text-orange-400" />
                                <span>
                                    <h1 className='font-semibold'>Return Delivery</h1>
                                    <p className='text-xs text-gray-800'>Free 30days Delivery Returns.<span className='underline cursor-pointer'>Details</span></p>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default ProductDetailPage
