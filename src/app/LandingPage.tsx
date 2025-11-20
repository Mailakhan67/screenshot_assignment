const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 to-blue-500 flex flex-col items-center justify-center text-white p-4">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 flex items-center justify-between p-6 max-w-7xl mx-auto w-full">
        <div className="text-3xl font-script cursor-pointer">Canva</div>
        <nav className="hidden md:flex space-x-6 text-lg">
          <a href="#" className="hover:underline">Design</a>
          <a href="#" className="hover:underline">Product</a>
          <a href="#" className="hover:underline">Plans</a>
          <a href="#" className="hover:underline">Business</a>
          <a href="#" className="hover:underline">Education</a>
          <a href="#" className="hover:underline">Help</a>
        </nav>
        <div className="flex space-x-4">
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-md transition duration-300">
            Sign up
          </button>
          <button className="bg-white hover:bg-gray-100 text-purple-600 font-medium py-2 px-4 rounded-md border border-gray-300 transition duration-300">
            Log in
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center text-center mt-20 md:mt-0 px-4 z-10">
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 max-w-4xl">
          A new era <br /> of imagination
        </h1>
        <p className="text-lg md:text-xl mb-10 max-w-2xl">
          Discover a whole new world of skills and tools designed to put your imagination to work.
        </p>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <button className="bg-white text-[#000000] hover:text-[#000000] font-medium py-3 px-8 rounded-md shadow-lg transition duration-300 border border-transparent hover:border-purple-600">
            Start designing for free
          </button>
          <button className="bg-gray-700 bg-opacity-50 hover:bg-opacity-70 text-white font-medium py-3 px-8 rounded-md shadow-lg transition duration-300 border border-transparent">
            Explore our launches
          </button>
        </div>
      </main>

      {/* Decorative elements (simplified) */}
      <div className="absolute bottom-0 w-full flex justify-around opacity-30">
        <div className="w-24 h-24 bg-blue-300 rounded-full blur-2xl"></div>
        <div className="w-32 h-32 bg-purple-300 rounded-full blur-2xl"></div>
        <div className="w-20 h-20 bg-blue-200 rounded-full blur-2xl"></div>
      </div>
    </div>
  );
};

export default LandingPage;
