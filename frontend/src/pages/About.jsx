// import React from "react";
// import Hero from "../components/Hero";
// import Title from "../components/Title";
// import { assets } from "../assets/assets";
// import NewsLetter from "../components/NewsLetter";

// function About() {
//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//       {/* ABOUT US TITLE */}
//       <div className="text-center pt-12 pb-6">
//         <Title text1={"ABOUT"} text2={"US"} />
//       </div>

//       {/* IMAGE + DESCRIPTION SECTION */}
//       <div className="flex flex-col sm:flex-row items-center gap-10 py-8">
//         <img 
//           src={assets.about_img} 
//           className="w-full max-w-[480px] rounded-xl shadow-md object-cover"
//         />

//         <p className="text-base leading-relaxed text-gray-700">
//           At <span className="font-semibold">[Your Brand Name]</span>, we believe shopping 
//           should be more than just a transaction — it should be an enjoyable journey filled 
//           with trust, comfort, and inspiration. Our story began with a simple vision: to bring 
//           customers a place where quality meets style, and affordability meets convenience.
//           <br /><br />
//           From trendy fashion and everyday essentials to lifestyle products that elevate your 
//           routine, we carefully curate our collection to ensure there is something for everyone. 
//           Each product is selected with attention to detail, quality, and durability — sourced 
//           only from trusted suppliers.
//           <br /><br />
//           With a strong focus on reliability, transparency, and customer satisfaction, we aim 
//           to create a seamless experience that helps you express your individuality and makes 
//           everyday living easier.
//         </p>
//       </div>

//       {/* WHY CHOOSE US TITLE */}
//       <div className="text-center py-10">
//         <Title text1={"WHY"} text2={"CHOOSE US"} />
//       </div>

//       {/* FEATURES SECTION */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">

//         {/* CARD 1 */}
//         <div className="border border-gray-200 bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-200">
//           <h3 className="font-semibold text-lg text-gray-900 mb-2">Quality Assurance</h3>
//           <p className="text-gray-600 text-sm leading-relaxed">
//             Every product is carefully sourced and inspected to meet the highest standards
//             of durability, performance, and style.
//           </p>
//         </div>

//         {/* CARD 2 */}
//         <div className="border border-gray-200 bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-200">
//           <h3 className="font-semibold text-lg text-gray-900 mb-2">Convenience</h3>
//           <p className="text-gray-600 text-sm leading-relaxed">
//             From easy browsing to fast checkout and reliable delivery — we make your 
//             shopping experience smooth and hassle-free.
//           </p>
//         </div>

//         {/* CARD 3 */}
//         <div className="border border-gray-200 bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-200">
//           <h3 className="font-semibold text-lg text-gray-900 mb-2">Exceptional Support</h3>
//           <p className="text-gray-600 text-sm leading-relaxed">
//             Our friendly and dedicated support team is always ready to help with any query — 
//             your satisfaction is our priority.
//           </p>
//         </div>

//       </div>

//       {/* NEWSLETTER */}
//       <NewsLetter />

//     </div>
//   );
// }

// export default About;
import React from "react";
import Hero from "../components/Hero";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetter from "../components/NewsLetter";

function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* ABOUT US TITLE */}
      <div className="text-center pt-12 pb-6">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      {/* IMAGE + DESCRIPTION SECTION */}
      <div className="flex flex-col sm:flex-row items-center gap-10 py-8">
        <img 
          src={assets.about_img} 
          className="w-full max-w-[480px] rounded-xl shadow-md object-cover"
        />

        <p className="text-base leading-relaxed text-gray-700">
          At <span className="font-semibold text-gray-900">Elevate Fits</span>, we believe **true style starts with the perfect fit** and ends with effortless confidence. Our mission is to simplify your search for high-quality, contemporary fashion that makes you feel elevated every day. 
          <br /><br />
          Our story began with a focus on **curation, not clutter**. We don't just sell clothes; we hand-pick timeless pieces and modern essentials designed for durability and impeccable wear. From the foundational garments that anchor your closet to the statement pieces that define your look, every item in our collection is chosen with meticulous attention to **fabric, drape, and tailoring**.
          <br /><br />
          We are committed to providing a transparent shopping experience backed by dedicated support, ensuring you not only find clothes but invest in a **wardrobe that truly works for you**. Step into a world where style, quality, and fit come together seamlessly.
        </p>
      </div>

      {/* WHY CHOOSE US TITLE */}
      <div className="text-center py-10">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>

      {/* FEATURES SECTION */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">

        {/* CARD 1: Perfect Fit & Fabric */}
        <div className="border border-gray-200 bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-200">
          <h3 className="font-semibold text-lg text-gray-900 mb-2">Impeccable Fit & Fabric</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            We focus relentlessly on **tailoring and material science**. Every garment is tested to ensure a flattering fit and made from fabrics that last and feel amazing against your skin.
          </p>
        </div>

        {/* CARD 2: Curated Collections */}
        <div className="border border-gray-200 bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-200">
          <h3 className="font-semibold text-lg text-gray-900 mb-2">Expertly Curated Style</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Forget endless scrolling. Our stylists hand-select collections to bring you the best of contemporary fashion, making it easy to build a cohesive and stylish wardrobe.
          </p>
        </div>

        {/* CARD 3: Hassle-Free Wardrobe */}
        <div className="border border-gray-200 bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-200">
          <h3 className="font-semibold text-lg text-gray-900 mb-2">Seamless Shopping & Returns</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Enjoy fast checkout, reliable tracking, and a **simple, stress-free return process**. We ensure getting your perfect fit is always a smooth experience.
          </p>
        </div>

      </div>

      {/* NEWSLETTER */}
      <NewsLetter />

    </div>
  );
}

export default About;
