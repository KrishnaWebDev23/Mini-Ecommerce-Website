import React from 'react'
import { useContext } from 'react'
import {CartContextData} from '../CartContext'

const DeliveryInfoPage = () => {
  const {deliveryDetails,setDeliveryDetails} = useContext(CartContextData)
  return (
  <div className='w-full p-4'>  
   <div className="w-full max-w-7xl mx-auto p-6 bg-gray-50 rounded-lg shadow-sm">
     <span className='flex items-center justify-between flex-wrap gap-5 mb-6'>
        <h2 className="text-2xl font-semibold">Delivery Information</h2>
          <button
            type="button"
            className="px-6 py-2 rounded-full text-sm bg-gray-200 hover:bg-gray-300 transition font-medium"
          >
            Save Information
          </button>
     </span>
      
      <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First Name */}
        <div>
          <label className="block text-sm font-medium mb-2">
            First Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Type here..."
            className="w-full border border-gray-400 rounded-sm px-3 py-3 focus:outline-none focus:ring-1 focus:ring-black"
            value={deliveryDetails.firstName}
            onChange={(e) => setDeliveryDetails({...deliveryDetails,firstName:e.target.value})}
          />
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Last Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Type here..."
            className="w-full border border-gray-400 rounded-sm px-3 py-3 focus:outline-none focus:ring-1 focus:ring-black"
             value={deliveryDetails.lastName}
            onChange={(e) => setDeliveryDetails({...deliveryDetails,lastName:e.target.value})}
          />
        </div>

        {/* Address */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">
            Address<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Type here..."
            className="w-full border border-gray-400  rounded-sm px-3 py-3 focus:outline-none focus:ring-1 focus:ring-black"
             value={deliveryDetails.address}
            onChange={(e) => setDeliveryDetails({...deliveryDetails,address:e.target.value})}
          />
        </div>

        {/* City / Town */}
        <div>
          <label className="block text-sm font-medium mb-2">
            City / Town<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Type here..."
            className="w-full border border-gray-400  rounded-sm px-3 py-3 focus:outline-none focus:ring-1 focus:ring-black"
             value={deliveryDetails.city}
            onChange={(e) => setDeliveryDetails({...deliveryDetails,city:e.target.value})}
          />
        </div>

        {/* Zip Code */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Zip Code<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Type here..."
            className="w-full border border-gray-400  rounded-sm px-3 py-3 focus:outline-none focus:ring-1 focus:ring-black"
             value={deliveryDetails.zipCode}
            onChange={(e) => setDeliveryDetails({...deliveryDetails,zipCode:e.target.value})}
          />
        </div>

        {/* Mobile */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Mobile<span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            placeholder="Type here..."
            className="w-full border border-gray-400  rounded-sm px-3 py-3 focus:outline-none focus:ring-1 focus:ring-black"
             value={deliveryDetails.mobile}
            onChange={(e) => setDeliveryDetails({...deliveryDetails,mobile:e.target.value})}
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Email<span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            placeholder="Type here..."
            className="w-full border border-gray-400  rounded-sm px-3 py-3 focus:outline-none focus:ring-1 focus:ring-black"
             value={deliveryDetails.email}
            onChange={(e) => setDeliveryDetails({...deliveryDetails,email:e.target.value})}
          />
        </div>

       
       
      </form>
    </div>
  </div>
  )
}

export default DeliveryInfoPage