import CartProductDisplay from '../Cart-Components/CartProductDisplay'
import DeliveryInfoPage from '../Cart-Components/DeliveryInfoPage'
import PayementPage from '../Cart-Components/PayementPage'
import FooterSection from '../Product Components/FooterSection'
import PaymentSuccessToast from '../Cart-Components/PaymentSuccessToast'

const Cart = () => {
  return (
    <div>
      <CartProductDisplay />
      <DeliveryInfoPage />
      <PayementPage />
      <FooterSection />
      <PaymentSuccessToast />
    </div>
  )
}

export default Cart
