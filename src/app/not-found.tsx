
import React from 'react'
import  Image  from 'next/image';
import image1 from"../../public/images/error.svg"

export default function NotFound() {
  return (
    <div className='w-[80%] mx-auto flex justify-center items-center'>
      <Image  src={image1} alt="eroooooooor" />
    </div>
  )
}
