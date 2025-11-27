import React,{useContext,useState,useEffect} from 'react'
import ProductItem from "./ProductItem"
import Title from "./Title" // Assuming this component exists
import {ShopContext} from "../Context/ShopContext" // Assuming this context exists

function BestSeller() {
    // Note: Assuming 'id' is a number and 'product' objects have 'bestseller', 'image', 'name', 'price' properties.
    const {products} = useContext(ShopContext);
    const [BestProducts, setBestProducts] = useState([]);

    useEffect(() => {
        // Filter and take the first 5 bestseller products
        const BestsellerProducts = products.filter((item) => (item.bestseller));
        setBestProducts(BestsellerProducts.slice(0, 5));
    }, [products]);
    
    // Check for empty list before rendering
    if (BestProducts.length === 0) {
        return null; 
    }
    
    return (
        // Added max-w-7xl and mx-auto for desktop container centering
        <div className='py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto'>
            
            {/* --- SECTION HEADER --- */}
            <div className='text-center mb-12'>
                {/* Enhanced Title Component usage (assuming it applies bold styling) */}
                <Title text1={'🔥 BESTSELLER'} text2={'COLLECTIONS'} /> 
                
                {/* Description - Centered and constrained width for readability */}
                <p className='mt-4 max-w-2xl mx-auto text-sm sm:text-base text-gray-600 font-light'>
                    Discover our most popular and highest-rated items! Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </p>
            </div>
            
            {/* --- PRODUCT GRID --- */}
            {/* Enhanced grid layout and spacing */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 lg:gap-8'>
                {
                    BestProducts.map((product, index) => (
                        <ProductItem 
                            key={index} 
                            id={product._id} 
                            image={product.image[0]} // Assuming image is an array and taking the first one
                            name={product.name} 
                            price={product.price}
                        />
                    ))
                }
            </div>
        </div>
    )
}

export default BestSeller;