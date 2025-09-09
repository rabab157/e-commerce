
"use client"
import { Button } from '@/components/ui/button'
import { ProductType } from '@/types/product.type'
import React from 'react'
import AddBtn from '../AddBtn/AddBtn'
import HeartIcon from '../HeartIcon/HeartIcon'
import RelatedProducts from '../RelatedProducts/RelatedProducts'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from 'next/image'

export default function Details({data}:{data:ProductType}) {

  
  return (
    <>
    <div className="container w-full lg:w-[80%] mx-auto p-4 flex gap-6">
        <div className='w-2/6'>
        <div className='p-4 w-full'>
    
  <Carousel className=''>
  <CarouselContent>
    {data.images.map((img)=>
     <CarouselItem> <Image className='w-full' src={img} alt="Product image" width={500} height={500} /></CarouselItem>

    )}
   
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>

        </div>
        </div>
        <div className='w-4/6'>
        <div className='p-4'>
           <h2 className='text-2xl font-bold my-4'>{data.title}</h2>
           <p>{data.description}</p>
           <p className='text-emerald-600 my-2'>{data.category.name}</p>
           <div className='flex justify-between w-full my-4'>
      <span>{data.price}EGP</span>
      <span>{data.ratingsAverage}<i className="fa-solid fa-star text-yellow-500"></i></span>

      <HeartIcon id={data._id}/>
    </div>
       <AddBtn id ={data._id}/>
        </div>
        </div>
    </div>
    <RelatedProducts product={data} />
    </>
  )
}
