import React, { useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useState } from 'react';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';


const Collection = () => {

 
  const {products,search,showSearch} = useContext(ShopContext);
  const [showFilter,setShowFilter]=useState();
  const [filterProducts,setFilterProducts]=useState([]);
  const[category,setCategory]=useState([]);
  const[subCategory,setSubCategory]=useState([]);
  const[sortType,setSortType]=useState("relevant");

  const toggleCategory=(event)=>{
    if(category.includes(event.target.value)){
      setCategory(previous=>previous.filter(item=>item!==event.target.value))
    }else{
      setCategory(previous=>[...previous,event.target.value])
    }
  }

  const toggleSubCategory=(event)=>{
    if(subCategory.includes(event.target.value)){
      setSubCategory(previous=>previous.filter(item=>item!==event.target.value))
    }
    else{
      setSubCategory(previous=>[...previous,event.target.value])
    }
  }

  const applyFilter=()=>{
    let productsCopy = products.slice();

    if(showSearch && search){
      productsCopy=productsCopy.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if(category.length>0){
      productsCopy = productsCopy.filter((item)=>category.includes(item.category))
    }
    if(subCategory.length>0){
      productsCopy = productsCopy.filter((item)=>subCategory.includes(item.subCategory))
    }
    setFilterProducts(productsCopy)
  }

  const sortProducts=()=>{
    let filterProductCopy = filterProducts.slice();

    if (sortType === "low-high") {
      setFilterProducts(filterProductCopy.sort((a,b) => a.price - b.price))
  } else if (sortType === "high-low") {
      setFilterProducts(filterProductCopy.sort((a,b) => b.price - a.price))
  } else {
      setFilterProducts(filterProductCopy)
  }
  }
 
 useEffect(()=>{
   applyFilter();
 },[category,subCategory,products,search,showSearch])


 useEffect(()=>{
   sortProducts();
 },[sortType])



  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-top'>


      {/* Filter Options */}

      <div className='min-w-60'>
        <p onClick={()=>setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS</p>
        <img className={`h-3 sm:hidden ${showFilter?"rotate-90":""}`} src={assets.dropdown_icon} alt="" />

        {/* Category Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter?"":"hidden"} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3' value={"Men"} onChange={toggleCategory}/>Men
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3' value={"Women"} onChange={toggleCategory}/>Women
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3' value={"Kids"} onChange={toggleCategory}/>Kids
            </p>
          </div>
        </div>

        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter?"":"hidden"} sm:block`}>
          <p className='mb-3 text-sm font-medium'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input onChange={toggleSubCategory} type="checkbox" className='w-3' value={"Topwear"}/>Topwear
            </p>
            <p className='flex gap-2'>
              <input onChange={toggleSubCategory} type="checkbox" className='w-3' value={"Bottomwear"}/>Bottomwear
            </p>
            <p className='flex gap-2'>
              <input onChange={toggleSubCategory} type="checkbox" className='w-3' value={"Winterwear"}/>Winterwear
            </p>
          </div>
        </div>

      </div>

      {/* Right Side */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={"LATEST"} text2={"COLLECTION"}></Title>
          {/* Product Sort */}
          <select onChange={(event)=>setSortType(event.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relevant">Sort By: Relevant</option>
            <option value="low-high">Sort By: Low to High</option>
            <option value="high-low">Sort By: High to Low</option>
          </select>
        </div>

        {/* Map Products */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            filterProducts.map((item,index)=>(
              <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}></ProductItem>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Collection