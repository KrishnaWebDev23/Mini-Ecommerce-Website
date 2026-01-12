import { useContext } from "react";
import {CartContextData} from '../CartContext'
export default function CheckAnimation() {
    const {show} = useContext(CartContextData)
    return (
        <div className="flex flex-col items-center gap-6 py-10">
           
            {show && (
                <div className="relative w-48 h-48 flex items-center justify-center">

                    {/* soft glow */}
                    <div className="absolute inset-0 rounded-full bg-linear-to-b from-blue-200/70 to-green-200/30 blur-2xl" />

                    {/* white ring */}
                    <div className="absolute w-38 h-38 rounded-full bg-white shadow-2xl animate-scale-white" />

                    {/* green circle */}
                    <div className="absolute w-32 h-32 rounded-full bg-green-500 shadow-xl animate-scale-in flex items-center justify-center">

                        {/* larger rounded check */}
                        <svg viewBox="0 0 52 52" className="w-20 h-20">
                            <path
                                fill="none"
                                strokeWidth="5"
                                stroke="white"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 28 L22 38 L40 18" 
                                className="animate-draw-check"
                            />
                        </svg>
                    </div>
                </div>
            )}

            <style>{`
        @keyframes scale-in {
          0% { transform: scale(.1); opacity: .3; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
          animation: scale-in .7s ease-out forwards;
        }

        @keyframes draw-check {
          from { stroke-dashoffset: 60; }
          to   { stroke-dashoffset: 0; }
        }
        .animate-draw-check {
          stroke-dasharray: 60;
          stroke-dashoffset: 60;
          animation: draw-check .90s ease .50s forwards;
        }
          
        @keyframes scale-white {
          0% { transform: scale(0); opacity: .2; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-scale-white {
        animation: scale-white .60s ease-out forwards;
        }
      `}</style>
    </div>
    );
}
