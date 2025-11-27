import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App.jsx";
import { assets } from "../assets/assets"; // Assuming you have assets like a dropdown icon
import { IoMdArrowDropdown } from "react-icons/io";

// Utility function to get status styling
const getStatusClasses = (status) => {
  switch (status?.toLowerCase()) {
    case "processing":
      return "text-yellow-600 bg-yellow-100 border-yellow-600";
    case "shipped":
      return "text-indigo-600 bg-indigo-100 border-indigo-600";
    case "delivered":
      return "text-green-600 bg-green-100 border-green-600";
    case "canceled":
      return "text-red-600 bg-red-100 border-red-600";
    default:
      return "text-gray-600 bg-gray-100 border-gray-600";
  }
};


function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // NOTE: You would typically have a separate API endpoint/function for updating the status
  // const updateStatus = async (orderId, newStatus) => { ... }
  const handleStatusChange = async (orderId, newStatus) => {
  try {
    const token = localStorage.getItem("token");

    await axios.put(
  `${backendUrl}/api/order/update/${orderId}`,
  { orderId: orderId, status: newStatus },   // FIXED
  { headers: { Authorization: `Bearer ${token}` } }
);


    // Optimistic UI update
    setOrders(prev =>
      prev.map(o =>
        o._id === orderId ? { ...o, status: newStatus } : o
      )
    );
  } catch (err) {
    console.log("Status update failed", err);
  }
};

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem("token"); // get stored token
        const { data } = await axios.get(`${backendUrl}/api/order/list`, {
          headers: {
            Authorization: `Bearer ${token}`, // required for adminAuth middleware
          },
        });
        
        if (data.success) {
          // Add a default 'isExpanded' state for the card view
          const initialOrders = data.orders.map(order => ({
             ...order,
             isExpanded: false
          }));
          setOrders(initialOrders);
        } else {
          setError("Failed to fetch orders.");
        }
      } catch (err) {
        console.error("Error fetching orders:", err.response?.data || err.message);
        setError("Error fetching orders. Please check the network connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
    
  }, []);
  
  // Toggle visibility of item details in the card view
  const toggleExpand = (orderId) => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        order._id === orderId 
        ? { ...order, isExpanded: !order.isExpanded } 
        : order
      )
    );
  };
  
  // Placeholder function for status update (to be implemented via API call)
 

  if (loading) return <div className="p-10 text-center text-xl text-gray-500">Loading orders...</div>;
  if (error) return <div className="p-10 text-center text-xl text-red-500">Error: {error}</div>;
  if (orders.length === 0) return <div className="p-10 text-center text-xl text-gray-500">No orders found.</div>;

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 border-b pb-2">📦 Order Management</h1>

      <div className="flex flex-col gap-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-xl shadow-lg border border-gray-100 transition duration-200 hover:shadow-xl"
          >
            {/* Order Summary Header */}
            <div 
                className="p-5 grid grid-cols-2 md:grid-cols-5 gap-4 items-center cursor-pointer"
                onClick={() => toggleExpand(order._id)}
            >
              {/* Col 1: ID & Date */}
              <div className="flex flex-col">
                <p className="text-xs font-semibold text-gray-500">Order ID:</p>
                <p className="text-sm font-medium text-gray-800 truncate">{order._id.substring(0, 10)}...</p>
              </div>
              
              {/* Col 2: Customer */}
              <div className="flex flex-col">
                <p className="text-xs font-semibold text-gray-500">Customer:</p>
                <p className="text-sm font-medium text-indigo-600 truncate">{order.userId.email}</p>
              </div>

              {/* Col 3: Amount */}
              <div className="hidden md:flex flex-col">
                <p className="text-xs font-semibold text-gray-500">Amount:</p>
                <p className="text-lg font-bold text-green-600">₹{order.amount}</p>
              </div>

              {/* Col 4: Status (Dropdown) */}
              <div className="flex flex-col relative">
                <p className="text-xs font-semibold text-gray-500 mb-1">Status:</p>
                <select
                  className={`py-1 px-3 text-sm font-semibold rounded-full border-2 ${getStatusClasses(order.status)} appearance-none cursor-pointer`}
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  // Prevent the parent div's click event (toggleExpand) from firing when clicking the select
                  onClick={(e) => e.stopPropagation()} 
                >
                 {[
  { v: "processing", l: "Processing" },
  { v: "shipped", l: "Shipped" },
  { v: "delivered", l: "Delivered" },
  { v: "canceled", l: "Canceled" },
].map(s => (
  <option key={s.v} value={s.v}>{s.l}</option>
))}

                </select>
              </div>
              
              {/* Col 5: Toggle Icon */}
              <div className="hidden md:flex justify-end">
                {/* <img 
                    src={assets.dropdown_icon} // Replace with your actual dropdown icon
                    alt="Toggle" 
                    className={`w-5 h-5 transition-transform duration-300 ${order.isExpanded ? 'rotate-180' : 'rotate-0'}`}
                /> */}
                <IoMdArrowDropdown className={`w-5 h-5 transition-transform duration-300 ${order.isExpanded ? 'rotate-180' : 'rotate-0'}`}/>

              </div>
            </div>

            {/* Order Details (Expandable Content) */}
            {order.isExpanded && (
              <div className="p-5 border-t border-gray-200 bg-gray-50">
                
                {/* Items List */}
                <h3 className="text-md font-semibold text-gray-700 mb-3">Ordered Items ({order.items.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {order.items.map((item) => (
                    <div 
                      key={item._id} 
                      className="flex gap-4 items-center bg-white p-3 rounded-lg border border-gray-100 shadow-sm"
                    >
                      <img
                        src={item.productId.image?.[0] || "/no-image.png"}
                        alt={item.productId.name}
                        className="w-14 h-14 object-cover rounded-m shrink-0"
                      />
                      <div className="text-sm">
                        <p className="font-semibold text-gray-800">{item.productId.name}</p>
                        <p className="text-gray-600">
                          Size: {item.size} | Qty: {item.quantity} | Price: ₹{item.productId.price}
                        </p>
                         
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Shipping Address */}
                <div className="mt-5 pt-4 border-t border-gray-200">
                    <h3 className="text-md font-semibold text-gray-700 mb-3">Shipping Address</h3>
                    <div className="text-sm text-gray-600 leading-relaxed">
                        <p>{order.address.firstname} {order.address.lastname}</p>
                        <p>{order.address.street}, {order.address.city}</p>
                        <p>{order.address.state}, {order.address.zipcode} - {order.address.country}</p>
                        <p>Phone: {order.address.phone}</p>
                        <p>Order Id:{order._id}</p>
                        <p>Payment :{order.paymentMethod}</p>
                        <p className="text-sm text-gray-600">
  {order.date 
    ? new Date(order.date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }) 
    : "N/A"}
</p>

                    </div>
                </div>

              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminOrders;