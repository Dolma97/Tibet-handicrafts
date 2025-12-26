import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { MdArrowForwardIos } from "react-icons/md";
import HeaderOne from '../components/HeaderOne';
import ProductItem from '../components/ProductItem';

const Dresses = () => {
  const { products } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([])
  const [sortType, setSortType] = useState('relevant')

  useEffect(() => {
    // First filter by dresses subcategory
    let dressesProducts = products.filter(product => 
      product.subCategory && product.subCategory.toLowerCase() === "dresses"
    );
    
    // Then apply additional filters if any
    if (category.length > 0) {
      dressesProducts = dressesProducts.filter(item => category.includes(item.category));
    }
    
    setFilterProducts(dressesProducts);
  }, [products, category]);

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

  const sortProduct = () => {
    let fpCopy = [...filterProducts];

    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b) => (a.price - b.price)));
        break;
      case 'high-low':
        setFilterProducts(fpCopy.sort((a, b) => (b.price - a.price)));
        break;
      default:
        // Just maintain the current filter
        break;
    }
  }

  useEffect(() => {
    sortProduct();
  }, [sortType])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* Filter options */}
      <div className='min-w-60'>
        <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>
          FILTERS
          <MdArrowForwardIos className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} />
        </p>
        
        {/* Category filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3' type='checkbox' value={'men'} onChange={toggleCategory} />Men's Dresses
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type='checkbox' value={'women'} onChange={toggleCategory} />Women's Dresses
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type='checkbox' value={'kids'} onChange={toggleCategory} />Kids' Dresses
            </p>
          </div>
        </div>

        {/* Sort by option */}
        <div className='flex flex-col gap-2 text-sm font-light text-gray-700 mt-10'>
          <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>
      </div>

      {/* Right side - products */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <HeaderOne text1={'All'} text2={'DRESSES'} />
        </div>

        {/* Product grid */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filterProducts.length > 0 ? (
            filterProducts.map((item, index) => (
              <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
            ))
          ) : (
            <p className="col-span-full text-center py-10">No dresses found.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dresses