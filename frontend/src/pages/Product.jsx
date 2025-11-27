import React,{useState,useEffect,useContext} from 'react'
import {ShopContext} from '../Context/ShopContext'
import {useParams} from "react-router-dom";
import {assets} from "../assets/assets"
import RelatedProducts from '../components/RelatedProducts';
import { ToastContainer, toast } from 'react-toastify';
function Product() {
     const {products,currency,addToCart}=useContext(ShopContext);
     const {productId}=useParams();
     const [productData, setProductData] = useState(false);
     const [image, setImage] = useState('');
     const [size, setSize] = useState("");
     const fetchProductData=async()=>{
      products.map((item)=>
        {if(item._id === productId){
            setProductData(item);
            setImage(item.image[0]);
            
            return null;
     }});
      
     }
     useEffect(() => {
      fetchProductData();
     }, [productId,products]);


//   return productData?
//   <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
//     {/*-----productdata---------*/}
//     <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
//       {/*-----productimages---------*/}
//       <div className='flex-1 flex flex-col-reverse sm:flex-row gap-3'>
//         <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
//            {
//             productData.image.map((item,index)=>(
//               <img key={index} onClick={()=>setImage(item)} src={item} alt="" className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' />
              
//             ))
//            }
//            </div>
//            <div className='w-full sm:w-[80%]'>
//            <img  src={image} alt="" className='w-full h-auto '/>
//            </div>
//       </div>
    
//       {/*-----productsdescription---------*/}
//       <div className='flex-1'>
//         <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
        
//         <div className='flex gap-1 items-center mt-2'>
//           <img src={assets.star_icon} className='w-3 5' />
//           <img src={assets.star_icon} className='w-3 5'/>
//           <img src={assets.star_icon} className='w-3 5'/>
//           <img src={assets.star_icon} className='w-3 5'/>
//           <img src={assets.star_dull_icon} className='w-3 5'/>
//           <p className='pl-2'>(122)</p>
//         </div>
//         <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
//         <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>

//         <div className='flex flex-col gap-4 my-8'>
//           <p>Select Size</p>
//           <div className='flex gap-2'>
//           {
//             productData.sizes.map((item,index)=>(<button key={index} onClick={()=>setSize(item)} className={`border py-2 px-4 bg-gray-100 ${item===size?'border-orange-500':""}`}>{item}</button>))
//           }
//           </div>
//         </div>
//         <button className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700' onClick={()=>addToCart(productData._id,size)}>ADD TO CART</button>
//         <hr className='mt-8 sm:w-4/5'  />
//         <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
//           <p>100% Original Product</p>
//           <p>Cash On Delivery Is available On This Product</p>
//           <p>Easy Return and Exchange Policy With in 7 Days</p>

//         </div>

//       </div>

//     </div>
   
//     <div className='mt-20'>
//       <div className='flex '>
//       <b className='border text-sm px-5 py-3'>Desription</b>
//       <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
//       </div>
//       <div className='flex flex-col border px-6 py-6 text-sm text-gray-500 gap-4'>
//         <p>Welcome to our online store! 🎉
// We bring you a wide selection of premium products carefully chosen to match your lifestyle and needs. From trendy fashion and modern gadgets to everyday essentials, our goal is to provide everything you love in one convenient place. With an easy-to-use interface, you can explore, compare, and shop without any hassle.</p>
// <p> Shopping with us means more than just buying products — it’s about enjoying a smooth, reliable, and secure experience. 🛍️✨ We ensure safe payments, quick delivery, and responsive customer support so you can shop with confidence. No matter what you’re looking for, we’re here to make your shopping journey enjoyable and stress-free.</p>
//       </div>
      
//     </div>
//       <RelatedProducts  category={productData.category} subCategory={productData.subCategory} />

//   </div>:<div className='opacity-0'>

//   </div>

// };

// export default Product;
return productData ? (
  <div className="border-t pt-10 transition-opacity duration-500 opacity-100">

    {/* MAIN WRAPPER */}
    <div className="flex flex-col sm:flex-row gap-10">

      {/* LEFT — PRODUCT IMAGES */}
      <div className="flex-1 flex flex-col-reverse sm:flex-row gap-4">
        
        {/* Thumbnail List */}
        <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-auto gap-3 sm:w-[18%]">
          {productData.image.map((img, i) => (
            <img
              key={i}
              src={img}
              onClick={() => setImage(img)}
              className={`w-20 h-20 rounded-md object-cover cursor-pointer border 
                ${image === img ? "border-black shadow-md" : "border-gray-300"} 
                hover:opacity-80 transition`}
              alt=""
            />
          ))}
        </div>

        {/* Main Image */}
        <div className="w-full sm:w-[80%]">
          <img
            src={image}
            className="w-full rounded-xl shadow-lg max-h-[500px] object-cover"
            alt=""
          />
        </div>
      </div>

      {/* RIGHT — PRODUCT INFO */}
      <div className="flex-1 pr-4">

        {/* Name */}
        <h1 className="font-semibold text-3xl text-gray-900 mb-2 tracking-tight">
          {productData.name}
        </h1>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {Array(4).fill(0).map((_, i) => (
            <img key={i} src={assets.star_icon} className="w-4 " />
          ))}
          <img src={assets.star_dull_icon} className="w-4" />
          <p className="text-sm text-gray-600">(122 reviews)</p>
        </div>

        {/* Price */}
        <p className="text-4xl font-bold text-gray-900 mb-6">
          {currency}{productData.price}
        </p>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed mb-8 md:w-4/5">
          {productData.description}
        </p>

        {/* SIZE SELECTOR */}
        <div className="mb-10">
          <p className="font-medium mb-3">Select Size</p>
          <div className="flex gap-3 flex-wrap">
            {productData.sizes.map((s, i) => (
              <button
                key={i}
                onClick={() => setSize(s)}
                className={`px-4 py-2 rounded-lg border text-sm 
                  ${s === size 
                    ? "border-black bg-black text-white shadow-md" 
                    : "border-gray-400 bg-gray-100 hover:bg-gray-200"
                  } transition`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* ADD TO CART BUTTON */}
        <button
          onClick={() => addToCart(productData._id, size)}
          className="bg-black text-white px-10 py-3 rounded-xl text-sm font-medium 
          hover:bg-gray-800 active:scale-95 transition-transform shadow-md"
        >
          Add to Cart
        </button>

        <hr className="mt-10 mb-6" />

        {/* Extra Info */}
        <div className="text-sm text-gray-600 space-y-1">
          <p>✔ 100% Original Product</p>
          <p>✔ Cash on Delivery available</p>
          <p>✔ Easy 7-Day return & exchange policy</p>
        </div>

      </div>
    </div>

    {/* DESCRIPTION SECTION */}
    <div className="mt-20">
      <div className="flex border-b mb-4">
        <button className="border px-5 py-3 text-sm font-medium bg-gray-100">
          Description
        </button>
        <button className="border px-5 py-3 text-sm">Reviews (122)</button>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border text-sm text-gray-600 space-y-3">
        <p>
          Discover premium quality and style with our hand-picked collection.
          We deliver exceptional comfort, durability, and design—perfect for everyday use.
        </p>
        <p>
          Enjoy a seamless shopping experience with safe payments, fast delivery,
          and dedicated customer support. Your satisfaction is our priority.
        </p>
      </div>
    </div>

    {/* RELATED PRODUCTS */}
    <RelatedProducts
      category={productData.category}
      subCategory={productData.subCategory}
    />
  </div>
) : (
  <div className="opacity-0"></div>
)}
export default Product
