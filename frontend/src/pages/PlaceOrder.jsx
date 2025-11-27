import React, { useState, useContext, useEffect } from "react";
import { ShopContext } from "../Context/ShopContext";
import Title from "../components/Title";
import SelectedCartTotal from "../components/SelectedCartTotal";

const InputField = ({ name, placeholder, type = "text", value, handleChange }) => (
  <input
    type={type}
    name={name}
    placeholder={placeholder}
    value={value}
    onChange={handleChange}
    required
    className="p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 shadow-sm outline-none"
  />
);

function PlaceOrder() {
  const {
    cartItems,
    products,
    getCartTotal,
    delivery_fee,
    currency,
    backendUrl,
    setCartItems,
    getUserCart,
    navigate,
  } = useContext(ShopContext);

  const [method, setMethod] = useState("cod");
  const [selectedItems, setSelectedItems] = useState([]);
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  // PRESELECT all items on load
  useEffect(() => {
    const preselected = [];
    Object.keys(cartItems || {}).forEach((pid) => {
      Object.keys(cartItems[pid] || {}).forEach((size) => {
        const product = products.find((p) => p._id === pid);
        if (product && cartItems[pid][size] > 0) {
          preselected.push({
            productId: pid,
            size,
            quantity: cartItems[pid][size],
            price: product.price,
            name: product.name,
          });
        }
      });
    });
    setSelectedItems(preselected);
  }, [cartItems, products]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const toggleSelectItem = (productId, size, quantity) => {
    const exists = selectedItems.find(
      (item) => item.productId === productId && item.size === size
    );

    if (exists) {
      setSelectedItems(
        selectedItems.filter(
          (item) => !(item.productId === productId && item.size === size)
        )
      );
    } else {
      const product = products.find((p) => p._id === productId);
      if (!product) return;
      setSelectedItems([
        ...selectedItems,
        { productId, size, quantity, price: product.price, name: product.name },
      ]);
    }
  };

  const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};


  const handlePlaceOrder = async () => {
  if (selectedItems.length === 0) return alert("Select at least one item!");
  if (Object.values(form).some((v) => v.trim() === ""))
    return alert("Fill all delivery fields!");
   if (!isValidEmail(form.email)) return alert("Enter a valid email!");

  const totalAmount = Number(getCartTotal(selectedItems)) + Number(delivery_fee);

  const orderData = {
    items: selectedItems,
    amount: totalAmount,
    address: form,
  };

  try {
    let url =
      method === "cod"
        ? `${backendUrl}/api/order/place`
        : `${backendUrl}/api/order/stripe`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ ...orderData, paymentMethod: method }),
    });

    const data = await res.json();
    if (!data.success) return alert(data.message);

    if (method === "stripe") window.location.href = data.session_url;
    else alert("Order placed successfully!");

    // Remove ordered items from backend cart
    await Promise.all(
      selectedItems.map(({ productId, size }) =>
        fetch(`${backendUrl}/api/cart/remove`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ itemId: productId, size }),
        })
      )
    );

    // Update frontend cart
    setCartItems((prev) => {
      const updated = { ...prev };
      selectedItems.forEach(({ productId, size }) => {
        if (updated[productId] && updated[productId][size]) {
          delete updated[productId][size];
          if (Object.keys(updated[productId]).length === 0) delete updated[productId];
        }
      });
      return updated;
    });

    setSelectedItems([]);
    setForm({
      firstname: "",
      lastname: "",
      email: "",
      street: "",
      city: "",
      state: "",
      zipcode: "",
      country: "",
      phone: "",
    });

    await getUserCart();
    navigate("/orders");
  } catch (err) {
    console.log(err);
    alert("Order failed!");
  }
};

  return (
    <div className="min-h-screen py-10 px-4 bg-gray-50">
      <div className="container mx-auto">
        <form
          className="flex flex-col lg:flex-row gap-10"
          onSubmit={(e) => {
            e.preventDefault();
            handlePlaceOrder();
          }}
        >
          {/* Delivery Info */}
          <div className="w-full lg:w-2/5 flex flex-col gap-6 p-6 bg-white shadow-xl rounded-xl">
            <div className="text-xl sm:text-2xl pb-2 border-b border-gray-200">
              <Title text1="DELIVERY" text2="INFORMATION" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                name="firstname"
                placeholder="First Name"
                value={form.firstname}
                handleChange={handleChange}
              />
              <InputField
                name="lastname"
                placeholder="Last Name"
                value={form.lastname}
                handleChange={handleChange}
              />
            </div>
            <InputField
              name="email"
              placeholder="Email Address"
              type="email"
              value={form.email}
              handleChange={handleChange}
            />
            <InputField
              name="street"
              placeholder="Street Address"
              value={form.street}
              handleChange={handleChange}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                name="city"
                placeholder="City"
                value={form.city}
                handleChange={handleChange}
              />
              <InputField
                name="state"
                placeholder="State/Province"
                value={form.state}
                handleChange={handleChange}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                name="zipcode"
                placeholder="Zip Code"
                value={form.zipcode}
                handleChange={handleChange}
              />
              <InputField
                name="country"
                placeholder="Country"
                value={form.country}
                handleChange={handleChange}
              />
            </div>
            <InputField
              name="phone"
              placeholder="Phone Number"
              type="tel"
              value={form.phone}
              handleChange={handleChange}
            />
          </div>

          {/* Cart & Payment */}
          <div className="w-full lg:w-3/5 flex flex-col gap-8">
            <div className="bg-white p-6 shadow-xl rounded-xl">
              <Title text1="SELECT" text2="ITEMS TO ORDER" />
              <div className="flex flex-col gap-3 mt-4 max-h-72 overflow-y-auto pr-2">
                {Object.keys(cartItems || {}).length === 0 && (
                  <p className="text-sm text-gray-500">No items in cart.</p>
                )}
                {Object.keys(cartItems || {}).map((pid) =>
                  Object.keys(cartItems[pid] || {})
                    .filter((size) => cartItems[pid][size] > 0)
                    .map((size) => {
                      const product = products.find((p) => p._id === pid);
                      return (
                        <label
                          key={`${pid}-${size}`}
                          className="flex items-center gap-3 p-3 border rounded-lg bg-gray-50 hover:bg-indigo-50 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            onChange={() =>
                              toggleSelectItem(pid, size, cartItems[pid][size])
                            }
                            checked={selectedItems.some(
                              (item) => item.productId === pid && item.size === size
                            )}
                            className="w-5 h-5 text-indigo-600"
                          />
                          <div className="flex justify-between w-full items-center text-sm sm:text-base">
                            <span className="font-medium text-gray-800">
                              {product?.name || "Unknown"}{" "}
                              <span className="text-gray-500 ml-2">
                                (Size: {size})
                              </span>
                            </span>
                            <span className="font-semibold text-gray-900">
                              {currency}
                              {product?.price} x {cartItems[pid][size]}
                            </span>
                          </div>
                        </label>
                      );
                    })
                )}
              </div>
            </div>

            <div className="flex flex-col gap-6 p-6 bg-white shadow-xl rounded-xl">
              <SelectedCartTotal selectedItems={selectedItems} />
              <div className="pt-4 border-t border-gray-200">
                <Title text1="PAYMENT" text2="METHOD" />
                <div className="flex flex-wrap gap-4 mt-4">
                  {["stripe", "cod"].map((pm) => (
                    <button
                      key={pm}
                      type="button"
                      onClick={() => setMethod(pm)}
                      className={`px-4 py-2 text-sm font-medium rounded-full border ${
                        method === pm
                          ? "bg-indigo-600 text-white"
                          : "bg-white text-gray-700"
                      }`}
                    >
                      {pm.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="submit"
                disabled={selectedItems.length === 0}
                className="mt-4 w-full bg-indigo-600 text-white p-3 rounded-xl text-lg font-bold hover:bg-indigo-700"
              >
                PLACE ORDER NOW
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PlaceOrder;
