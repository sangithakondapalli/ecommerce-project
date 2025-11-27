import React, { useState, useEffect, useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";

function Cart() {
  const [cartData, setCartData] = useState([]);
  const { cartItems, products, currency, updateQuantity, navigate } =
    useContext(ShopContext);

  useEffect(() => {
    const tempData = [];
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            Quantity: cartItems[items][item],
          });
        }
      }
    }
    setCartData(tempData);
  }, [cartItems]);

  const cartIsEmpty = cartData.length === 0;

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="container mx-auto">
        {/* Title Section */}
        <div className="mb-8">
          <Title text1={"YOUR"} text2={"SHOPPING CART"} />
        </div>

        {cartIsEmpty ? (
          <div className="text-center py-20 bg-white rounded-lg shadow-lg">
            <p className="text-xl text-gray-600 mb-4">Your cart is empty.</p>
            <button
              onClick={() => navigate("/")}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 shadow-md"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* LEFT - Cart Items List */}
            <div className="flex flex-col w-full lg:w-2/3 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              {/* Table Header (Desktop Only) */}
              <div className="hidden sm:grid grid-cols-5 font-semibold text-gray-600 border-b pb-3 mb-4 text-sm uppercase">
                <p className="col-span-2">Product</p>
                <p className="text-center">Price</p>
                <p className="text-center">Quantity</p>
                <p className="text-right">Subtotal</p>
              </div>

              {/* Cart Items Mapping */}
              {cartData.map((item, index) => {
                const data = products.find((product) => product._id === item._id);

                if (!data) {
                  return null;
                }
                
                const subtotal = (data.price * item.Quantity).toFixed(2);

                return (
                  <div
                    key={index}
                    // Responsive Grid Layout
                    className="grid grid-cols-5 gap-4 items-center py-4 border-b border-gray-100 last:border-b-0"
                  >
                    {/* 1. Product Info & Image (Col 1-2) */}
                    <div className="col-span-3 sm:col-span-2 flex items-start gap-4">
                      <img
                        src={Array.isArray(data.image) ? data.image[0] : data.image}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md border"
                        alt={data.name}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900 line-clamp-2">{data.name}</p>
                        <p className="text-xs font-medium text-gray-500 mt-1">
                          Size: <span className="font-semibold">{item.size}</span>
                        </p>
                        <button
                           className="sm:hidden text-red-500 text-xs mt-1 hover:text-red-700"
                           onClick={() => updateQuantity(item._id, item.size, 0)}
                        >
                            Remove
                        </button>
                      </div>
                    </div>

                    {/* 2. Price (Col 3) */}
                    <div className="hidden sm:block text-center font-medium text-gray-700">
                      {currency}{data.price}
                    </div>

                    {/* 3. Quantity Input (Col 4) */}
                    <div className="col-span-1 text-center">
                      <input
                        className="w-full max-w-20 border border-gray-300 rounded-lg text-center p-1 text-sm focus:border-indigo-500 outline-none"
                        type="number"
                        min={1}
                        value={item.Quantity} // Use value for controlled input
                        onChange={(e) => {
                          const newQuantity = Number(e.target.value);
                          if (newQuantity >= 1) {
                            updateQuantity(item._id, item.size, newQuantity);
                          }
                        }}
                      />
                    </div>

                    {/* 4. Subtotal & Delete (Col 5) */}
                    <div className="col-span-1 flex flex-col items-end sm:flex-row sm:justify-end sm:items-center gap-3">
                        {/* Subtotal */}
                        <p className="text-sm font-bold text-gray-900 sm:text-base">
                            {currency}{subtotal}
                        </p>

                        {/* Delete Icon (Desktop/Large Mobile) */}
                        <img
                            className="hidden sm:block w-5 cursor-pointer text-gray-400 hover:text-red-500 transition duration-150"
                            onClick={() => updateQuantity(item._id, item.size, 0)}
                            src={assets.bin_icon} // Assuming bin_icon is a visual asset for deletion
                            alt="Delete"
                        />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT - Cart Total & Checkout */}
            <div className="w-full lg:w-1/3 flex flex-col gap-6">
              {/* CartTotal Component */}
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <CartTotal />
              </div>
              
              {/* Checkout Button */}
              <button
                className="w-full bg-gray-800 text-white py-3 rounded-xl text-lg font-semibold uppercase tracking-wider hover:bg-indigo-700 transition duration-200 shadow-xl shadow-indigo-300"
                onClick={() => navigate("./place-order")}
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;