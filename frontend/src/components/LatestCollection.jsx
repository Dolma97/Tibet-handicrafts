import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import HeaderOne from './HeaderOne'
import ProductItem from './ProductItem'

const LatestCollection = () => {
    //importing from context folder
   const {products} =  useContext(ShopContext)
   //for the latest products
   const [latestProducts, setLatestProducts] = useState([])

   useEffect(()=>{
    setLatestProducts(products.slice(0,5));
   },[])
    
  return (
    <div className='my-10'>
        <div className='flex flex-none text-center py-8 text-3xl pr-5'>
            <HeaderOne text1={'LATEST'} text2={'COLLECTION'} />
  
        </div>

        {/* rendering products */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6 '>
            {
                latestProducts.map((item,index)=>(
                     <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
                ))
            }

        </div>

    </div>
  )
}

export default LatestCollection