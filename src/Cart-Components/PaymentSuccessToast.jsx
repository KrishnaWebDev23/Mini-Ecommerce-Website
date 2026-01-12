import React from 'react'
import CheckAnimation from './CheckAnimation'
import { CartContextData } from "../CartContext"
import { useContext } from 'react'
import { useNavigate } from "react-router-dom";

const PaymentSuccessToast = () => {
  const { show, setShow } = useContext(CartContextData)
  const navigate = useNavigate();
  return (
    <div>
      {show && <div onClick={() => setShow(false)} className='fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4'>
        <div className='flex-1 max-w-md flex flex-col justify-center items-center bg-emerald-50 py-10 rounded-3xl  pointer-events-auto'>
          <h1 className="relative flex items-center justify-center">

            {/* glow background */}
            <div
              className="absolute -z-10 -inset-24 rounded-full blur-3xl"
              style={{
                background: "radial-gradient(circle at center, rgba(100, 180, 255, 0.45), rgba(255,255,255,0))"
              }}
            />

            <CheckAnimation />
          </h1>

          <p className='text-xl font-semibold text-gray-900 pt-5'>Your order has been accepted</p>
          <p className='text-sm text-gray-600 font-medium py-4'>Transaction ID: 8984294820</p>
          <button
            onClick={() => {
              navigate('/')
              setShow(false)
            }}
            className='bg-[#FF7006] text-white px-6 py-2 text-sm font-semibold rounded-full cursor-pointer'
          >
            Continue Shopping
          </button>
        </div>
      </div>
      }
    </div>
  )
}

export default PaymentSuccessToast
