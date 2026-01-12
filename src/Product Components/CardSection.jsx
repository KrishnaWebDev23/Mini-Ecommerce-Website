import React, { useState } from 'react'
import {useContext} from 'react'
import { ProductContext } from '../ProductDataByContextAPI';
import { CartContextData } from '../CartContext';
import { Link } from 'react-router-dom';
import { ToastContext } from '../ToastContext';
//Icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faStarHalfAlt } from "@fortawesome/free-solid-svg-icons";

const CardSection = ({uid}) => {
  //Product Context
  const {allProducts} = useContext(ProductContext)
  const allProductsData =  allProducts.find(p => p.uid === uid);
  //Cart Context
  const {addToCart} = useContext(CartContextData)
  // Toast Context
  const {showToast} = useContext(ToastContext)
  // Heart State
  const [heartState,setHeartState] = useState(false);
  if (!allProductsData) {
    return null; // or loading skeleton 
  }
  return (
  <div className="w-full max-w-[300px] md:max-w-[400px] mx-auto flex flex-col gap-3 pb-15 select-none">

  <div className="w-full cursor-pointer">
  <div className="relative w-full aspect-4/5 max-h-[300px] rounded-xl bg-[#F5F6F6] p-4 overflow-hidden">
    <Link to={`/product/${allProductsData.uid}`}>
      <img
        src={allProductsData.thumbnail}
        className="w-full h-full object-contain transition-transform duration-500 hover:scale-110"
        alt=""
      />
    </Link>

    <FontAwesomeIcon
      onClick={() => setHeartState(!heartState)}
      icon={faHeart}
      className={`absolute top-4 right-4 ${heartState ? 'bg-red-300 text-white' : 'bg-white text-gray-800' } p-2.5 rounded-full text-sm transition`}
    />
  </div>
</div>


  <div className="w-full flex justify-between gap-3">
    <div className="">
      <span className="flex justify-between text-sm font-medium">
        <h1 className="font-medium text-xl line-clamp-1">{allProductsData.title}</h1>
        <h1 className='text-xl'>${(allProductsData.price).toFixed(0)}</h1>
      </span>

      <p className="text-xs line-clamp-2 mt-3">
        {allProductsData.description}
      </p>

      <span className="flex items-center gap-1 mt-2">
        <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-xs" />
        <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-xs" />
        <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-xs" />
        <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-xs" />
        <FontAwesomeIcon icon={faStarHalfAlt} className="text-yellow-500 text-xs" />
        <span className="text-xs">(159)</span>
      </span>

      <button 
        onClick={() => {
          addToCart(allProductsData)
          showToast("Product added to cart","success")
        }} 
        className="cursor-pointer border px-15 py-3 mt-3 text-md font-medium rounded-full hover:bg-[#003D29] hover:text-white transition duration-500">
        Add to Cart

      </button> 
    </div>
  </div>
</div>

  )
}

export default CardSection
