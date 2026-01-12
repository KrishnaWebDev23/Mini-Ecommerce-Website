import { useContext } from 'react'
import {CartContextData} from '../CartContext'
import { ToastContext } from '../ToastContext';

export default function OrderSummary() {
  const {CartItems,clearCart,paymentDetails,setPaymentDetails,paymentDetailValid,setDeliveryDetails,deliveryInfoValid} = useContext(CartContextData)
  const subTotal = CartItems.reduce((acc,curr) => acc + curr.price * curr.qty ,0)
  const {showToast} = useContext(ToastContext)
  const {setShow} = useContext(CartContextData)
  const cartPaymentBtn = () => {
    const isPaymentFormValid = paymentDetailValid();
    const isDeliveryInfoValid = deliveryInfoValid();
    if( !isDeliveryInfoValid || !isPaymentFormValid ) return showToast("Please fill the empty field", "error");; //stop here if user leave the field empty
    if(CartItems.length === 0) return;
    setShow(true); 
    setPaymentDetails({email:"",cardHolderName:"",cardNumber:"",expiry:"",cvc:""})
    setDeliveryDetails({firstName:"",lastName:"",address:"",city:"",zipCode:"",mobile:"",email:""})
    clearCart();
  }
  return (
  <div className="w-full p-4 mb-10">  
    <div className="w-full max-w-7xl mx-auto bg-white border border-gray-400 rounded-lg grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
      {/* Left: Payment Details */}
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-2xl font-semibold border-b pb-4 border-gray-300">Payment Details</h2>

        {/* Payment Methods */}
        <div className="space-y-3">
          {[
            "Cash on Delivery",
            "Shopcart Card",
            "Paypal",
            "Credit or Debit Card",
          ].map((method, i) => (
            <label
              key={i}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="radio"
                name="payment"
                defaultChecked={method === "Credit or Debit Card"}
              />
              <span className="text-black">{method}</span>
            </label>
          ))}
        </div>

        {/* Card Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              placeholder="Type here..."
              className="mt-1 w-full rounded-sm border border-gray-400 p-3 outline-none"
              value={paymentDetails.email}
              onChange={(e) => setPaymentDetails({...paymentDetails,email:e.target.value})}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium">
              Card Holder Name
            </label>
            <input
              type="text"
              placeholder="Type here..."
              className="mt-1 w-full rounded-sm border border-gray-400 p-3 outline-none"
              value={paymentDetails.cardHolderName}
              onChange={(e) => setPaymentDetails({...paymentDetails,cardHolderName:e.target.value})}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium">
              Card Number
            </label>
            <input
              type="text"
              placeholder="0000 **** **** 1245"
              className="mt-1 w-full rounded-sm border border-gray-400 p-3 outline-none"
              value={paymentDetails.cardNumber}
              onChange={(e) => setPaymentDetails({...paymentDetails,cardNumber:e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">
              Expiry
            </label>
            <input
              type="text"
              placeholder="MM/YY"
              className="mt-1 w-full rounded-sm border border-gray-400 p-3 outline-none"
              value={paymentDetails.expiry}
              onChange={(e) => setPaymentDetails({...paymentDetails,expiry:e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">
              CVC
            </label>
            <input
              type="text"
              placeholder="000"
              className="mt-1 w-full rounded-sm border border-gray-400 p-3 outline-none"
              value={paymentDetails.cvc}
              onChange={(e) => setPaymentDetails({...paymentDetails,cvc:e.target.value})}
            />
          </div>
        </div>
      </div>

      {/* Right: Order Summary */}
      <div className="bg-gray-50 rounded-2xl p-6 space-y-5">
        <h2 className="text-xl font-semibold">Order Summary</h2>

        {/* Coupon */}
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            placeholder="Enter Coupon Code"
            className="w-full rounded-sm border border-gray-400 p-3 outline-none"
          />
          <button className="w-full sm:w-auto px-4 py-3 rounded-sm bg-gray-800 text-white">
            Apply
          </button>
        </div>

        {/* Price Breakdown */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Sub Total</span>
            <span>${subTotal.toFixed(0)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax (5%)</span>
            <span>{CartItems.length === 0 ? "$0" : "$10"}</span>
          </div>

          <div className="flex justify-between">
            <span>Shipping Cost</span>
            <span>{CartItems.length === 0 ? "$0" : "$20"}</span>
          </div>
          <hr />
          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>{CartItems.length === 0 ? "$0" : `$${(subTotal + 10 + 20).toFixed(0)}` }</span>
          </div>
        </div>

        <button 
        className="w-full py-3 rounded-sm bg-[#003D29] text-white font-medium transition cursor-pointer"
        onClick={cartPaymentBtn}>
          {CartItems.length === 0 ? "Pay" : `Pay $${(subTotal + 10 + 20).toFixed(0)}`}
        </button>
      </div>
    </div>
  </div>        
  );
}
