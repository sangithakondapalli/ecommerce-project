import React from "react";
import { assets } from "../assets/assets";
import { toast,ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Navbar({ setToken }) {
  const handleLogout = () => { localStorage.removeItem("token");
 setToken("");
toast.success("LogOut successfully!"); };
 return (
// Ensure py-3 for better visual space
<div className="flex items-center py-3 px-4 justify-between bg-white border-b border-gray-100 shadow-md">
{/* Logo size adjusted for better visibility */}
 <img src={assets.logo} className="w-24 md:w-36" alt="logo" />
 <button
onClick={handleLogout}
// Use the primary Indigo color for the action button
className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 sm:px-7 sm:py-2.5 rounded-lg text-sm font-medium transition"
>
 LogOut
</button>
 </div>
);
}

export default Navbar;
// <ToastContainer /> should be placed in your App.jsx