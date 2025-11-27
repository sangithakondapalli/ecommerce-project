import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { currency } from "../App";
import { toast } from "react-toastify";
import { assets } from "../assets/assets"; // Assuming you have assets like a trash can icon
import { MdDelete } from "react-icons/md";
function List({ token }) {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- Data Fetching ---
  const fetchList = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${backendUrl}/api/product/list`);
      if (res.data.success) {
        setList(res.data.products);
        toast.success("Product list fetched successfully.");
      } else {
        toast.error(res.data.message || "Failed to fetch list.");
      }
    } catch (error) {
      console.log("Error fetching products:", error);
      toast.error("Network error while fetching products.");
    } finally {
      setLoading(false);
    }
  };

  // --- Product Removal ---
  const removeProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }
    try {
      const response = await axios.post(
        `${backendUrl}/api/product/remove`,
        { id },
        { headers: { token } }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList(); // Refresh the list
      } else {
        toast.error(response.data.message || "Failed to delete product.");
      }
    } catch (error) {
      console.log("Error in deleting the product:", error);
      toast.error("Network error during product deletion.");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  // --- UI Rendering ---
  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-2">
        📦 All Products List
      </h2>

      {loading ? (
        <div className="text-center py-10 text-xl text-indigo-600">Loading products...</div>
      ) : list.length === 0 ? (
        <div className="text-center py-10 text-xl text-gray-500">No products found.</div>
      ) : (
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-[1fr_4fr_2fr_2fr_1fr] font-bold text-gray-700 bg-indigo-50 border-b border-indigo-200 py-3 px-6 text-sm uppercase tracking-wider">
            <span>Image</span>
            <span>Name</span>
            <span>Category</span>
            <span>Price</span>
            <span className="text-center">Action</span>
          </div>

          {/* Product Items */}
          <div className="flex flex-col">
            {list.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-2 md:grid-cols-[1fr_4fr_2fr_2fr_1fr] items-center gap-4 py-4 px-6 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition duration-150"
              >
                {/* Image (Mobile: Row 1, Col 1 | Desktop: Col 1) */}
                <div className="col-span-1 md:col-span-1 flex justify-start">
                  <img
                    className="w-16 h-16 object-cover rounded-md border border-gray-200"
                    src={item.image[0]}
                    alt={item.name}
                  />
                </div>

                {/* Name (Mobile: Row 1, Col 2 | Desktop: Col 2) */}
                <div className="col-span-1 md:col-span-1 flex flex-col justify-start">
                  <p className="font-semibold text-gray-800 text-sm md:text-base line-clamp-2">
                    {item.name}
                  </p>
                </div>
                
                {/* Category & Price (Mobile: Row 2, Col 1 & 2 | Desktop: Col 3 & 4) */}
                <div className="col-span-1 md:col-span-1 hidden md:block text-sm text-gray-600">
                  {item.category}
                </div>
                <div className="col-span-1 md:col-span-1 text-sm font-bold text-green-600">
                  {currency}{item.price}
                </div>
                
                {/* Action (Mobile: Row 2, Col 2 | Desktop: Col 5) */}
                <div className="col-span-1 md:col-span-1 flex justify-center text-center">
                  <button
                    className="p-2 rounded-full hover:bg-red-50 transition duration-150"
                    onClick={() => removeProduct(item._id)}
                  >
                    
                    <MdDelete className="w-5 h-5 cursor-pointer text-red-500"/>
                  </button>
                </div>

                {/* Mobile-specific detail row (hidden on MD screens) */}
                <div className="md:hidden col-span-2 text-xs text-gray-500 -mt-2">
                    <span className="font-medium">Category:</span> {item.category}
                </div>

              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default List;