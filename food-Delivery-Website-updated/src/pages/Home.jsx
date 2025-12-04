import React, { useContext, useState } from "react";
import Nav from "../components/Nav";
import Categories from "../Category";
import Card from "../components/Card";
import { food_items } from "../food";
import { dataContext } from "../context/UserContext";
import { RxCross2 } from "react-icons/rx";
import Card2 from "../components/Card2";
import { toast } from "react-toastify";
import Footer from "../components/Footer";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";

function Home() {
  const { cate, setCate, input, showCart, setShowCart } =
    useContext(dataContext);
  const dispatch = useDispatch();

  function filter(category) {
    if (category === "All") {
      setCate(food_items);
    } else {
      const newList = food_items.filter(
        (item) => item.food_category === category
      );
      setCate(newList);
    }
  }

  const items = useSelector((state) => state.cart);

  const subtotal = items.reduce(
    (total, item) => total + item.qty * item.price,
    0
  );
  const deliveryFee = 20;
  const taxes = (subtotal * 0.5) / 100;
  const total = Math.floor(subtotal + deliveryFee + taxes);

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [nearbyPlace, setNearbyPlace] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");

  const handlePlaceOrderClick = () => {
    setDeliveryAddress("");
    setNearbyPlace("");
    setCity("");
    setPincode("");
    setShowAddressModal(true);
  };

  const confirmOrder = () => {
    if (deliveryAddress.trim() === "") {
      toast.error("Please enter delivery address");
      return;
    }
    if (nearbyPlace.trim() === "") {
      toast.error("Please nearby place");
      return;
    }
    if (city.trim() === "") {
      toast.error("Please enter city name");
      return;
    }
    if (pincode.trim() === "") {
      toast.error("Please enter your pincode");
      return;
    }
    setShowAddressModal(false);
    setShowCart(false);
    dispatch(clearCart());
    toast.success("Order placed successfully!");
  };

  return (
    <div className="bg-slate-200 w-full min-h-screen">
      <Nav />

      {!input ? (
        <div className="flex flex-wrap justify-center items-center gap-5 w-full">
          {Categories.map((item) => (
            <div
              key={item.name}
              className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-green-200 cursor-pointer transition-all duration-200"
              onClick={() => filter(item.name)}
            >
              {item.icon}
              {item.name}
            </div>
          ))}
        </div>
      ) : null}

      <div className="w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8">
        {cate.length > 1 ? (
          cate.map((item) => (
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
          <div className="text-center text-2xl text-green-500 font-semibold pt-5">
            no dish Found
          </div>
        )}
      </div>

      <div
        className={`w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto ${
          showCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="w-full flex justify-between items-center">
          <span className="text-green-400 text-[18px] font-semibold">
            Order items
          </span>
          <RxCross2
            className="w-[30px] h-[30px] text-green-400 cursor-pointer hover:text-gray-600"
            onClick={() => setShowCart(false)}
          />
        </header>

        {items.length > 0 ? (
          <>
            <div className="w-full mt-9 flex flex-col gap-8">
              {items.map((item) => (
                <Card2
                  key={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>

            <div className="w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8">
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold">
                  Subtotal
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {subtotal}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold">
                  Delivery Fee
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {deliveryFee}/-
                </span>
              </div>
              <div className="w-full flex justify-between items-center">
                <span className="text-lg text-gray-600 font-semibold">
                  Taxes
                </span>
                <span className="text-green-400 font-semibold text-lg">
                  Rs {taxes}/-
                </span>
              </div>
            </div>

            <div className="w-full flex justify-between items-center p-9">
              <span className="text-2xl text-gray-600 font-semibold">
                Total
              </span>
              <span className="text-green-400 font-semibold text-2xl">
                Rs {total}/-
              </span>
            </div>
            <button
              className="w-[80%] p-3 rounded-lg bg-green-500 text-white hover:bg-green-400 transition-all"
              onClick={handlePlaceOrderClick}
            >
              Place Order
            </button>
          </>
        ) : (
          <div className="text-center text-2xl text-green-500 font-semibold pt-5">
            Empty Cart
          </div>
        )}
      </div>

      {showAddressModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-[90%] max-w-md p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Delivery Address
            </h2>
            <textarea
              rows="2"
              className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Enter your delivery address here"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
            />
            <textarea
              rows="2"
              className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Enter your nearby place"
              value={nearbyPlace}
              onChange={(e) => setNearbyPlace(e.target.value)}
            />
            <textarea
              rows="1"
              className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Enter your city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <input
              type="text"
              inputMode="numeric"
              pattern="\d*"
              maxLength={6}
              className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Enter your pincode"
              value={pincode}
              onChange={(e) => {
                const onlyDigits = e.target.value.replace(/\D/g, "");
                setPincode(onlyDigits);
              }}
            />

            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => setShowAddressModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-400"
                onClick={confirmOrder}
              >
                Confirm &amp; Place Order
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Home;
