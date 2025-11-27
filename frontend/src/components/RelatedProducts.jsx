import React,{useEffect,useState,useContext} from 'react'
import Title from "./Title";
import ProductItem from "./ProductItem";
import { ShopContext } from "../Context/ShopContext";
function RelatedProducts({category,subCategory}) {
    const {products} =useContext(ShopContext);
    const [related, setRelated] = useState([]);
    let productsCopy=products.slice();
      
      
     useEffect(() => {
        productsCopy=productsCopy.filter((item,index)=>(item.category===category));
      productsCopy=productsCopy.filter((item,index)=>(item.subCategory===subCategory));
      if(productsCopy.length>0)
        setRelated(productsCopy.slice(0,5));
        
        
     }, [products]);
   
  return (
    <div className='my-20'>
        <div className='text-center text-3xl py-2 '>
            <Title text1={"Related"} text2={"Collections"} />

        </div>
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-10'>
            {
                related.map((item,index)=>(  <ProductItem key={index} id={item._id} price={item.price} name={item.name} image={item.image[0]} />))
            }

        </div>

    </div>
    
  )
}

export default RelatedProducts