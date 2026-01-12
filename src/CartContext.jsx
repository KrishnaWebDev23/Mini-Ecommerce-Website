import React, { createContext, useState, useEffect } from 'react'

// eslint-disable-next-line react-refresh/only-export-components
export const CartContextData = createContext(); 

const STORAGE_KEY = "cartItems";

export const CartProvider = ({children}) => {
    const [CartItems,setCartItems] = useState(() => {
        if (typeof window === "undefined") return [];
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    })
    // Form State
    const [paymentDetails,setPaymentDetails] = useState({email:"",cardHolderName:"",cardNumber:"",expiry:"",cvc:""})
    const [deliveryDetails,setDeliveryDetails] = useState({firstName:"",lastName:"",address:"",city:"",zipCode:"",mobile:"",email:""})
    
    // CheckAnimation.jsx state
    const [show,setShow] = useState(false)
    
    const addToCart = (product) => {
        setCartItems(prev => {
            const exists = prev.find(item => item.uid === product.uid); 
            if(exists) {
                return prev.map(item => item.uid === product.uid ? {...item,qty:item.qty + 1} : item )
            }
            return [...prev,{...product,qty:1}]
        })
    }

    const removeToCart = (uid) => {
      setCartItems(prev => prev.filter(item => item.uid !== uid))
    }

    const clearCart = () => {
      setCartItems([])
    }

    // Payment Detail Form validation
    const paymentDetailValid = () => {
       if (
          !paymentDetails.email.trim() ||
          !paymentDetails.cardHolderName.trim() ||
          !paymentDetails.cardNumber.trim() ||
          !paymentDetails.expiry.trim() ||
          !paymentDetails.cvc.trim()
        ) {
           return false;
        }

        return true;
    }

    // Product Delivery Information Form Validation
    const deliveryInfoValid = () => {
       if (
         !deliveryDetails.firstName.trim() ||
         !deliveryDetails.lastName.trim() ||
         !deliveryDetails.address.trim() ||
         !deliveryDetails.city.trim() ||
         !deliveryDetails.zipCode.trim() ||
         !deliveryDetails.mobile.trim() ||
         !deliveryDetails.email.trim() 
       ) {
          return false;
       }

       return true;
    }

    useEffect(() => {
      localStorage.setItem(STORAGE_KEY,JSON.stringify(CartItems))
    }, [CartItems])
    

  return (
    <CartContextData.Provider value={{
      CartItems,
      addToCart,
      removeToCart,
      clearCart,
      paymentDetails,
      setPaymentDetails,
      deliveryDetails,
      setDeliveryDetails,
      paymentDetailValid,
      deliveryInfoValid,
      show,
      setShow,
      }}>
       {children}
    </CartContextData.Provider>
  )
}


