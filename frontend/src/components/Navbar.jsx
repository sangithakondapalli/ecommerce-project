// import React, { useState, useContext } from "react";
// import { assets } from "../assets/assets";
// import { NavLink, Link, useNavigate } from "react-router-dom";
// import { ShopContext } from "../Context/ShopContext";

// function Navbar() {
//   const { token, setToken, setShowSearch, getCartCount } = useContext(ShopContext);
//   const navigate = useNavigate();
//   const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
//   const [dropdownVisible, setDropdownVisible] = useState(false);

//   const handleLogout = () => {
//     setToken(null);
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <div className="flex items-center justify-between space-y-2 p-4">
//       {/* Logo */}
//       <Link to="/">
//         <img src={assets.logo} alt="logo" className="w-36" />
//       </Link>

//       {/* Desktop Menu */}
//       <ul className="sm:flex hidden items-center gap-5 text-sm text-gray-700">
//         <NavLink to="/" className="flex flex-col items-center gap-1">
//           <p>HOME</p>
//         </NavLink>
//         <NavLink to="/collections" className="flex flex-col items-center gap-1">
//           <p>COLLECTIONS</p>
//         </NavLink>
//         <NavLink to="/contact" className="flex flex-col items-center gap-1">
//           <p>CONTACT</p>
//         </NavLink>
//         <NavLink to="/about" className="flex flex-col items-center gap-1">
//           <p>ABOUT</p>
//         </NavLink>
//       </ul>

//       {/* Right Icons */}
//       <div className="flex items-center gap-6">
//         {/* Search */}
//         <img
//           src={assets.search_icon}
//           alt="search"
//           className="w-5 cursor-pointer"
//           onClick={() => setShowSearch(true)}
//         />

//         {/* Profile */}
//         <div className="relative">
//           <img
//             src={assets.profile_icon}
//             alt="profile"
//             className="w-5 cursor-pointer"
//             onClick={() => {
//               if (!token) {
//                 navigate("/login");
//               } else {
//                 setDropdownVisible(prev => !prev);
//               }
//             }}
//           />

//           {token && dropdownVisible && (
//             <div className="absolute right-0 top-6 w-36 bg-slate-100 rounded-lg text-gray-600 shadow-lg flex flex-col gap-2 p-3 z-50">
//               <p className="cursor-pointer hover:text-black">My Profile</p>
//               <p onClick={()=>navigate('/orders')} className="cursor-pointer hover:text-black">Orders</p>
//               <p className="cursor-pointer hover:text-black" onClick={handleLogout}>
//                 LogOut
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Cart */}
//         <Link to="/cart" className="relative">
//           <img src={assets.cart_icon} alt="cart" className="w-5" />
//           <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white text-[8px] rounded-full">
//             {getCartCount()}
//           </p>
//         </Link>

//         {/* Mobile Menu Icon */}
//         <img
//           src={assets.menu_icon}
//           alt="menu"
//           className="w-5 cursor-pointer sm:hidden"
//           onClick={() => setMobileMenuVisible(true)}
//         />
//       </div>

//       {/* Mobile Menu */}
//       <div
//         className={`fixed top-0 right-0 h-full bg-white transition-all z-50 overflow-hidden ${
//           mobileMenuVisible ? "w-full" : "w-0"
//         }`}
//       >
//         <div className="flex flex-col text-gray-600">
//           <div
//             className="flex items-center gap-4 p-3 cursor-pointer"
//             onClick={() => setMobileMenuVisible(false)}
//           >
//             <img src={assets.dropdown_icon} className="h-4 rotate-180" alt="back" />
//             <p>Back</p>
//           </div>
//           <NavLink onClick={() => setMobileMenuVisible(false)} className="py-2 pl-6 border" to="/">
//             HOME
//           </NavLink>
//           <NavLink
//             onClick={() => setMobileMenuVisible(false)}
//             className="py-2 pl-6 border"
//             to="/collections"
//           >
//             COLLECTIONS
//           </NavLink>
//           <NavLink onClick={() => setMobileMenuVisible(false)} className="py-2 pl-6 border" to="/about">
//             ABOUT
//           </NavLink>
//           <NavLink
//             onClick={() => setMobileMenuVisible(false)}
//             className="py-2 pl-6 border"
//             to="/contact"
//           >
//             CONTACT
//           </NavLink>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useContext } from "react";
import { assets } from "../assets/assets";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";

function Navbar() {
  const { token, setToken, setShowSearch, getCartCount } = useContext(ShopContext);
  const navigate = useNavigate();
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem("token");
    navigate("/login");
    setDropdownVisible(false);
  };

  const handleMobileLinkClick = (path) => {
    setMobileMenuVisible(false);
    setDropdownVisible(false);
    navigate(path);
  };

  const handleProfileClick = () => {
    if (!token) {
      navigate("/login");
    } else {
      setDropdownVisible(prev => !prev);
    }
  };

  return (
    // 1. OUTER CONTAINER: Full width, sticky, background, border, and fixed height.
    // This container now defines the full width of the Navbar's background.
    <div className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-100 h-16 flex justify-center">
      
      {/* 2. INNER CONTAINER: Max width, centered, handles content placement. */}
      {/* This container ensures the logo, links, and icons are centered and padded. */}
      <div className="flex items-center justify-between max-w-7xl w-full py-0 px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        {/* <Link to="/">
          <img src={assets.logo} alt="logo" className="w-32 sm:w-40 h-auto" />
        </Link> */}
        <Link to="/" className="flex items-center space-x-1">
  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
    Elevate
  </h1>
  <span className="text-2xl sm:text-3xl font-light tracking-tight text-pink-400">
    Fits
  </span>
</Link>

        {/* Desktop Menu - Content is still kept inside the max-width wrapper */}
        <ul className="sm:flex hidden items-center gap-8 text-sm font-medium tracking-wide">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `hover:text-black transition-colors text-base no-underline pt-1 pb-1 ${isActive ? 'text-black border-b-2 border-black' : 'text-gray-600'}`
            }
          >
            HOME
          </NavLink>
          <NavLink 
            to="/collections" 
            className={({ isActive }) => 
              `hover:text-black transition-colors text-base no-underline pt-1 pb-1 ${isActive ? 'text-black border-b-2 border-black' : 'text-gray-600'}`
            }
          >
            COLLECTIONS
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              `hover:text-black transition-colors text-base no-underline pt-1 pb-1 ${isActive ? 'text-black border-b-2 border-black' : 'text-gray-600'}`
            }
          >
            CONTACT
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `hover:text-black transition-colors text-base no-underline pt-1 pb-1 ${isActive ? 'text-black border-b-2 border-black' : 'text-gray-600'}`
            }
          >
            ABOUT
          </NavLink>
        </ul>

        {/* Right Icons */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Search */}
          <img
            src={assets.search_icon}
            alt="search"
            className="w-5 h-5 cursor-pointer hover:opacity-75 transition-opacity"
            onClick={() => setShowSearch(true)}
          />

          {/* Profile */}
          <div className="relative">
            <img
              src={assets.profile_icon}
              alt="profile"
              className="w-5 h-5 cursor-pointer hover:opacity-75 transition-opacity"
              onClick={handleProfileClick}
            />

            {token && dropdownVisible && (
              <div className="absolute right-0 top-8 w-36 bg-white border border-gray-200 rounded-md text-gray-700 shadow-xl flex flex-col gap-1.5 p-2 z-50">
                <p className="py-1 px-2 cursor-pointer text-sm hover:bg-gray-100 rounded transition-colors" onClick={() => navigate("/profile")}>
                  My Profile
                </p>
                <p className="py-1 px-2 cursor-pointer text-sm hover:bg-gray-100 rounded transition-colors" onClick={() => navigate('/orders')}>
                  Orders
                </p>
                <p 
                  className="py-1 px-2 cursor-pointer text-sm hover:bg-gray-100 rounded transition-colors text-red-500 hover:text-red-700" 
                  onClick={handleLogout}
                >
                  Log Out
                </p>
              </div>
            )}
          </div>

          {/* Cart */}
          <Link to="/cart" className="relative hover:opacity-75 transition-opacity">
            <img src={assets.cart_icon} alt="cart" className="w-5 h-5" />
            <div className="absolute top-[-8px] right-[-8px] min-w-[18px] h-[18px] flex items-center justify-center bg-gray-700 text-white text-[10px] font-bold rounded-full border-2 border-white">
              {getCartCount()}
            </div>
          </Link>

          {/* Mobile Menu Icon */}
          <img
            src={assets.menu_icon}
            alt="menu"
            className="w-5 h-5 cursor-pointer sm:hidden hover:opacity-75 transition-opacity"
            onClick={() => setMobileMenuVisible(true)}
          />
        </div>
      </div>

      {/* Mobile Menu (Full Overlay Slide-In) - No changes needed here */}
      <div
        className={`fixed top-0 right-0 h-full bg-white transition-all duration-300 ease-in-out shadow-2xl z-50 overflow-y-auto ${
          mobileMenuVisible ? "w-3/4 max-w-sm" : "w-0"
        }`}
      >
        <div className={`h-full ${mobileMenuVisible ? "block" : "hidden"}`}>
          
          <div
            className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50 text-gray-800"
          >
            <p className="text-lg font-bold uppercase">Menu</p>
            <img 
                src={assets.dropdown_icon} 
                className="h-5 rotate-90 cursor-pointer hover:opacity-75 transition-opacity" 
                alt="close" 
                onClick={() => setMobileMenuVisible(false)}
            />
          </div>

          <nav className="flex flex-col text-lg font-medium text-gray-800 divide-y divide-gray-100">
            {[
              { path: "/", label: "HOME" },
              { path: "/collections", label: "COLLECTIONS" },
              { path: "/about", label: "ABOUT" },
              { path: "/contact", label: "CONTACT" },
            ].map((item) => (
              <p
                key={item.path}
                onClick={() => handleMobileLinkClick(item.path)}
                className="py-3 px-6 hover:bg-indigo-50 transition-colors cursor-pointer"
              >
                {item.label}
              </p>
            ))}

            {token ? (
              <>
                <p 
                    onClick={() => handleMobileLinkClick("/profile")} 
                    className="py-3 px-6 hover:bg-indigo-50 transition-colors cursor-pointer"
                >
                    MY PROFILE
                </p>
                <p 
                    onClick={() => handleMobileLinkClick("/orders")} 
                    className="py-3 px-6 hover:bg-indigo-50 transition-colors cursor-pointer"
                >
                    ORDERS
                </p>
                <p 
                    onClick={handleLogout} 
                    className="py-3 px-6 hover:bg-red-50 transition-colors cursor-pointer text-red-500 font-semibold"
                >
                    LOG OUT
                </p>
              </>
            ) : (
              <p 
                onClick={() => handleMobileLinkClick("/login")} 
                className="py-3 px-6 hover:bg-indigo-50 transition-colors cursor-pointer text-indigo-600 font-semibold"
              >
                LOGIN / SIGNUP
              </p>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Navbar;