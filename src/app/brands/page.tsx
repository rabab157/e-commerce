import getAllBrands from '@/api/AllBrands'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { brandType } from '@/types/brand.type'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default async function Brands() {
  const res=await getAllBrands()
  
   return <>
<h1 className='text-center text-emerald-600 font-bold text-5xl my-6'>All Brands</h1>
<div className="container w-[80%] mx-auto my-6">
    <div className='flex flex-wrap '>


       {res.map((brand:brandType)=>(
     

    <div className='w-full md:w-1/2 lg:w-1/3' >
    <div className="prod p-4">
     
 <Card className='gap-2 p-2'>
 <Link href = {`/brands`}>
  <CardHeader>
    <CardTitle>
      <div className=" h-[200px] relative">
  <Image
    src={brand.image}
    alt="products"
    width={500}
    height={500}
    className="object-cover"
  />
</div>

    </CardTitle>
    <CardDescription className='text-emerald-600 text-center text-2xl'>{brand.name}</CardDescription>
  </CardHeader>
  
  <CardFooter>
    <p className='line-clamp-1'>{brand.createdAt}</p>

  </CardFooter>
 </Link>
</Card>
    </div>
     
    </div>
  ))
  
}
  </div>
  </div>

</>
}
