import React,{useContext} from 'react'
import {Link} from "react-router-dom";
import {ShopContext} from "../Context/ShopContext"
function ProductItem({id,image,name,price}) {
  const {currency}=useContext(ShopContext)
  return (
    <Link className='cursor-pointer text-gray-700' to={`product/${id}`}>
      <div className='overflow-hidden'>
        <img src={Array.isArray(image) ? image[0] : image}  className='hover:scale-110 transition ease-in-out' alt="" />


      </div>
      <p className='text-sm pt-3 pb-1'>
        {name}
      </p>
      <p className='font-medium text-sm text-gray-900'>{currency}{price}</p>
    </Link>
  )
}

export default ProductItem
