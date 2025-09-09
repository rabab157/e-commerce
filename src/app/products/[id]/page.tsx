import getSubOfCategory from '@/api/getSubOfCategory.api';
import selectedProduct from '@/api/SelectedProduct';
import Details from '@/app/_components/Details/Details';
import React from 'react'

export default async function ProductDetails({params}:{params:Promise<{id:string}>}) {
    const {id}= await params;
const data=await selectedProduct(id);

  return (
    <>
    <Details data={data}/>
    </>
  )
}
