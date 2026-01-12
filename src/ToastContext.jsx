import { createContext, useState } from "react";
import ToastContainer from "./ToastContainer";

export const ToastContext = createContext();

export const ToastProvider  = ({children}) => {
    const [toasts,setToasts] = useState([]);

    const showToast = (message, type = "success", duration = 3000) => {
        const id = Date.now();

        setToasts(prev => [...prev,{id,message,type}])

        setTimeout(() => {
            setToasts(prev => prev.filter(toast => toast.id !== id))
        },duration)
    }

    return (
        <ToastContext.Provider value={{showToast}}>
            {children}
            <ToastContainer toasts={toasts} />
        </ToastContext.Provider>
    )
};
