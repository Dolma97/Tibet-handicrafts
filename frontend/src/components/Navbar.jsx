import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { IoHomeSharp } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { ImCart } from "react-icons/im";
import { assets } from "../assets/assets";
import { FaRegUser } from "react-icons/fa6";
import { IoMenu } from "react-icons/io5";
import { useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { ShopContext } from "../context/ShopContext";



const Navbar = () => {
  const navigate = useNavigate();

  const [visible, setVisible] = useState(false)

  const { search, setSearch, showSearch, setShowSearch, getCartCount} = useContext(ShopContext);

  return (
    <div className="flex items-center justify-between py-5 font-medium ">
      <div className="w-36 ">
        <img onClick={() => navigate("/")} src={assets.logo} />
      </div>
      <div>
        <ul className="hidden sm:flex gap-5 text-sm ">
          <NavLink to="/" className='flex flex-col items-center gap-1'>
            <p >
              <IoHomeSharp />
            </p>
            <hr className="w-4/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/dresses" className='flex flex-col items-center gap-1'>
            <p>DRESSES</p>
            <hr className="w-4/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/bottoms" className='flex flex-col items-center gap-1'>
            <p>BOTTOMS</p>
            <hr className="w-4/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/tops" className='flex flex-col items-center gap-1'>
            <p>TOPS</p>
            <hr className="w-4/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/bags" className='flex flex-col items-center gap-1'>
            <p>BAGS</p>
            <hr className="w-4/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/jwelbead" className='flex flex-col items-center gap-1'>
            <p>BEADS & JEWELLERY</p>
            <hr className="w-4/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/gifts" className='flex flex-col items-center gap-1'>
            <p>GIFTS</p>
            <hr className="w-4/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/sale" className='flex flex-col items-center gap-1'>
            <p>SALE</p>
            <hr className="w-4/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
        </ul>
      </div>
      <div className="flex items-center gap-6 ">
        <div className="relative">
          <input className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-3 pr-28 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow" type="text" placeholder="search for products" />
          <button className="absolute top-1 right-1 flex items-center rounded bg-slate-800 py-1 px-2.5 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:shadow focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none">
            <FaSearch />

          </button>
          
        </div>

        <div className="group relative">
          <Link to={'/login'}><FaRegUser /></Link>
          <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
          <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
            <p className="cursor-pointer hover:text-black">My Profile</p>
            <p className="cursor-pointer hover:text-black">Orders</p>
            <p className="cursor-pointer hover:text-black">Logout</p>

          </div>

        </div>

        </div>
        <div>
          <Link to='/cart' className="relative">
           <ImCart />
           <p className="absolute right-[-5px] bottom-[-5px] w-3 text-center leading-4 bg-black text-white aspect-sqaure rounded-full text-[8px]">{getCartCount()}</p>
          
          </Link>

          
          

        </div>
        <IoMenu onClick={()=>setVisible(true)} className="w-5 cursor-pointer sm:hidden" />
      </div>
      {/* side bar menu for mobile screen */}
      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
          <div className="flex flex-col">
            <div onClick={()=>setVisible(false)} className="flex items-center gap-4 p-3 cursor pointer">
              <RiArrowDropDownLine className="h-4 rotate-180" />
              <p>Back</p>

                </div>

                <NavLink onClick={()=>{setVisible(false)}} className='py-2 pl-6 ' to='/'><IoHomeSharp /></NavLink>
                <NavLink onClick={()=>{setVisible(false)}} className='py-2 pl-6 ' to='/dresses'>DRESSES</NavLink>
                <NavLink onClick={()=>{setVisible(false)}} className='py-2 pl-6 ' to='/bottoms'>BOTTOMS</NavLink>
                <NavLink onClick={()=>{setVisible(false)}} className='py-2 pl-6 ' to='/tops'>TOPS</NavLink>
                <NavLink onClick={()=>{setVisible(false)}} className='py-2 pl-6 '  to='/bags'>BAGS</NavLink>
                <NavLink onClick={()=>{setVisible(false)}} className='py-2 pl-6 '  to='/jwelbead'>BEADS & JEWELLERY</NavLink>
                <NavLink onClick={()=>{setVisible(false)}} className='py-2 pl-6 '  to='/gifts'>GIFTS</NavLink>
                <NavLink onClick={()=>{setVisible(false)}} className='py-2 pl-6 '  to='/sale'>SALE</NavLink>
               

          

          </div>
      </div>
    </div>
  );
};

export default Navbar;
