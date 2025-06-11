import React from 'react'
import image1 from "../assets/image1.jpg"
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { Decreamentqty, Increamentqty, Removeitem } from '../redux/cartSlice';

function Card2({name, id, price, image, qty}) {
  let dispatch = useDispatch()
  return (
    <div className='w-full h-[120px] p-1 flex shadow-lg  justify-between'>
      <div className='w-[70%] h-full rounded-lg flex overflow-hidden'>
        {/* Image Section */}
        <div className='w-[40%] h-full'>
          <img src={image} alt="" className="w-full h-full object-cover" />
        </div>

        {/* Text and Buttons Section */}
        <div className='w-[60%] h-full flex flex-col item-center justify-center px-4 gap-2 bg-white'>
          <div className='text-xl font-semibold text-gray-700 text-center w-full'>{name}</div>

          <div className='flex items-center justify-center shadow-lg gap-2 font-semibold border-2 border-green-400 rounded-lg px-2 text-xl'>
            <button className='w-8 h-8 rounded text-green-400 hover:bg-gray-100' onClick={()=> {qty>1 ?dispatch(Decreamentqty(id)): 1}}>-</button>
            <span className='w-8 h-8 flex items-center justify-center text-green-400 bg-gray-200 font-medium'>{qty}</span>
            <button className='w-8 h-8 text-green-400 rounded hover:bg-gray-100' onClick={() => {dispatch(Increamentqty(id))}} >+</button>
          </div>
        </div>
      </div>

      <div className='flex flex-col justify-start items-end gap-5'>
      <span className='text-xl text-green-400 font-semibold'>{price}/-</span>
      <RiDeleteBin6Line className='w-[30px] h-[30px] text-red-400 cursor-pointer' onClick={()=> dispatch(Removeitem(id))}/>
      </div>
        
    </div>
  )
}

export default Card2


