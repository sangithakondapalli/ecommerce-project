import React, { useState, useEffect } from "react";
import axios from "axios";
import { backendUrl } from "../App.jsx";
import { toast } from "react-toastify";
import { assets } from "../assets/assets"; // Make sure assets includes an upload_area placeholder

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];

const CATEGORIES = {
  Women: ["Topwear", "Bottomwear", "Winterwear"],
  Men: ["Topwear", "Bottomwear", "Winterwear"],
  Kids: ["Topwear", "Bottomwear", "Winterwear"],
};

function Add({ token }) {
  const [images, setImages] = useState({
    image1: null,
    image2: null,
    image3: null,
    image4: null,
  });

  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Women",
    subCategory: "",
    sizes: [],
    bestseller: false,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Fix: Set default subCategory on first load
  useEffect(() => {
    setData(prev => ({
      ...prev,
      subCategory: CATEGORIES[prev.category][0] || ""
    }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "category") {
      setData(prevData => ({
        ...prevData,
        category: value,
        subCategory: CATEGORIES[value][0] // auto update subcategory
      }));
    } else {
      setData(prevData => ({
        ...prevData,
        [name]: value
      }));
    }
  };

  const handleSizeToggle = (size) => {
    setData(prev => {
      const exists = prev.sizes.includes(size);
      const newSizes = exists
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size].sort((a, b) => ALL_SIZES.indexOf(a) - ALL_SIZES.indexOf(b));

      return { ...prev, sizes: newSizes };
    });
  };

  const handleImage = (e) => {
    // Basic validation to check file type if needed
    setImages({ ...images, [e.target.name]: e.target.files[0] });
  };

  const getPreviewSrc = (imageKey) => {
    const file = images[imageKey];
    return file ? URL.createObjectURL(file) : assets.upload_area;
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (data.sizes.length === 0) {
      toast.error("Please select at least one size");
      return;
    }
    
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", data.price);
    formData.append("category", data.category);
    formData.append("subCategory", data.subCategory);
    formData.append("sizes", JSON.stringify(data.sizes));
    formData.append("bestseller", data.bestseller);

    // Only append images that are actually selected
    if (images.image1) formData.append("image1", images.image1);
    if (images.image2) formData.append("image2", images.image2);
    if (images.image3) formData.append("image3", images.image3);
    if (images.image4) formData.append("image4", images.image4);

    try {
      const res = await axios.post(`${backendUrl}/api/product/add`, formData, {
        headers: {
          token: token,
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data.success) {
        toast.success("Product Added Successfully!");

        // Reset data and images
        setData({
          name: "",
          description: "",
          price: "",
          category: "Women",
          subCategory: CATEGORIES["Women"][0],
          sizes: [],
          bestseller: false
        });

        setImages({
          image1: null,
          image2: null,
          image3: null,
          image4: null,
        });
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Upload failed!");
    } finally {
        setIsSubmitting(false);
    }
  };

  // --- UI Rendering ---
  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
      {/* Title */}
      <h1 className="text-3xl font-extrabold mb-8 pb-3 border-b border-indigo-600 text-gray-800">
        <span className="text-indigo-600">➕</span> Add New Product
      </h1>

      <form
        className="flex flex-col w-full max-w-5xl mx-auto gap-10 bg-white p-6 sm:p-10 shadow-2xl rounded-xl"
        onSubmit={submitHandler}
      >
        {/* SECTION 1: IMAGE UPLOAD */}
        <section>
          <p className="text-xl font-bold mb-5 text-gray-700 uppercase tracking-wider">
            1. Product Media
          </p>

          <div className="flex flex-wrap gap-6">
            {["image1", "image2", "image3", "image4"].map((imageKey) => (
              <label
                key={imageKey}
                htmlFor={imageKey}
                className={`cursor-pointer group relative block h-32 w-32 md:h-40 md:w-40 border-4 border-dashed rounded-lg transition duration-200 shadow-md overflow-hidden
                  ${
                    images[imageKey]
                      ? "border-indigo-600 shadow-indigo-200"
                      : "border-gray-300 hover:border-indigo-500"
                  }`}
              >
                <img
                  src={getPreviewSrc(imageKey)}
                  alt={`${imageKey} preview`}
                  className={`h-full w-full object-cover rounded-lg ${
                    images[imageKey] ? "opacity-100" : "opacity-30"
                  } transition duration-300`}
                />
                
                {/* Overlay Text */}
                <span className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 text-xs font-bold bg-white/50 rounded-lg p-2">
                    <p className="text-sm text-gray-700">{imageKey.toUpperCase()}</p>
                    <p className="text-xs text-indigo-500 mt-1">{images[imageKey] ? "Change" : "Click to Upload"}</p>
                </span>

                <input
                  type="file"
                  id={imageKey}
                  name={imageKey}
                  hidden
                  onChange={handleImage}
                  accept="image/*"
                />
              </label>
            ))}
          </div>
        </section>
        
        <hr className="border-gray-200"/>

        {/* SECTION 2: PRODUCT DETAILS */}
        <section>
          <p className="text-xl font-bold mb-5 text-gray-700 uppercase tracking-wider">
            2. Basic Information
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Vintage Denim Jacket"
                value={data.name}
                onChange={handleChange}
                className="w-full p-4 border border-gray-300 rounded-lg focus:border-indigo-600 focus:ring-1 focus:ring-indigo-500 transition duration-150 outline-none"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                rows="4"
                value={data.description}
                onChange={handleChange}
                className="w-full p-4 border border-gray-300 rounded-lg focus:border-indigo-600 focus:ring-1 focus:ring-indigo-500 transition duration-150 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price (₹)
              </label>
              <input
                type="number"
                name="price"
                placeholder="0.00"
                value={data.price}
                onChange={handleChange}
                className="w-full p-4 border border-gray-300 rounded-lg focus:border-indigo-600 focus:ring-1 focus:ring-indigo-500 transition duration-150 outline-none"
                required
              />
            </div>

            {/* CATEGORY DROPDOWNS */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Main Category
                </label>
                <select
                  name="category"
                  value={data.category}
                  onChange={handleChange}
                  className="w-full p-4 border border-gray-300 rounded-lg appearance-none bg-white focus:border-indigo-600 transition duration-150 outline-none cursor-pointer"
                >
                  {Object.keys(CATEGORIES).map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
            </div>
            
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Sub Category
                </label>
                <select
                  name="subCategory"
                  value={data.subCategory}
                  onChange={handleChange}
                  className="w-full p-4 border border-gray-300 rounded-lg appearance-none bg-white focus:border-indigo-600 transition duration-150 outline-none cursor-pointer"
                >
                  {CATEGORIES[data.category].map((sub) => (
                    <option key={sub}>{sub}</option>
                  ))}
                </select>
            </div>
          </div>
        </section>
        
        <hr className="border-gray-200"/>

        {/* SECTION 3: ATTRIBUTES & ACTION */}
        <section>
          <p className="text-xl font-bold mb-5 text-gray-700 uppercase tracking-wider">
            3. Availability & Action
          </p>

          {/* SIZES */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Available Sizes
            </label>
            <div className="flex flex-wrap gap-3">
              {ALL_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleSizeToggle(size)}
                  className={`px-5 py-2 text-sm font-medium rounded-full border-2 transition duration-200 shadow-sm
                    ${
                      data.sizes.includes(size)
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-indigo-300"
                        : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* BESTSELLER + SUBMIT */}
          <div className="flex justify-between items-center pt-6 border-t border-gray-200">
            {/* Bestseller Checkbox */}
            <label className="flex items-center gap-3 text-lg font-medium text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={data.bestseller}
                onChange={(e) =>
                  setData({ ...data, bestseller: e.target.checked })
                }
                className="w-5 h-5 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-600"
              />
              Mark as Bestseller
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || data.sizes.length === 0}
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-bold tracking-wider uppercase shadow-lg shadow-indigo-300 hover:bg-indigo-600 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Adding Product...' : 'Add Product'}
            </button>
          </div>
        </section>
      </form>
    </div>
  );
}

export default Add;