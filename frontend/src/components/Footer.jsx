// import React from 'react';
// import { assets } from "../assets/assets";

// function Footer() {
//   return (
//     <div className="bg-gray-50 mt-16 pt-10">
//       {/* Top Section */}
//       <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-10 mb-10 px-4 sm:px-0">

//         {/* Logo + Description */}
//         <div>
//           <div className="flex items-center space-x-1">
//   <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
//     Elevate
//   </h1>
//   <span className="text-2xl sm:text-3xl font-light tracking-tight text-pink-400">
//     Fits
//   </span>
// </div>
//           <p className="text-gray-600 leading-relaxed sm:w-3/4">
//             Lorem Ipsum is simply dummy text of the printing and typesetting industry.
//             We deliver premium products with trusted quality & service.
//           </p>
//         </div>

//         {/* Company Section */}
//         <div>
//           <p className="text-xl font-semibold text-gray-800 mb-4">Company</p>
//           <ul className="flex flex-col gap-2 text-gray-600">
//             {["Home", "About Us", "Delivery", "Privacy Policy"].map((item, index) => (
//               <li 
//                 key={index} 
//                 className="hover:text-black cursor-pointer transition"
//               >
//                 {item}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Contact Section */}
//         <div>
//           <p className="text-xl font-semibold text-gray-800 mb-4">Get in Touch</p>
//           <ul className="flex flex-col gap-2 text-gray-600">
//             <li className="hover:text-black transition cursor-pointer">
//               +1-212-456-7890
//             </li>
//             <li className="hover:text-black transition cursor-pointer">
//               contact@ElevateFits.com
//             </li>
//           </ul>
//         </div>

//       </div>

//       {/* Bottom Section */}
//       <hr className="border-gray-300" />
//       <p className="py-5 text-sm text-center text-gray-500">
//         © 2024 forever.com — All Rights Reserved.
//       </p>
//     </div>
//   );
// }

// export default Footer;
import React from 'react';
import { assets } from "../assets/assets";

function Footer() {
  return (
    <div className="bg-gray-50 mt-16 pt-10">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto flex flex-col sm:grid grid-cols-1 md:grid-cols-4 gap-10 mb-10 px-6 sm:px-8">

        {/* Logo + Description */}
        <div className="md:col-span-2">
          <div className="flex items-center space-x-1 mb-4">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
              Elevate
            </h1>
            <span className="text-2xl sm:text-3xl font-light tracking-tight text-pink-500">
              Fits
            </span>
          </div>
          <p className="text-gray-600 leading-relaxed max-w-md">
            The destination for contemporary style and quality wardrobe essentials. We deliver premium products with trusted service.
          </p>
        </div>

        {/* Company Section (Updated) */}
        <div>
          <p className="text-xl font-semibold text-gray-800 mb-4">About Elevate</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            {["Our Story", "Careers", "Press", "Terms of Service", "Privacy Policy"].map((item, index) => (
              <li 
                key={index} 
                className="hover:text-black cursor-pointer transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Help & Support Section (Updated) */}
        <div>
          <p className="text-xl font-semibold text-gray-800 mb-4">Help & Support</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li className="hover:text-black transition cursor-pointer">
              Contact Us
            </li>
            <li className="hover:text-black transition cursor-pointer">
              Shipping Info
            </li>
            <li className="hover:text-black transition cursor-pointer">
              Refund Policy
            </li>
            <li className="hover:text-black transition cursor-pointer">
              FAQ
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Section */}
      <hr className="border-gray-300 max-w-6xl mx-auto" />
      <p className="py-5 text-sm text-center text-gray-500">
        © 2024 **ElevateFits**.com — All Rights Reserved.
      </p>
    </div>
  );
}

export default Footer;
