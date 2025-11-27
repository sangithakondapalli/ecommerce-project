import React,{useContext,useState,useEffect} from 'react'
import ProductItem from "./ProductItem"
import Title from "./Title"
import {ShopContext} from "../Context/ShopContext"
function LatestCollection() {
    const {products}=useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);
    useEffect(() => {
      setLatestProducts(products.slice(0,10));
    }, [products]);
    console.log(latestProducts);
    
  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'LATEST'} text2={'COLLECTIONS'}  />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
        Lorean Ipsum is simply summy text of the printing and types setting industry.LOreun Ipsum
        </p>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
          {
            latestProducts.map((product,index)=>(<ProductItem key={index} id={product?._id} image={product?.image} name={product?.name} price={product?.price}/>))
          }
        </div>

      </div>
    </div>
  )
}

export default LatestCollection