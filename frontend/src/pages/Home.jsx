import React from 'react';
//import { products } from '../assets/assets';
import LatestCollection from '../components/LatestCollection';
import BestSellers from '../components/BestSellers';


const Home = () => {
  return (
    <div>
      <LatestCollection />
      <BestSellers />
      
    </div>
  )
};

export default Home;