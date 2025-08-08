import { BaggageClaimIcon, BottleWine, Shirt, SmilePlus } from 'lucide-react'
import React from 'react';
import aboutImg from '../assets/background.jpg';

const About = () => {
  return (
    <>
      <div className="flex sm:text-3xl text-6xl  font-bold text-gray-400 items-center justify-center mt-4">
          About Us 
      </div>
      <div className="flex items-center justify-center my-4 gap-2">
        <Shirt fill='#8B5CF6' size={68} color='black'/>
        <BottleWine fill='#FACC15' color='black' size={68}/>
        <BaggageClaimIcon fill='#84CC16' color='black' size={68}/>
        <SmilePlus fill='#F472B6' color='black' size={68}/>
      </div>


      {/* about section design */}

      <div className="bg-buttons sm:mx-8 sm:my-4 rounded-lg">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">

            {/* image section */}
              <div className="sm:w-196 h-auto">
                <img src={aboutImg} alt='img'/>
              </div>

              {/* text area */}
              <div className="flex flex-col gap-4 px-2 text-center sm:text-left mb-2 sm:mb-0">
                <div className="text-xl font-semibold text-white ">
                  Goose was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes.
                </div>
                <div className="text-xl font-semibold text-white">
                  Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers.
                </div>
                <div className="text-xl font-extrabold text-white">
                  Our Mission
                </div>
                <div className="text-xl font-semibold text-white">
                  Our mission at Goose is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.
                </div>
              </div>
          </div>
      </div>



      {/* some feature area */}

      <div className='px-2 py-4 sm:px-8 sm:py-12'>
        <div className="text-3xl font-bold text-gray-600 mb-8">Why Choose us </div>
        <div className="flex flex-col sm:flex-row items-center justify-center text-white">
            <div className="flex flex-col bg-feature  p-8 gap-4">
                  <div className="text-2xl font-bold">
                    Quality Assurance:
                  </div>
                  <div className="text-xl font-semibold">
                    We meticulously select and vet each product to ensure it meets our stringent quality standards.
                  </div>
            </div>
            <div className="flex flex-col bg-buttonsSecond  p-8 gap-4">
                  <div className="text-2xl font-bold">
                    Convenience:
                  </div>
                  <div className="text-xl font-semibold">
                    With our user-friendly interface and hassle-free ordering process, shopping has never been easier.
                  </div>
            </div>
            <div className="flex flex-col bg-secondary  p-8 gap-4">
                  <div className="text-2xl font-bold">
                    Exceptional Customer Service:
                  </div>
                  <div className="text-xl font-semibold">
                    Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.
                  </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default About