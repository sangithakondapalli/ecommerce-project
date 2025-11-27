// // import React, { useContext, useState, useEffect } from "react";
// // import { ShopContext } from "../Context/ShopContext";
// // import Title from "../components/Title";
// // import ProductItem from "../components/ProductItem";

// // function Collection() {
// //   const { products, search } = useContext(ShopContext);
// //   const [category, setCategory] = useState([]);
// //   const [type, setType] = useState([]);
// //   const [filteredProducts, setFilteredProducts] = useState([]);
// //   const [sortType, setSortType] = useState("Relevant");

// //   // Update filteredProducts whenever products fetches
// //   useEffect(() => {
// //     setFilteredProducts(products);
// //   }, [products]);

// //   // Toggle category selection
// //   function eventToggleCategory(e) {
// //     const value = e.target.value;
// //     if (category.includes(value)) {
// //       setCategory(prev => prev.filter(item => item !== value));
// //     } else {
// //       setCategory(prev => [...prev, value]);
// //     }
// //   }

// //   // Toggle type selection
// //   function eventToggleType(e) {
// //     const value = e.target.value;
// //     if (type.includes(value)) {
// //       setType(prev => prev.filter(item => item !== value));
// //     } else {
// //       setType(prev => [...prev, value]);
// //     }
// //   }

// //   // Apply filters and search
// //   function ApplyFilter() {
// //     let productsCopy = [...products];

// //     // Search filter
// //     if (search && search.trim() !== "") {
// //       productsCopy = productsCopy.filter(item =>
// //         item.name.toLowerCase().includes(search.toLowerCase())
// //       );
// //     }

// //     // Category filter
// //     if (category.length > 0) {
// //       productsCopy = productsCopy.filter(item => category.includes(item.category));
// //     }

// //     // Type filter
// //     if (type.length > 0) {
// //       productsCopy = productsCopy.filter(item => type.includes(item.subCategory));
// //     }

// //     setFilteredProducts(productsCopy);
// //   }

// //   // Apply sorting
// //   function sortProduct() {
// //     let fpCopy = [...filteredProducts];

// //     switch (sortType) {
// //       case "High to Low":
// //         setFilteredProducts(fpCopy.sort((a, b) => b.price - a.price));
// //         break;
// //       case "Low to High":
// //         setFilteredProducts(fpCopy.sort((a, b) => a.price - b.price));
// //         break;
// //       default:
// //         ApplyFilter();
// //         break;
// //     }
// //   }

// //   // Reapply sorting whenever sortType changes
// //   useEffect(() => {
// //   sortProduct();
// //  }, [sortType]);

// //   // Reapply filters whenever search, category, type, or products change
// //  useEffect(() => {
// //   ApplyFilter();
// //  }, [category, type, search, products]);
// //  <div className="flex flex-col sm:flex-row gap-6 w-full max-w-7xl mx-auto py-6">
  
// //   {/* LEFT FILTERS */}
// //   <div className="w-full sm:w-64 bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
// //     <p className="font-semibold text-gray-900 text-lg tracking-wide mb-4">
// //       Filters
// //     </p>

// //     {/* Category */}
// //     <div className="mb-6">
// //       <p className="text-sm font-medium text-gray-700 mb-2">Category</p>
// //       <div className="flex flex-col gap-2 text-sm text-gray-600">
// //         <label className="flex items-center gap-2">
// //           <input type="checkbox" value="Men" onChange={eventToggleCategory} />
// //           Men
// //         </label>
// //         <label className="flex items-center gap-2">
// //           <input type="checkbox" value="Women" onChange={eventToggleCategory} />
// //           Women
// //         </label>
// //         <label className="flex items-center gap-2">
// //           <input type="checkbox" value="Kids" onChange={eventToggleCategory} />
// //           Kids
// //         </label>
// //       </div>
// //     </div>

// //     {/* Type */}
// //     <div>
// //       <p className="text-sm font-medium text-gray-700 mb-2">Type</p>
// //       <div className="flex flex-col gap-2 text-sm text-gray-600">
// //         <label className="flex items-center gap-2">
// //           <input type="checkbox" value="Topwear" onChange={eventToggleType} />
// //           Topwear
// //         </label>
// //         <label className="flex items-center gap-2">
// //           <input type="checkbox" value="Bottomwear" onChange={eventToggleType} />
// //           Bottomwear
// //         </label>
// //         <label className="flex items-center gap-2">
// //           <input type="checkbox" value="Winterwear" onChange={eventToggleType} />
// //           Winterwear
// //         </label>
// //       </div>
// //     </div>
// //   </div>

// //   {/* RIGHT PRODUCTS SECTION */}
// //   <div className="flex-1">
// //     {/* Top Row */}
// //     <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
// //       <Title text1={"ALL"} text2={"COLLECTIONS"} />

// //       <select
// //         className="border border-gray-300 rounded-lg px-4 py-2 text-sm shadow-sm outline-none"
// //         onChange={(e) => setSortType(e.target.value)}
// //       >
// //         <option value="Relevant">Sort by: Relevant</option>
// //         <option value="Low to High">Price: Low to High</option>
// //         <option value="High to Low">Price: High to Low</option>
// //       </select>
// //     </div>

// //     {/* Product Grid */}
// //     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
// //       {filteredProducts.map((Item) => (
// //         <ProductItem
// //           key={Item._id}
// //           id={Item._id}
// //           image={Item.image}
// //           price={Item.price}
// //           name={Item.name}
// //         />
// //       ))}
// //     </div>
// //   </div>
// // </div>


// //   return (
// //     <div className="flex flex-col sm:flex-row w-full mx-auto py-5 my-4">
// //       <div className="flex flex-col">
// //         <p className="font-medium text-lg text-gray-800">FILTERS</p>

// //         {/* Category Filter */}
// //         <div className="mt-5">
// //           <div className="min-w-60 ">
// //             <div className="py-2 flex flex-col gap-2 border border-gray-300 m-auto">
// //               <p className="px-2 font-medium text-sm text-gray-900">CATEGORIES</p>
// //               <div>
// //                 <p className="flex gap-1.5 items-center px-2 text-sm text-gray-600">
// //                   <input type="checkbox" value="Men" onChange={eventToggleCategory} /> Men
// //                 </p>
// //                 <p className="flex gap-1.5 items-center px-2 text-sm text-gray-600">
// //                   <input type="checkbox" value="Women" onChange={eventToggleCategory} /> Women
// //                 </p>
// //                 <p className="flex gap-1.5 items-center px-2 text-sm text-gray-600">
// //                   <input type="checkbox" value="Kids" onChange={eventToggleCategory} /> Kids
// //                 </p>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Type Filter */}
// //           <div className="min-w-60 mt-4">
// //             <div className="py-2 flex flex-col gap-2 border border-gray-300 m-auto">
// //               <p className="px-2 font-medium text-sm text-gray-900">TYPE</p>
// //               <div>
// //                 <p className="flex gap-1.5 items-center px-2 text-sm text-gray-600">
// //                   <input type="checkbox" value="Topwear" onChange={eventToggleType} /> Topwear
// //                 </p>
// //                 <p className="flex gap-1.5 items-center px-2 text-sm text-gray-600">
// //                   <input type="checkbox" value="Bottomwear" onChange={eventToggleType} /> Bottomwear
// //                 </p>
// //                 <p className="flex gap-1.5 items-center px-2 text-sm text-gray-600">
// //                   <input type="checkbox" value="Winterwear" onChange={eventToggleType} /> Winterwear
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Products Section */}
// //       <div className="flex flex-col w-full">
// //         <div className="flex justify-between gap-16 w-full sm:mt-0 mt-2">
// //           <Title text1={"ALL"} text2={"COLLECTIONS"} />
// //           <div className="p-2 border border-gray-300 sm:mt-0 mt-2">
// //             <select className="outline-none" onChange={(e) => setSortType(e.target.value)}>
// //               <option value="Relevant">Sort by: Relevant</option>
// //               <option value="Low to High">Sort by: Low to High</option>
// //               <option value="High to Low">Sort by: High to Low</option>
// //             </select>
// //           </div>
// //         </div>

// //         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 ml-4 my-3">
// //           {filteredProducts.map((Item) => (
// //             <ProductItem
// //               key={Item._id}
// //               id={Item._id}
// //               image={Item.image}
// //               price={Item.price}
// //               name={Item.name}
// //             />
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Collection;
// import React, { useContext, useState, useEffect } from "react";
// import { ShopContext } from "../Context/ShopContext";
// // Assuming Title and ProductItem are already professional components
// import Title from "../components/Title";
// import ProductItem from "../components/ProductItem";
// // Import Heroicons for a clean look
// import { ChevronDownIcon } from '@heroicons/react/20/solid';

// function Collection() {
//   const { products, search } = useContext(ShopContext);
//   const [category, setCategory] = useState([]);
//   const [type, setType] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [sortType, setSortType] = useState("Relevant");
  
//   // State for mobile filter visibility
//   const [isFilterOpen, setIsFilterOpen] = useState(false);

//   // --- Filtering Logic (Kept the same as it's functional) ---

//   // Update filteredProducts whenever products fetches
//   useEffect(() => {
//     setFilteredProducts(products);
//   }, [products]);

//   // Toggle category selection
//   function eventToggleCategory(e) {
//     const value = e.target.value;
//     if (category.includes(value)) {
//       setCategory(prev => prev.filter(item => item !== value));
//     } else {
//       setCategory(prev => [...prev, value]);
//     }
//   }

//   // Toggle type selection
//   function eventToggleType(e) {
//     const value = e.target.value;
//     if (type.includes(value)) {
//       setType(prev => prev.filter(item => item !== value));
//     } else {
//       setType(prev => [...prev, value]);
//     }
//   }

//   // Apply filters and search
//   function ApplyFilter() {
//     let productsCopy = [...products];

//     // Search filter
//     if (search && search.trim() !== "") {
//       productsCopy = productsCopy.filter(item =>
//         item.name.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     // Category filter
//     if (category.length > 0) {
//       productsCopy = productsCopy.filter(item => category.includes(item.category));
//     }

//     // Type filter
//     if (type.length > 0) {
//       productsCopy = productsCopy.filter(item => type.includes(item.subCategory));
//     }

//     setFilteredProducts(productsCopy);
//   }

//   // Apply sorting
//   function sortProduct() {
//     let fpCopy = [...filteredProducts];

//     switch (sortType) {
//       case "High to Low":
//         // Sorting in place, need to slice or use spread before sort
//         setFilteredProducts(fpCopy.sort((a, b) => b.price - a.price));
//         break;
//       case "Low to High":
//         setFilteredProducts(fpCopy.sort((a, b) => a.price - b.price));
//         break;
//       default:
//         // When sorting by 'Relevant', re-apply initial filtering for the base order
//         ApplyFilter();
//         break;
//     }
//   }

//   // Reapply sorting whenever sortType changes
//   useEffect(() => {
//     sortProduct();
//   }, [sortType]);

//   // Reapply filters whenever search, category, type, or products change
//   // Note: Added sortProduct here to re-sort after filtering
//   useEffect(() => {
//     ApplyFilter();
//     sortProduct(); // Re-sort after re-applying filters
//   }, [category, type, search, products]);

//   // --- UI/Rendering ---
  
//   // Function to render a single filter group
//   const FilterGroup = ({ title, options, selectedValues, onChange }) => (
//     <div className="border-b border-gray-200 py-6">
//       <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
//       <div className="space-y-4">
//         {options.map((option) => (
//           <div key={option.value} className="flex items-center">
//             <input
//               id={`filter-${title}-${option.value}`}
//               name={`${title}[]`}
//               defaultValue={option.value}
//               type="checkbox"
//               checked={selectedValues.includes(option.value)}
//               onChange={onChange}
//               className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
//             />
//             <label 
//               htmlFor={`filter-${title}-${option.value}`}
//               className="ml-3 text-sm text-gray-600 cursor-pointer"
//             >
//               {option.label}
//             </label>
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   return (
//     // Max width container for clean centering and padding
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
//       {/* Title & Filter Toggle (Mobile) */}
//       <header className="mb-8">
//         <Title text1={"ALL"} text2={"COLLECTIONS"} />
//       </header>
      
//       {/* Mobile Filter Toggle */}
//       <button 
//         type="button" 
//         className="sm:hidden w-full flex justify-center items-center py-2 px-4 mb-4 bg-gray-100 border border-gray-300 text-sm font-medium rounded-md text-gray-700 hover:bg-gray-200"
//         onClick={() => setIsFilterOpen(!isFilterOpen)}
//       >
//         Filters 
//         <ChevronDownIcon className={`w-5 h-5 ml-2 transition-transform ${isFilterOpen ? 'rotate-180' : 'rotate-0'}`} />
//       </button>

//       <div className="flex flex-col sm:flex-row gap-8">
        
//         {/* --- Filter Sidebar (Desktop and Mobile) --- */}
//         <div className={`sm:block ${isFilterOpen ? 'block' : 'hidden'} sm:w-1/4 lg:w-1/5 min-w-[200px]`}>
//           <p className="font-bold text-xl text-gray-900 hidden sm:block mb-4">Filters</p>
          
//           <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm">
//             {/* Category Filter Group */}
//             <FilterGroup
//               title="Category"
//               options={[
//                 { value: "Men", label: "Men" },
//                 { value: "Women", label: "Women" },
//                 { value: "Kids", label: "Kids" },
//               ]}
//               selectedValues={category}
//               onChange={eventToggleCategory}
//             />
            
//             {/* Type Filter Group */}
//             <FilterGroup
//               title="Type"
//               options={[
//                 { value: "Topwear", label: "Topwear" },
//                 { value: "Bottomwear", label: "Bottomwear" },
//                 { value: "Winterwear", label: "Winterwear" },
//               ]}
//               selectedValues={type}
//               onChange={eventToggleType}
//             />
//           </div>
//         </div>

//         {/* --- Products Section --- */}
//         <div className="flex flex-col flex-1">
          
//           {/* Sorting Dropdown */}
//           <div className="flex justify-end mb-6">
//             <div className="relative inline-block text-left">
//               <label htmlFor="sort-by" className="sr-only">Sort by</label>
//               <select 
//                 id="sort-by"
//                 className="block appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 cursor-pointer" 
//                 value={sortType}
//                 onChange={(e) => setSortType(e.target.value)}
//               >
//                 <option value="Relevant">Sort by: Relevant</option>
//                 <option value="Low to High">Sort by: Price: Low to High</option>
//                 <option value="High to Low">Sort by: Price: High to Low</option>
//               </select>
//               <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 -mt-2.5 h-5 w-5 text-gray-400" aria-hidden="true" />
//             </div>
//           </div>
          
//           {/* Products Grid */}
//           {filteredProducts.length > 0 ? (
//             <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 xl:gap-x-8">
//               {filteredProducts.map((Item) => (
//                 // ProductItem should ideally be a clean, minimal card
//                 <ProductItem
//                   key={Item._id}
//                   id={Item._id}
//                   image={Item.image}
//                   price={Item.price}
//                   name={Item.name}
//                   // Assuming ProductItem is styled to be a professional product card
//                 />
//               ))}
//             </div>
//           ) : (
//              <div className="text-center py-20">
//                 <p className="text-xl font-medium text-gray-600">
//                   No products found matching your criteria.
//                 </p>
//                 <p className="text-sm text-gray-500 mt-2">
//                   Try adjusting your filters or search term.
//                 </p>
//              </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Collection;
import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../Context/ShopContext";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

function Collection() {
  const { products, search } = useContext(ShopContext);
  const [category, setCategory] = useState([]);
  const [type, setType] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortType, setSortType] = useState("Relevant");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => setFilteredProducts(products), [products]);

  function eventToggleCategory(e) {
    const value = e.target.value;
    setCategory((prev) =>
      prev.includes(value) ? prev.filter((i) => i !== value) : [...prev, value]
    );
  }

  function eventToggleType(e) {
    const value = e.target.value;
    setType((prev) =>
      prev.includes(value) ? prev.filter((i) => i !== value) : [...prev, value]
    );
  }

  function ApplyFilter() {
    let copy = [...products];

    if (search.trim() !== "") {
      copy = copy.filter((i) =>
        i.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      copy = copy.filter((i) => category.includes(i.category));
    }

    if (type.length > 0) {
      copy = copy.filter((i) => type.includes(i.subCategory));
    }

    setFilteredProducts(copy);
  }

  function sortProduct() {
    let copy = [...filteredProducts];

    if (sortType === "Low to High") {
      copy.sort((a, b) => a.price - b.price);
    } else if (sortType === "High to Low") {
      copy.sort((a, b) => b.price - a.price);
    } else {
      ApplyFilter();
      return;
    }

    setFilteredProducts(copy);
  }

  useEffect(() => sortProduct(), [sortType]);
  useEffect(() => {
    ApplyFilter();
    sortProduct();
  }, [category, type, search, products]);

  const FilterGroup = ({ title, options, selectedValues, onChange }) => (
    <div className="pb-5 border-b border-gray-200">
      <h3 className="text-base font-semibold text-gray-900 mb-3 tracking-tight">
        {title}
      </h3>

      <div className="space-y-2">
        {options.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
          >
            <input
              type="checkbox"
              value={opt.value}
              checked={selectedValues.includes(opt.value)}
              onChange={onChange}
              className="h-4 w-4 rounded border-gray-300 text-indigo-600"
            />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-6">

      {/* Title */}
      <div className="mb-6 sm:mb-8">
        <Title text1="ALL" text2="COLLECTIONS" />
      </div>

      {/* Mobile Filter Button */}
      <button
        className="sm:hidden flex items-center justify-between w-full px-4 py-2 text-sm font-medium border border-gray-300 rounded-md bg-gray-50 mb-4"
        onClick={() => setIsFilterOpen(!isFilterOpen)}
      >
        Filters
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform ${
            isFilterOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div className="flex gap-8">
        {/* Filters Section */}
        <aside
          className={`${
            isFilterOpen ? "block" : "hidden"
          } sm:block sm:w-1/4 lg:w-1/5`}
        >
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 sticky top-20">
            <FilterGroup
              title="Category"
              options={[
                { value: "Men", label: "Men" },
                { value: "Women", label: "Women" },
                { value: "Kids", label: "Kids" },
              ]}
              selectedValues={category}
              onChange={eventToggleCategory}
            />

            <FilterGroup
              title="Type"
              options={[
                { value: "Topwear", label: "Topwear" },
                { value: "Bottomwear", label: "Bottomwear" },
                { value: "Winterwear", label: "Winterwear" },
              ]}
              selectedValues={type}
              onChange={eventToggleType}
            />
          </div>
        </aside>

        {/* Products */}
        <main className="flex-1">
          <div className="flex justify-end mb-5">
            <div className="relative">
              <select
                className="border border-gray-300 rounded-md py-2 pl-3 pr-9 text-sm focus:ring-indigo-500 focus:border-indigo-500 cursor-pointer"
                value={sortType}
                onChange={(e) => setSortType(e.target.value)}
              >
                <option value="Relevant">Sort: Relevant</option>
                <option value="Low to High">Price: Low to High</option>
                <option value="High to Low">Price: High to Low</option>
              </select>

              <ChevronDownIcon className="w-5 h-5 absolute right-2 top-2.5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((item) => (
                <ProductItem
                  key={item._id}
                  id={item._id}
                  image={item.image}
                  price={item.price}
                  name={item.name}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-lg font-medium text-gray-600">
                No products found.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Try adjusting your filters.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Collection;

