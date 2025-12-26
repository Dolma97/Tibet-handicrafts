import React from 'react'
import logo from '../assets/logo.png'
import { IoIosPhonePortrait } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
         {/*  1st    */}
        <div>
            <img className='mb-5 w-40' src={logo} slt="" />
            <p className='w-full md:w-2/3 text-gray-600 leading-6'>This is your wardrope<br /> make it even stylish <br />Order NOw</p>
        </div>
         {/*  2nd    */}
         <div>
          <p className='text-xl font-medium mb-5'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy policy</li>
          </ul>
            
        </div>
         {/*  3rd   */}
         <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul>
              <li className='flex flex-row gap-2 m-3' ><IoIosPhonePortrait /> +977 9801985745</li>
              <li className='flex flex-row gap-2 p-3'><MdOutlineEmail />  tibethandicrafts@gmail.com</li>
              <li className='flex flex-row gap-2 p-3'> <FaLocationDot /> 384 Forest Ave, Suite #5 Laguna Beach, CA 92651</li>


             
            </ul>
        </div>
        </div>
        <div>
          <hr />
          <p className='py-5 text-sm text-center' >Terms & conditions| Privacy policy
          ©2025 All right reserved</p>
        </div>
    </div>
  )
}

export default Footer