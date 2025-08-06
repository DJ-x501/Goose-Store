import React from 'react'
import Newsletter from './Newsletter'
import { useNavigate } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Mail, Map, Phone } from 'lucide-react';
import logo from '../../public/logo.svg';

const Footer = () => {
  const navigate = useNavigate();
  return (
    <>
    <Newsletter/>
      <div className="bg-secondary border-t-2 border-white">
        <div className="flex flex-wrap items-center sm:justify-around justify-start gap-6 px-4 py-2">

          {/* company details */}
            <div className="flex flex-col gap-2">
              <div className="text-2xl text-white font-extrabold"><img src={logo} alt='' className='w-[40px]'/></div>
              <div className="text-xl text-white font-bold">
                Something about the company that you want to add as a headline.
              </div>
              {/* button div */}
              <div>
                <button className='bg-buttons text-white font-bold px-2 py-1 rounded-md border-buttons hover:bg-secondary border-2 hover:text-buttons cursor-pointer transition duration-300' onClick={()=>navigate('/product')}>Shop Now</button>
              </div>  
            </div>            


            {/* contact info */}
            <div className="flex flex-col gap-4 justify-start">
              <div className="text-2xl text-white font-bold">Contact us</div>
              <div className="flex flex-col items-left justify-center gap-2">
                  <div className="flex items-left gap-2">
                      <Phone color='white'/>
                      <div className="text-lg text-white font-bold"> +91 9145807743</div>
                  </div>
                  <div className="flex items-left gap-2">
                      <Mail color='white'/>
                      <div className="text-lg text-white font-bold">hotmail@gmail.com</div>
                  </div>
                  <div className="flex items-left gap-2">
                      <Map color='white'/>
                      <div className="text-lg text-white font-bold">Jaipur, Rajasthan</div>
                  </div>
              </div>
               
            </div>
        </div>

          {/* line break */}
        <hr  className='h-[2px] text-white my-1'/>


    <div className="flex px-2 items-center justify-around py-1">
              <div className="flex  justify-center gap-2 items-left">
              <div className=" flex sm:text-xl text-sm text-white font-bold items-left sm:gap-2">
                <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>navigate("/")}>Home</button>
                <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>navigate("/about")}>About</button>
                <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>navigate("/product")}>Shop</button>
                <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>navigate("/Contact")}>Contact</button>
              </div>
            </div>


{/* copyright info */}
            <div className="sm:text-md text-sm text-white font-bold cursor-not-allowed">&copy; All rights reserved.</div>

{/* social media icons */}
      <div className="sm:flex hidden gap-2">
        <Facebook color='white' className='hover:scale-115 cursor-pointer'/>
        <Instagram color='white' className='hover:scale-115 cursor-pointer'/>
        <Linkedin color='white' className='hover:scale-115 cursor-pointer'/>
        <Phone color='white' className='hover:scale-115 cursor-pointer'/>
      </div>
    </div>

      </div>
      <div className="sm:hidden flex items-center justify-center gap-4 pb-1 bg-secondary">
        <Facebook color='white' className='hover:scale-115 cursor-pointer'/>
        <Instagram color='white' className='hover:scale-115 cursor-pointer'/>
        <Linkedin color='white' className='hover:scale-115 cursor-pointer'/>
        <Phone color='white' className='hover:scale-115 cursor-pointer'/>
      </div>
    </>
  )
}

export default Footer