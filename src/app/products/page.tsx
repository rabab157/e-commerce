import React from 'react'
import getProducts from '@/api/Products.api'
import SingleProduct from '../_components/SingleProduct/SingleProduct';
import AllProducts from '../_components/AllProducts/AllProducts';

export default async function Products() {

  return (
    <>
    <h1 className='text-center text-emerald-600 font-bold text-5xl my-6'>All Broducts</h1>
    <AllProducts/>
    </>
  )
}
