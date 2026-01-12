import headphone from '../assets/close-up-metallic-headphones.png'

const HeroSection = () => {
  
  return (
    <section className="w-full">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">

          {/* TEXT */}
          <div className="w-full md:max-w-xl flex flex-col gap-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[#003D29]">
              Shopping And Department Store.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-900">
              Shopping is a bit of a relaxing hobby for me, which is sometimes troubling for the bank balance.
            </p>

            <button className="bg-[#003D29] hover:bg-[#231F1E] px-7 py-3 text-base md:text-lg font-medium text-white rounded-full w-fit transition duration-500 cursor-pointer">
              Learn More
            </button>
          </div>

          {/* IMAGE */}
          <div className="w-full md:max-w-xl flex justify-center">
            <div className="w-full max-w-[500px] aspect-square">
              <img
                src={headphone}
                alt="Headphone"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default HeroSection;
