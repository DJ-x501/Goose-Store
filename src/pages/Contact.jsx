import React from 'react';
import contact from '../assets/about.jpg';

const Contact = () => {
  return (
    <div className='flex bg-gray-300 justify-center items-center sm:py-16'>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-16 mb-6 sm:mb-0">
          <div className="w-auto sm:w-96">
            <img src={contact} alt="img" className='rounded-lg'/>
          </div>
          <div className="flex flex-col gap-8">
              <div className="text-4xl text-gray-600 font-bold px-4 sm:px-0">Our Store</div>


              {/* address box */}
              <div>
                <div className="text-xl text-black font-bold px-4 sm:px-0">
                54709 Willms Station
              </div>
              <div className="text-xl font-bold text-black px-4 sm:px-0">Suite 350, Washington, USA</div>
              </div>
              

              {/* telephone box */}
              <div>
                <div className="text-xl text-black font-bold px-4 sm:px-0">Tel: (415) 555-0132</div>
              <div className="text-xl text-black font-bold px-4 sm:px-0">Email: admin@forever.com</div>
              </div>

              {/* career box */}

              <div className="text-4xl font-bold text-gray-600 px-4 sm:px-0">Careers at Goose</div>
              <div className="text-lg font-semibold text-black px-4 sm:px-0">Learn more about our teams and job openings.</div>
              <div className='px-4 sm:px-0'>
                <button className='px-4 py-2 bg-buttons text-white hover:bg-buttonsSecond hover:text-black font-semibold text-2xl rounded-lg hover:scale-110 cursor-pointer '>Explore Jobs</button>
              </div>
              
          </div>
      </div>
    </div>
  )
}

export default Contact