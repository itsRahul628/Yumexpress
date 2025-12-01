import React, { useContext } from "react";
import Nav from "../components/Nav";
import categories from "../Category";
import Card from "../components/Card";
import { dataContext } from "../context/UserContext";
import { RxCross2 } from "react-icons/rx";
import Card2 from "../components/Card2";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { clearCart } from "../redux/cartSlice";


function Home() {
  const dispatch = useDispatch();
  const { cat, setCat, input, showCart, setShowCart } = useContext(dataContext);

  // Filter function when category clicked
  function filter(category) {
    if (category === "All") {
      setCat(food_items);
    } else {
      const filtered = food_items.filter(
        (item) => item.food_category === category
      );
      setCat(filtered);
    }
  }

  let items = useSelector((state) => state.cart);

  let subtotal = items.reduce(
    (total, item) => total + item.qty * item.price,
    0
  );
  let deliveryFee = 20;
  let taxes = (subtotal * 0.5) / 100;
  let total = subtotal + deliveryFee + taxes;

  return (
    <div className="bg-slate-200 w-full min-h-screen ">
      <Nav />

      {/* Show categories only if input is empty */}
      {!input ? (
        <div className="flex flex-wrap justify-center items-center gap-4 w-full pt-4">
          {categories.map((item) => (
            <div
              key={item.name}
              className="w-[120px] h-[140px] bg-white flex flex-col gap-6 p-5 mt-5 justify-center items-center text-[16px] 
              font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-green-200 cursor-pointer transition-all duration-200"
              onClick={() => filter(item.name)}
            >
              {item.image}
              {item.name}
            </div>
          ))}
        </div>
      ) : null}

      {/* Always show food items from cat */}
      <div className="w-full pt-10 flex flex-wrap justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-[1200px] w-full">
          {cat.length > 1 ? (
            cat.map((item) => (
              <Card
                key={item.id}
                name={item.food_name}
                image={item.food_image}
                price={item.price}
                id={item.id}
                type={item.food_type}
              />
            ))
          ) : (
            <div className=" text-green-500 text-center text-2xl font-semibold pt-5">
              {" "}
              No dish found{" "}
            </div>
          )}
        </div>
      </div>

      <div
        className={`w-full md:w-[30vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-4 transition-all duration-500 flex flex-col items-center overflow-auto ${
          showCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="w-full flex justify-between items-center  ">
          <span className="text-green-400 text-[18px] font-semibold ">
            order item
          </span>
          <RxCross2
            className="text-green-400 text-[18px] font-semibold w-[20px] h-[20px] cursor-pointer hover:text-gray-600"
            onClick={() => setShowCart(false)}
          />
        </header>

        {items.length > 0 ? (
          <>
            <div className="w-full mt-8 flex flex-col gap-10 ">
              {items.map((item) => (
                <Card2
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>

            <div className="w-full border-t-2 border-b-2 border-gray-600 mt-7 ">
              <div className="w-full flex justify-between items-center mt-2">
                <span className="text-lg text-gray-600 font-semibold">
                  subtotal
                </span>
                <span className="text-green-400 font-semibold">
                  Rs {subtotal}/-
                </span>
              </div>

              <div className="w-full flex justify-between items-center mt-2">
                <span className="text-lg text-gray-600 font-semibold">
                  deliveryFee
                </span>
                <span className="text-green-400 font-semibold">
                  Rs {deliveryFee}/-
                </span>
              </div>

              <div className="w-full flex justify-between items-center mt-1">
                <span className="text-lg text-gray-600 font-semibold">
                  taxes
                </span>
                <span className="text-green-400 font-semibold">
                  Rs {taxes}/-
                </span>
              </div>
            </div>

            <div className="w-full flex justify-between items-center ">
              <span className="text-lg text-gray-600 font-semibold p-6 ">
                Total
              </span>
              <span className="text-green-400 font-semibold">Rs {total}/-</span>
            </div>

            <button
              className="w-[80%] bg-green-400 font-semibold rounded-lg p-3 transition-all duration-150 hover:bg-green-300"
              onClick={() => {
                toast.success("Order placed.", {
                  autoClose: 700,
                  hideProgressBar: true,
                  pauseOnHover: false,
                  style: {
                    background: "#22c55e",
                    color: "white",
                    fontWeight: "600",
                  },
                });
                dispatch(clearCart()); // <-- NOW WORKS
                setShowCart(false); // <-- Optional: closes cart drawer
              }}
            >
              Place Order
            </button>
          </>
        ) : (
          <div className="text-green-400 text-center mt-10 p-4 font-semibold">
            {" "}
            Empty Cart...
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
