import React from 'react'

const HeroSection = () => {
  return (
    <>
        <div className="bg-gray-200 background bg-cover h-128 relative loading-lazy">
            <div className="flex items-center sm:px-48 px-4 sm:py-12 py-4 relative bg-[rgba(64,64,64,0.7)] h-full">

                {/* text section */}
                <div className="flex flex-col gap-4 relative z-2 items-center justify-center w-full">
                    <div className="hidden sm:flex text-2xl font-bold text-white">Shop the latest Trends.</div>
                    <div className="sm:text-6xl text-7xl font-black text-buttons">GOOSE</div>
                    <div className="sm:text-2xl text-lg font-bold text-white text-center sm:mx-48 mx-8">Discover the latest arrivals &amp; bold looks made for you. Shop pastel hoodies, vibrant tees, and more—delivered fast!</div>
                <div>
                    <button className='bg-buttons sm:text-2xl text-xl text-white font-bold rounded-md px-2 py-1 hover:scale-110 cursor-pointer transition duration-300'>Shop Now</button>
                </div>
                </div>
            </div>
        </div>
        <div className="flex bg-gray-400 text-gray-800 items-center justify-center py-1">
                <div className="flex sm:text-xl text-md gap-8 sm:gap-24 font-bold px-2 sm:px-8">
                    <p className='hover:text-white cursor-not-allowed hidden sm:inline'>GUCCI</p>
                    <p className='hover:text-white cursor-not-allowed'>GUCCI</p>                   
                    <p className='hover:text-white cursor-not-allowed hidden sm:inline'>PARDA</p>
                    <p className='hover:text-white cursor-not-allowed'>PARDA</p>
                    <p className='hover:text-white cursor-not-allowed'>LEVIS</p>
                    <p className='hover:text-white cursor-not-allowed hidden sm:inline'>LEVIS</p>
                    <p className='hover:text-white cursor-not-allowed hidden sm:inline'>LEVIS</p>
                    <p className='hover:text-white cursor-not-allowed hidden sm:inline'>LEVIS</p>
                    </div>
        </div>
    </>
  )
}

export default HeroSection;