import getProducts from '@/api/Products.api'
import React from 'react'
import SingleProduct from '../SingleProduct/SingleProduct'
import { ProductType } from '@/types/product.type'

export default async function AllProducts() {
    const data=await getProducts()
  return (
   <>
  <div className="container w-[80%] mx-auto my-6">
    <div className='flex flex-wrap '>

  {data.map((currentProduct:ProductType)=>(
    
    <SingleProduct key={currentProduct.id} product={currentProduct}/>
  ))}

  </div>
  </div>
  </>
  )
}
