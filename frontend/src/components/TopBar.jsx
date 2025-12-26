import React from 'react'
import { CiUser } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";

const TopBar = () => {
  return (
    <div className='h-12 w-100% bg-black text-white'>
       <div className=' flex flex-row justify-between ml-4 mr-4 py-4'> 
        <div>
            <p>+768385368</p>
        </div>
        <div>
            <ul className='flex flex-row gap-3'>
                <li className='flex flex-row gap-2'><CiUser /><span>Login/Join</span></li>
                <li className='flex flex-row gap-2 '><CiHeart /><span>Wish List</span></li>
                <li className='flex flex-row gap-2'><IoCartOutline /><span>Shopping Cart</span></li>
            </ul>
        </div>
        
    </div>

    </div>
   
  )
}

export default TopBar