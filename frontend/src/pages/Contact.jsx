// import React from "react";
// import Title from "../components/Title";
// import { assets } from "../assets/assets";
// import NewsLetter from "../components/NewsLetter";

// function Contact() {
//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//       {/* TITLE */}
//       <div className="text-center pt-12 pb-6">
//         <Title text1={"CONTACT"} text2={"US"} />
//       </div>

//       {/* CONTENT SECTION */}
//       <div className="flex flex-col sm:flex-row justify-center items-center gap-10 py-10">

//         {/* IMAGE */}
//         <img
//           src={assets.contact_img}
//           className="w-full max-w-[480px] rounded-xl shadow-md object-cover"
//         />

//         {/* INFO BOX */}
//         <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8 w-full max-w-md">
          
//           <h3 className="text-gray-900 text-lg font-semibold mb-3">Our Store</h3>
//           <p className="text-gray-600 text-sm">54709 Williams Station</p>
//           <p className="text-gray-600 text-sm mb-3">Suite 350, Washington, USA</p>

//           <p className="text-gray-600 text-sm">Tel: (123) 45678</p>
//           <p className="text-gray-600 text-sm mb-4">Email: support@forever.com</p>

//           <h3 className="text-gray-900 text-lg font-semibold mt-4 mb-2">
//             Careers at Forever
//           </h3>
//           <p className="text-gray-600 text-sm mb-5">
//             Explore our teams, culture, and open roles.
//           </p>

//           <button className="w-fit bg-black text-white px-5 py-2 rounded-md border border-black transition duration-300 hover:bg-white hover:text-black">
//             Explore Jobs
//           </button>
//         </div>

//       </div>

//       {/* NEWSLETTER */}
//       <NewsLetter />

//     </div>
//   );
// }

// export default Contact;
import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetter from "../components/NewsLetter";

function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* TITLE */}
      <div className="text-center pt-12 pb-6">
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      {/* CONTENT SECTION */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-10 py-10">

        {/* IMAGE */}
        <img
          src={assets.contact_img}
          className="w-full max-w-[480px] rounded-xl shadow-md object-cover"
          alt="Contact and Support Team"
        />

        {/* INFO BOX (Updated) */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-8 w-full max-w-md">
          
          {/* Support/General Inquiry */}
          <h3 className="text-gray-900 text-xl font-bold mb-3">Customer Support</h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Need help with an order, sizing, or returns? Our dedicated support team is ready to assist you.
          </p>

          <p className="text-gray-900 text-base font-semibold">Email Us Directly</p>
          <a 
            href="mailto:support@elevatefits.com"
            className="text-pink-500 text-base mb-3 block hover:underline transition"
          >
            support@ElevateFits.com
          </a>

          <p className="text-gray-900 text-base font-semibold">Call Us</p>
          <p className="text-gray-600 text-base mb-5">
            +1 (555) 123-4567 (Mon-Fri, 9am - 5pm EST)
          </p>

          <hr className="border-gray-100 my-4" />

          {/* Careers Section */}
          <h3 className="text-gray-900 text-xl font-bold mb-2">
            Careers at Elevate Fits
          </h3>
          <p className="text-gray-600 text-sm mb-5">
            Join our team and help shape the future of style. Explore our culture and open roles across design, tech, and operations.
          </p>

          <button className="w-fit bg-gray-900 text-white px-5 py-2 rounded-lg border border-gray-900 transition duration-300 hover:bg-white hover:text-gray-900 hover:border-pink-500">
            Explore Jobs
          </button>
        </div>

      </div>

      {/* NEWSLETTER */}
      <NewsLetter />

    </div>
  );
}

export default Contact;
