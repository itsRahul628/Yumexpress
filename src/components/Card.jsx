import React from "react";
import image1 from "../assets/image1.jpg";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { AddItem } from "../redux/cartSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

function Card({ name, image, id, price, type }) {
  let dispatch = useDispatch();
  return (
    <div
      className="w-[240px] h-[300px] bg-white p-3 rounded-lg flex
    flex-col  gap-3 shadow-lg hover:border-2 border-green-400"
    >
      <div className="w-[100%] h-[70%] overflow-hidden rounded-lg">
        <img src={image} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="text-xl font-semibold">{name}</div>

      <div className="w-[100%] flex justify-between items-center text-green-600 ">
        <div className="font-semibold">{price}</div>
        <div className="font-semibold flex justify-between items-center gap-2">
          {" "}
          {type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}{" "}
          <span>{type}</span>
        </div>
      </div>
      <button
        className="font-semibold bg-green-400 rounded-xl p-2 text-white hover:bg-green-300 cursor-pointer"
        onClick={() => {
          dispatch(AddItem({ id, name, price, qty: 1, image }));
          toast.success("Item added", {
            autoClose: 800, // Toast disappears in 0.8 seconds
            hideProgressBar: true, // Removes progress bar
            closeOnClick: true,
            pauseOnHover: false,
            draggable: false,
            style: {
              background: "#22c55e", // Tailwind green-500
              color: "white",
              fontWeight: "600",
              borderRadius: "12px",
            },
          });
        }}
      >
        {" "}
        Add to dish
      </button>
    </div>
  );
}

export default Card;
