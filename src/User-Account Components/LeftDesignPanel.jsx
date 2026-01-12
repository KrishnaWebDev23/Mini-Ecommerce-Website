export default function LeftAuthDesignPanel() {
  return (
    <div className="flex relative flex-col justify-between bg-linear-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-8 md:p-12 text-white lg:col-span-1">
          {/* animated background blobs */}
        
          <div className="space-y-4 relative">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">Elevate Your Digital Experience</h1>
            <p className="text-sm md:text-base text-white/90 max-w-md">
              A clean, focused workspace crafted for productivity. Secure access, seamless navigation, and a design that feels fast, modern, and intentional.
            </p>
          </div>

          <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm relative">
            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20">
              <p className="font-semibold">Seamless Interaction</p>
              <p className="text-white/80 mt-1">Intuitive animations and smooth workflows for an effortless experience</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20">
              <p className="font-semibold">Universal Accessibility</p>
              <p className="text-white/80 mt-1">Optimized for all devices to ensure comfort and productivity anywhere</p>
            </div>
          </div>
        </div>
  );
}
