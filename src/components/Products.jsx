import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Loading from './Loading';

const Products = () => {

  const navigate = useNavigate();

  const apiUrl = 'https://dummyjson.com/products';

  const [data,setData] = useState([]);

  async function apiFetch(){
    const res = await axios.get(apiUrl);
    const data = res.data.products;
    setData(data);
    console.log(data);
  }
  
useEffect(()=>{
  apiFetch();
},[]);

  return (
    <div>
        <div className=" px-4 py-4 mt-4">
          <div className="flex flex-col gap-4">
              <div className=" flex justify-center text-4xl text-center font-bold text-black">
                Shop the lastest products.
                </div>
                <div className="text-xl font-bold flex text-center justify-center text-gray-500">Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus rem soluta laudantium.</div>
                <div className='flex items-right justify-end sm:mx-24 mx-8'>
                  <button className='bg-buttonsSecond px-2 py-1 cursor-pointer font-bold rounded-md text-xl' onClick={()=>navigate('/product')}>View All</button>
                </div>
              

              {data[0]?.images[0]? <div className="flex items-center justify-center sm:gap-8 gap-4 flex-wrap max-h-auto">
                              {data?.slice(0,6).map((product,index)=>{
                                return (
                                  <div className="flex  bg-gray-200 shadow-md shadow-gray-600 p-2 flex-col sm:max-w-50 w-72 justify-center items-center gap-2 rounded-lg" key={index}>
                                      <div className="sm:w-46 w-68 bg-white rounded-lg cursor-pointer" onClick={()=>navigate('/product')}>
                                        <img src={product?.thumbnail} alt='img'  className='sm:w-46 w-76 hover:scale-110 transition duration-300'/>
                                      </div>
                                      <div className="sm:text-2xl text-md font-bold truncate max-w-full" title={product.title}>{product.title}</div>
                                      <div className="flex flex-col w-full gap-1">
                                        <button className="bg-buttonsSecond px-2 py-1 font-bold rounded-lg cursor-pointer text-sm sm:text-lg">{`Buy ${product?.price}`}</button>
                                        <button className='bg-buttons px-2 py-1 font-bold text-white rounded-lg cursor-pointer text-sm sm:text-lg'>Add to Cart</button>
                                      </div>
              
                                  </div>  
                                )
                              })}
                            </div>:<Loading size={48} color='#FACC15'/>}
          </div>

        </div>
    </div>
  )
}

export default Products;