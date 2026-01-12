import React from 'react'
import { createBrowserRouter, RouterProvider, Link, Outlet } from 'react-router-dom'
import Products from './Pages/Products'
import Delivery from './Pages/Delivery.jsx'
import Whishlist from './Pages/Whislist.jsx'
import Contact from './Pages/Contact.jsx'
import NavbarSection from './Product Components/NavbarSection.jsx'
import ProductDetail from './Product Components/ProductDetail.jsx'
import Cart from './Pages/Cart.jsx'
import UserAccount from './Pages/UserAccount.jsx'
// Gsap 
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useParams } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const Layout = () => {

  useEffect(() => {
    // create smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    // tell ScrollTrigger to update on scroll
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    // animation frame loop
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <>
      <div className="pt-16">
        <NavbarSection />
        <Outlet />
      </div>
    </>
  )
}

// wrapper that provides a dynamic key
// const ProductDetailWrapper = () => {
//   const { id } = useParams();
//   return <ProductDetail key={id} />;
// };

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '/', element: <Products /> },
      { path: '/contact', element: <Contact /> },
      { path: '/cart', element: <Cart /> },
      { path: '/account', element: <UserAccount /> },
      { path: '/product/:uid', element: <ProductDetail /> }
    ]
  }
])


const App = () => {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}


export default App