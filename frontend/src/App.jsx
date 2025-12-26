import React from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Tops from './pages/Tops'
import Jwelbead from './pages/Jwelbead'
import Gifts from './pages/Gifts'
import Sale from './pages/Sale'
import Bottoms from './pages/Bottoms'
import Bags from './pages/Bags'
import Dresses from './pages/Dresses'
//import Product from './pages/product'
//import Cart from './pages/Cart'
import Orders from './pages/Orders'
import Footer from './components/Footer'
import Product from './pages/Product'
import { ToastContainer, toast } from 'react-toastify';
import Cart from './pages/Cart'
import PlaceOrder from './pages/PlaceOrder'
import Login from './pages/Login'

const App = () => {
  return (
    <>
    <ToastContainer />
    <TopBar  />
    <div className='px-4 sm:px-[5vw] md:px-7vw lg:px-[9vw ]'>
      
      <Navbar />
      <hr />
      
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/dresses' element={<Dresses />} />
        <Route path='/tops' element={<Tops />} />
        <Route path='/jwelbead' element={<Jwelbead />} />
        <Route path='/gifts' element={<Gifts />} />
        <Route path='/sale' element={<Sale />} />
        <Route path='/bottoms' element={<Bottoms />} />
        <Route path='/bags' element={<Bags />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/orders' element={<Orders />} />
        <Route path='/place-order' element={<PlaceOrder />} />
        <Route path='/login' element={<Login />}/>
      </Routes>
      <Footer />
    </div>
    </>
  )
}

export default App