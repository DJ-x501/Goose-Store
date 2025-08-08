import { Badge, LucideMenu, Menu, MenuIcon, ShoppingBag, ShoppingBasket, User, User2 } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../../public/logo.svg';


const Header = () => {

    const [menu , setMenu] = useState(false);
    const navigate= useNavigate();

    function handleMenu(e){
        setMenu(!menu);
        navigate(e);
    }
    
  return (
   <>
        <nav className='bg-secondary'>

            <div className="flex items-center justify-between w-full py-2 px-4">

                <div className="text-3xl lazy-container transition text-white font-extrabold hover:scale-110  duration-300 cursor-pointer">
                    <img src={logo} alt='' className='w-[40px]'/>
                </div>

                {/* for desktop */}
                <div className="hidden sm:block">
                    <div className="flex px-8 gap-4">
                    <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>navigate("/")}>Home</button>
                    <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>navigate("/about")}>About</button>
                    <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>navigate("/product")}>Shop</button>
                    <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>navigate("/contact")}>Contact</button>
                    <User2 color='white' fill='white' className='cursor-pointer hover:scale-110 transition duration-300'/>
                    <ShoppingBasket color='white' className='cursor-pointer hover:scale-110 transition duration-300'/>
                    </div>
                   
                </div>
                <div className="sm:hidden flex  bg-white rounded-lg p-1">
                                <LucideMenu color='purple' onClick={()=>setMenu(!menu)} className='font-bold'/>
                        </div>
         </div>

         {/* mobile users */}
            
                    <div className="flex sm:hidden animate-slideDown">
                        
                    {menu?<div className="flex flex-col bg-gray-600 rounded-lg  px-8 gap-4 py-2 items-center w-full animate-slideDown">
                    <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>handleMenu("/")}>Home</button>
                    <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>handleMenu("/about")}>About</button>
                    <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>handleMenu("/product")}>Shop</button>
                    <button className='text-white font-bold hover:bg-white hover:text-secondary rounded-lg p-1 hover: transition duration-300 hover:scale-105 cursor-pointer' onClick={()=>handleMenu("/contact")}>Contact</button>
                    <div className="flex gap-4">
                        <User2 color='white' fill='white' className='cursor-pointer'/>
                        <ShoppingBasket color='white' className='cursor-pointer'/>
                    </div>
                    
                    </div>:<></>}
                   
                </div>

        </nav>
   
   </>
        
        
  )
}

export default Header