import React from 'react'

const toastStyles = {
  success: "bg-green-500",
  error: "bg-red-500",
  info: "bg-blue-500",
  warning: "bg-yellow-500 text-black",
};

const ToastContainer = ({toasts}) => {
  return (
    <div className="fixed top-10 right-5 z-50 flex flex-col gap-3">
        {toasts.map(toast => (
        <div
          key={toast.id}
          className={`px-4 py-3 rounded-lg  shadow-lg text-white 
                      animate-slide-in ${toastStyles[toast.type]}`}
        >
          {toast.message}
        </div>
        
      ))}
    </div>
  );
}

export default ToastContainer