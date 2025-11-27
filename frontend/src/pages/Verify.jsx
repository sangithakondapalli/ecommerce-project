import React, { useContext ,useEffect} from 'react'
import { ShopContext } from '../Context/ShopContext'
import { useSearchParams } from 'react-router-dom';

import {toast} from 'react-toastify'
import axios from "axios"

function Verify() {
    const {navigate,token,setCartItems,backendUrl}=useContext(ShopContext);
    const [SearchParams, setSearchParams] = useSearchParams();
    const success=SearchParams.get('success')
    const orderId=SearchParams.get('orderId')
    const verifyPayment=async()=>{
        try{
            if(!token){
                  return null;
            }
            const response = await axios.post(
  `${backendUrl}/api/order/verifyStripe`, // properly construct URL
  { success, orderId },
  {
    headers: {
      Authorization: `Bearer ${token}`, // better practice
    },
  }
);

            if(response.data.success){
                  setCartItems({});
                  navigate("/orders");
            }
            else{
                navigate("/cart");
            }

        }
        catch(error){
            console.log(error);
            toast.error(error.message);


        }

    }
    useEffect(() => {
        verifyPayment()
    }, [token]);

}

export default Verify