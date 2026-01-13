export default function Nav() {
  return (
    <>
      <nav className="w-full h-25 px-4 m-0 flex items-center bg-[#377EF6]  shadow-md bg-opacity-50 backdrop-blur-sm ">
        
        <h1 className="comic-relief-bold text-2xl md:text-4xl text-white  ">
          Splitter
        </h1>
        <div
          className="flex ml-auto p-2 flex-row items-center w-75 h-full  gap-3
  sm:gap-4
  md:gap-6"
        >
          <button
            className="  bg-white
  comic-relief-regular
  text-sm sm:text-base md:text-lg
  px-4 py-2
  rounded-md
  border border-white shadow-md
  hover:bg-gray-200
  "
          >
            Login
          </button>
          <button
            className=" bg-white
  comic-relief-regular
  text-sm sm:text-base md:text-lg
  px-5 py-2
  rounded-lg
  border border-white shadow-md
  hover:bg-gray-200 "
          >
            Download
          </button>
        </div>

       
      </nav>
    </>
  );
}
