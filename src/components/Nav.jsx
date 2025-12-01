

import React, { useContext, useEffect, useCallback } from "react";
import { MdFastfood } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { RiShoppingBag4Line } from "react-icons/ri";
import { useSelector } from "react-redux";
import { dataContext } from "../context/UserContext";
import { food_items } from "../assets/food";

function Nav() {
  const { input, setInput, setCat, setShowCart } = useContext(dataContext);
  const items = useSelector((state) => state.cart);

  // Normalize search + filter once
  useEffect(() => {
    const query = input.trim().toLowerCase();

    const filtered = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(query)
    );

    setCat(filtered);
  }, [input, setCat]);

  // Handle input
  const handleInputChange = useCallback((e) => {
    setInput(e.target.value);
  }, [setInput]);

  return (
    <div className="w-full h-[70px] flex justify-between items-center px-5 md:px-8">
      
      {/* Logo */}
      <div className="w-[50px] h-[50px] bg-white rounded-md flex justify-center items-center shadow-xl">
        <MdFastfood className="w-[30px] h-[30px] text-green-500" />
      </div>

      {/* Search Bar */}
      <form
        className="flex items-center bg-white w-[60%] md:w-[70%] h-[80%] rounded-md px-5 gap-4 shadow-md"
        onSubmit={(e) => e.preventDefault()}
      >
        <IoMdSearch className="w-[25px] h-[25px] text-green-500" />
        <input
          type="text"
          placeholder="Search here..."
          className="w-full outline-none text-[15px] md:text-[18px]"
          value={input}
          onChange={handleInputChange}
        />
      </form>

      {/* Cart Icon */}
      <div
        className="w-[50px] h-[50px] bg-white rounded-md flex justify-center items-center shadow-xl relative cursor-pointer"
        onClick={() => setShowCart(true)}
      >
        <span className="absolute text-green-500 font-bold text-[14px] top-1 right-1">
          {items.length}
        </span>
        <RiShoppingBag4Line className="w-[30px] h-[30px] text-green-500" />
      </div>
    </div>
  );
}

export default Nav;
