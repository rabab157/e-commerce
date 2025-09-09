import getAllCategories from '@/api/AllCategories'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { CategoryType } from '@/types/category.type'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Category } from './../../types/product.type';

export default async function Categories() {

  const data = await getAllCategories()
  
  return <>
<h1 className='text-center text-emerald-600 font-bold text-5xl my-6'>All Categories</h1>
<div className="container w-[80%] mx-auto my-6">
    <div className='flex flex-wrap '>


       {data?data.map((category:CategoryType)=>(
     

    <div className='w-full md:w-1/2 lg:w-1/3' >
    <div className="prod p-4">
     
 <Card className='gap-2 p-2'>
 <Link href = {`/categories/${category._id}`}>
  <CardHeader>
    <CardTitle>
      <div className=" h-[200px] relative">
  <Image
    src={category.image}
    alt="products"
    fill
    className="object-cover"
  />
</div>

    </CardTitle>
    <CardDescription className='text-emerald-600 text-center text-2xl'>{category.name}</CardDescription>
  </CardHeader>
  
  <CardFooter>
    <p className='line-clamp-1'>{category.createdAt}</p>

  </CardFooter>
 </Link>
</Card>
    </div>
     
    </div>
  )):
  <h2>error while get Category</h2>
  }
  </div>
  </div>

  </>
  
}










  // <div>
  //   {data?data.map((category:CategoryType)=>(
  //     <div>
  //       <Image src={category.image} alt="category image" width={500} height={500} />
  //       </div>
  //   )):""}
  // </div>