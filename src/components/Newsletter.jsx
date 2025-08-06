import React from 'react'

const Newsletter = () => {
  return (
    <div className='bg-gray-300 sm:px-48 px-12 py-4'>
        <div className="flex flex-col items-center justify-center gap-4">
            <div className="sm:text-3xl text-2xl font-bold text-black text-center sm:px-48">
                Subscribe Newsletter and Get 20% off.
            </div>
            <div className="sm:text-xl text-md font-semibold text-gray-700 text-center sm:px-48">
                Stay updated with latest trends and fashion, Subscribe our newsletter and outshine the world.
            </div>
            <div className="flex rounded-full">
                <input type="email" name="email" placeholder='Enter your email' style={{
                    "border-top-left-radius":"15px",
                    "border-bottom-left-radius":"15px",
                }}  className='bg-white font-bold sm:text-xl outline-none border-none px-2 py-1'/>
                <button style={{
                    "border-top-right-radius":"15px",
                    "border-bottom-right-radius":"15px",
                }} className='bg-buttons text-white sm:text-xl px-2 py-1 font-bold hover:scale-105 transition duration-300 cursor-pointer'>Subscribe</button>
            </div>
        </div>
    </div>
  )
}

export default Newsletter;