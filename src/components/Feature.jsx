import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Feature = () => {

      const apiUrl = 'https://dummyjson.com/products';

  const [data,setData] = useState([]);

  async function apiFetch(){
    const res = await axios.get(apiUrl);
    const data = res.data.products;
    setData(data);
    console.log( "data",data);
  }
  
useEffect(()=>{
  apiFetch();
},[]);

  return (
    <div className='mx-4 my-2'>
        <div className=" bg-feature px-4 py-4 rounded-lg">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-around">
                    <div className="flex flex-col gap-2 justify-center text-center">
                        <div className="text-3xl font-bold text-black">
                            BestSeller Product
                        </div>
                        <div className="text-xl text-gray-600 font-bold mx-1 sm:mx-16">{data[12]?.description}</div>
                        <div className="flex justify-center">
                            <button className='bg-buttonsSecond text-black font-bold text-xl rounded-lg hover:bg-feature px-2 py-1 border-2 border-buttonsSecond hover:text-buttonsSecond cursor-pointer hover:scale-105 transition duration-300'>Shop Now</button>
                        </div>
                    </div>
                    <div className="bg-buttonsSecond w-76 sm:w-76 rounded-lg cursor-pointer">
                        <img src={data[12]?.thumbnail} alt='img' className='hover:scale-110 transition duration-600'/>
                    </div>
            </div>
        </div>
    </div>
  )
}

export default Feature;