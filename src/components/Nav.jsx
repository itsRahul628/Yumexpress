import React, { useContext } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { RiShoppingBag4Line } from "react-icons/ri";
import { dataContext } from '../context/UserContext';
import { useEffect } from 'react';
import { food_items } from '../assets/food';
import { useSelector } from 'react-redux';


function Nav() {
  
  let {input, setInput,cat, setCat, showCart, setShowCart } = useContext(dataContext)

   useEffect(() => {
      let newlist = food_items.filter((item) => item.food_name.includes(input)|| item.food_name.toLowerCase().includes(input))
      setCat(newlist)
    },[input])
      let items = useSelector(state=> state.cart)

  return (
    <div className=' w-full h-[70px] flex justify-between items-center px-5 md:px-8'>
        <div className='w-[50px] h-[50px] bg-white rounded-md flex justify-center items-center shadow-xl'>
            <MdFastfood className='w-[30px] h-[30px] text-green-500'/>
        </div>

        <form className='w-[45%] h-[80%] bg-white flex items-center rounded-md px-5 gap-20 shadow-md md:w-[70%]'
        onSubmit={(e) => e.preventDefault()}>
            <IoMdSearch className=' w-[25px] h-[25px] text-green-500 '/>
            <input type="text" placeholder='search here...'  className='w-[100%] outline-none text-[15px] md:text-[20px]'
             onChange={(e) => setInput(e.target.value)} value={input}/>
        </form>

        <div className='w-[50px] h-[50px] bg-white rounded-md flex justify-center items-center shadow-xl relative cursor-pointer' onClick={() => setShowCart(true)}>
            <span className='absolute text-green-400 top-0 right-1 font-bold text-[14px]'>{items.length}</span>
            <RiShoppingBag4Line className='w-[30px] h-[30px] text-green-500'/>
        </div>
    </div>
  )
}

export default Nav