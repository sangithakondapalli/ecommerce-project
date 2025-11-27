import React,{useContext,useEffect,useState} from 'react'
import {assets} from '../assets/assets'
import {ShopContext} from "../Context/ShopContext"
import {useLocation} from "react-router-dom"
function SearchBar() {
    const {search,setSearch,showSearch,setShowSearch}=useContext(ShopContext)
    const [visible, setVisible] = useState(false);
    const location=useLocation();
    useEffect(() => {
        if(location.pathname.includes('collection')){
            setVisible(true);
        }
        else{
            setVisible(false);
        }

        
    }, [location.pathname]);


  return (
    showSearch&&visible ?<div className='bg-gray-50 text-center border-t border-b  border-gray-50 py-3'>
        <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 rounded-full w-3/4 sm:w-1/2'>
           <input type="text" placeholder="Search" value={search} onChange={(e)=>setSearch(e.target.value)} className='outline-none flex-1 bg-inherit text-sm' />
            <img src={assets.search_icon} className='w-4' />
        </div>
           <img onClick={()=>setShowSearch(false)} src={assets.cross_icon} className='inline w-3 cursor-pointer ml-2' />
       

    </div>:null
  )
}

export default SearchBar
