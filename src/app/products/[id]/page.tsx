import getSubOfCategory from '@/api/getSubOfCategory.api';
import selectedProduct from '@/api/SelectedProduct';
import Details from '@/app/_components/Details/Details';
import React from 'react'

export default async function ProductDetails({params}:{params:Promise<{id:string}>}) {
    let {id}= await params;
let data=await selectedProduct(id);

  return (
    <>
    <Details data={data}/>
    </>
  )
}
