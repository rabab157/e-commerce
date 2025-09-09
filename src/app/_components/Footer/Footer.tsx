import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import React from 'react'
import  Link  from 'next/link';

export default function Footer() {
  return <>
  <div className='w-full bg-gray-100 relative bottom-0 end-0 start-0'>
    <div className='w-[80%] mx-auto p-12 '>
        <h3 className='text-2xl font-semibold '>Get The Fresh Cart App</h3>
        <p className='text-gray-600 my-4'>we will send you link ,open it to download our app</p>
        <div className='flex gap-6'>
        <Input type="email" placeholder='Email...'/>
        <Button className='!bg-emerald-600 !hover:bg-emerald-700 cursor-pointer'>Share App Link</Button>

        </div>
<ul className='flex gap-4 my-4'>
                    <Link href="https://www.facebook.com/"><li><i className='fab fa-facebook'></i></li></Link>
                    <Link href="https://www.twitter.com/"><li><i className='fab fa-twitter  '></i></li></Link>
                    <Link href="https://www.instagram.com/"><li><i className="fa-brands fa-instagram text-xl"></i></li></Link>
                    <Link href="https://www.tiktok.com/"><li><i className='fab fa-tiktok'></i></li></Link>
                    <Link href="https://www.linkedin.com/"><li><i className='fab fa-linkedin'></i></li></Link>
   </ul>
    </div> 
  </div>
  </>
}
