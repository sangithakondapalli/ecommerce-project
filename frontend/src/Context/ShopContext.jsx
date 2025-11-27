import React, { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext();

export function ShopContextAPI({ children }) {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
   const [showSearch, setShowSearch] = useState(false);

  const [token, setToken] = useState("");
  const navigate = useNavigate();

  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const currency = "$";
  const delivery_fee = 10;

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) setToken(savedToken);
  }, []);

  // FETCH PRODUCTS
  const getProductsData = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/product/list`);
      if (res.data.success) setProducts(res.data.products);
      else toast.error(res.data.message);
    } catch (err) {
      toast.error(err.message);
    }
  };
  // ShopContext.jsx
const removeFromCart = async (itemId, size) => {
  if (!token) return navigate("/login");

  try {
    const res = await axios.post(
      `${backendUrl}/api/cart/remove`,
      { itemId, size },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (res.data.success) {
      // Update frontend cart state
      setCartItems(prev => {
        const updated = { ...prev };
        if (updated[itemId] && updated[itemId][size]) {
          delete updated[itemId][size];
          if (Object.keys(updated[itemId]).length === 0) delete updated[itemId];
        }
        return updated;
      });
    } else {
      toast.error(res.data.message);
    }
  } catch (err) {
    toast.error(err.message);
  }
};


  // GET USER CART
  const getUserCart = async () => {
    if (!token) return;
    try {
      const res = await axios.post(
        `${backendUrl}/api/cart/get`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) setCartItems(res.data.cartData || {});
    } catch (err) {
      toast.error(err.message);
    }
  };

  // ADD TO CART
  const addToCart = async (itemId, size) => {
    if (!token) return navigate("/login");
    try {
      const res = await axios.post(
        `${backendUrl}/api/cart/add`,
        { itemId, size },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) getUserCart();
      else toast.error(res.data.message);
    } catch (err) {
      toast.error(err.message);
    }
  };

  // UPDATE CART QTY
  const updateQuantity = async (itemId, size, quantity) => {
    if (!token) return;
    try {
      const res = await axios.post(
        `${backendUrl}/api/cart/update`,
        { itemId, size, quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) getUserCart();
      else toast.error(res.data.message);
    } catch (err) {
      toast.error(err.message);
    }
  };

  // GET USER ORDERS
  const getUserOrders = async () => {
    if (!token) return;
    try {
      const res = await axios.get(`${backendUrl}/api/order/userOrders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) setOrders(res.data.orders || []);
      else toast.error(res.data.message);
    } catch (err) {
      toast.error(err.message);
    }
  };

  // PLACE ORDER
  const placeOrder = async (orderData) => {
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    try {
      const res = await axios.post(`${backendUrl}/api/order/place`, orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        toast.success("Order placed successfully!");
        await getUserOrders(); // fetch latest orders
        navigate("/orders");
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Order failed");
    }
  };

  // CART TOTAL
  const getCartTotal = (items = null) => {
    let total = 0;

    if (items && items.length > 0) {
      for (const item of items) {
        if (item.quantity <= 0) continue;
        const product = products.find((p) => p._id === item.productId);
        if (!product) continue;
        total += Number(product.price) * Number(item.quantity);
      }
      return total;
    }

    for (const id in cartItems) {
      const product = products.find((p) => p._id === id);
      if (!product) continue;
      for (const size in cartItems[id]) {
        const qty = cartItems[id][size];
        if (qty > 0) total += Number(product.price) * qty;
      }
    }

    return total;
  };

  // CART COUNT
  const getCartCount = () => {
    let count = 0;
    for (const id in cartItems) {
      for (const size in cartItems[id]) {
        count += cartItems[id][size];
      }
    }
    return count;
  };

  useEffect(() => {
    getProductsData();
    getUserCart();
    getUserOrders();
  }, [token]);

  return (
    <ShopContext.Provider
      value={{
        products,
        cartItems,
        addToCart,
        setCartItems,
        updateQuantity,
        placeOrder,
        getCartTotal,
        getCartCount,
        token,
        setToken,
        backendUrl,
        currency,
        delivery_fee,
        navigate,
        getUserOrders,
        orders,
        setOrders,
        search,
        setSearch,
        showSearch,
        setShowSearch,
        removeFromCart
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}
