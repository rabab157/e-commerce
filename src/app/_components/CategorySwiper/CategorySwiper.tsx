"use client"
import React from 'react'
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image';
import { CategoryType } from '@/types/category.type';
export default function CategorySwiper({data} :{data:CategoryType[]}) {
  
  return (
    <>
    <div className='w-[80%] mx-auto'>
    <h1 className='font-semibold text-emerald-500 text-2xl my-2'>Shop popular Categories</h1>
          <Swiper
      spaceBetween={0}
      slidesPerView={7}
      modules={[Autoplay]}
      autoplay={{delay:2000}}
    >
        {data.map((category:CategoryType)=>(
        <SwiperSlide key={category._id}>
        <Image alt="sliderImage" src={category.image} width={500} height={500} className='w-full object-cover h-[150px] ' />
       <p className='text-bold text-center  '>{category.name}</p>
        </SwiperSlide>
        ))}
      
      
    </Swiper>
    </div>
    </>
  )
}
