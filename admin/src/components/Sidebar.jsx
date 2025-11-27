// import React from 'react';
// import { NavLink } from 'react-router-dom';
// import { assets } from '../assets/assets';

// const navLinks = [
//     { to: "/add", icon: assets.add_icon, label: "Add Items" },
//     { to: "/list", icon: assets.order_icon, label: "List Items" }, 
//     { to: "/order", icon: assets.order_icon, label: "Orders" }, 
// ];

// function Sidebar() {
//     return (
//         // ✅ CRITICAL CLASSES: fixed top-0 left-0 z-10
//         <div className='fixed top-0 left-0 z-10 w-20 md:w-[18%] min-h-screen border-r border-gray-200 bg-white shadow-xl transition-all duration-300'>
//             <div className='flex flex-col gap-1 py-6 px-3'>
                
//                 {/* Logo Space */}
//                 <div className='h-12 flex items-center justify-center md:justify-start mb-4'>
//                     <span className='hidden md:block text-2xl font-bold text-indigo-700'>Admin Panel</span>
//                     <span className='md:hidden text-xl font-bold text-indigo-700'>AD</span>
//                 </div>
                
//                 {navLinks.map((link) => (
//                     <NavLink 
//                         key={link.to}
//                         to={link.to} 
//                         className={({ isActive }) => 
//                             `flex items-center justify-center md:justify-start gap-4 p-3 rounded-xl text-sm font-medium transition-all duration-200 
//                             ${isActive 
//                                 ? 'bg-indigo-100 text-indigo-700 font-semibold shadow-md' 
//                                 : 'text-gray-600 hover:bg-gray-100' 
//                             }`
//                         }
//                     >
//                         <img 
//                             src={link.icon} 
//                             alt={`${link.label} icon`} 
//                             className='w-6 h-6 object-contain'
//                         />
//                         <p className='hidden md:block whitespace-nowrap'>{link.label}</p>
//                     </NavLink>
//                 ))}
//             </div>
//         </div>
//     )
// }

// export default Sidebar;
import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const navLinks = [
    { to: "/add", icon: assets.add_icon, label: "Add Items" },
    { to: "/list", icon: assets.order_icon, label: "List Items" },
    { to: "/order", icon: assets.order_icon, label: "Orders" },
];

function Sidebar() {
    const [open, setOpen] = useState(false);

    // Close sidebar on window resize (if going from mobile to desktop)
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) setOpen(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <>
            {/* 🔹 MOBILE HAMBURGER BUTTON */}
            <button
                className="md:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-2 rounded-lg shadow-lg"
                onClick={() => setOpen(true)}
            >
                ☰
            </button>

            {/* 🔹 DARK OVERLAY WHEN SIDEBAR IS OPEN */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 md:hidden"
                    onClick={() => setOpen(false)}
                ></div>
            )}

            {/* 🔹 SIDEBAR */}
            <div
                className={`
                    fixed top-0 left-0 z-50 
                    w-64 md:w-[18%] min-h-screen 
                    bg-white shadow-xl border-r border-gray-200 
                    transition-transform duration-300 
                    ${open ? "translate-x-0" : "-translate-x-full"}
                    md:translate-x-0
                `}
            >
                <div className="flex flex-col gap-1 py-6 px-4">

                    {/* Logo */}
                    <div className="h-12 flex items-center justify-start mb-6">
                        <span className="text-2xl font-bold text-indigo-700">Admin Panel</span>
                    </div>

                    {/* Links */}
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            onClick={() => setOpen(false)} // Close on mobile
                            className={({ isActive }) =>
                                `flex items-center gap-4 p-3 rounded-lg text-sm font-medium transition-all duration-200 
                                ${isActive
                                    ? "bg-indigo-100 text-indigo-700 font-semibold shadow-md"
                                    : "text-gray-600 hover:bg-gray-100"
                                }`
                            }
                        >
                            <img src={link.icon} alt="" className="w-6 h-6" />
                            <p>{link.label}</p>
                        </NavLink>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Sidebar;
