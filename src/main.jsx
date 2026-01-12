import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'
import {ProductProvider} from './ProductDataByContextAPI'
import { CartProvider } from './CartContext';
import {ToastProvider} from './ToastContext'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ToastProvider>
    <CartProvider>
      <ProductProvider>
        <App />
      </ProductProvider>
    </CartProvider>
    </ToastProvider>
  </React.StrictMode>
);
