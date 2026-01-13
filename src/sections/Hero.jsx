export default function Hero() {
  return (
    <section className="
      w-full min-h-screen
      bg-[#377DF5]
      grid grid-cols-1 md:grid-cols-2
      px-4 md:px-12
    ">
      {/* LEFT CONTENT */}
      <div className="flex flex-col justify-center gap-6">
        {/* Heading */}
        <h1 className="font-fira text-white leading-tight">
          <span className="block text-4xl sm:text-5xl md:text-6xl">
            The easiest way
          </span>
          <span className="block text-4xl sm:text-5xl md:text-6xl">
            to split the bill
          </span>
        </h1>

        {/* Description */}
        <p className="font-fira text-gray-200 text-base sm:text-lg md:text-xl max-w-xl">
          Whether it's for a group trip, a night out with friends, or a shared
          household, Tricount's expense tracker app makes managing shared
          expenses effortless. No fees, no ads, no limits.
        </p>

        
        <div>
          <button className="
            bg-white
            font-fira italic
            text-sm sm:text-base md:text-lg
            px-6 py-3
            rounded-lg
            shadow-md
            hover:bg-gray-200
            transition
          ">
            Download Now
          </button>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className=" w-full min-h-screen flex items-center justify-center">
        <img
          src="https://framerusercontent.com/images/T8aTIf7w5UnzHEMRrVuNeF4EYmI.png?scale-down-to=1024"
          alt="App preview"
          className="w-full max-w-md md:max-w-lg object-contain"
        />
      </div>
    </section>
  );
}
