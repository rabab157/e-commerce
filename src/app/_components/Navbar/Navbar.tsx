"use client"
import Link from 'next/link'
import React, { useContext } from 'react'
import  Image  from 'next/image';
import {signOut, useSession} from "next-auth/react"
import { CartContext } from '@/context/CartContext';
import logo from "../../../../public/images/freshcart-logo.svg"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Navbar() {
   const context = useContext(CartContext);
   
     if (!context) {
       throw new Error("AddBtn must be used within a CartContextProvider");
     }
   
     const { numberOfCartItem } = context;
   

function logout(){
    signOut({callbackUrl:"/login"})
}

    const {data:session,status}=useSession()
  return (
    <>
    <nav className='bg-gray-100 text-gray-500'>
        <div className="container w-full lg:w-[90%] mx-auto p-4 flex flex-col lg:flex-row gap-8 items-center justify-center">
            <div className="left">
                <ul className='flex gap-3 lg:gap-6 items-center justify-between'>
                <li className='text-2xl flex'><Link href='/'><Image src={logo} alt="FreshCart"/></Link></li>
                    <li><Link href="/">Home</Link></li>
                    
                     
                    <li><Link href="/products">Products</Link></li>
                    <li><Link href="/categories">Categories</Link></li>
                    <li><Link href="/brands">Brands</Link></li>
                </ul>
            </div>
            <div className="right">
                <ul className='flex gap-4 '>
                    <Link href="https://www.facebook.com/"><li><i className='fab fa-facebook text-black'></i></li></Link>
                    <Link href="https://www.twitter.com/"><li><i className='fab fa-twitter text-black'></i></li></Link>
                    <Link href="https://www.instagram.com/"><li><i className="fa-brands fa-instagram text-black"></i></li></Link>
                    <Link href="https://www.tiktok.com/"><li><i className='fab fa-tiktok text-black'></i></li></Link>
                    <Link href="https://www.linkedin.com/"><li><i className='fab fa-linkedin text-black'></i></li></Link>
                    {!session ? <>
                    <li><Link href="/register">Register</Link></li>
                    <li><Link href="/login">Login</Link></li>
                    </> :<>


<DropdownMenu>
  <DropdownMenuTrigger> {session&&<li>Hi {session.user.name} <i className="fa-solid fa-angle-down"></i></li>}</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem><Link className='relative ' href="/cart">Cart {numberOfCartItem>0&&(
                        <span className='absolute top-[-10px] end-[-10px] flex size-4 justify-center items-center rounded-full bg-white text-emerald-600'>{numberOfCartItem}</span>
                     )}</Link></DropdownMenuItem>
    <DropdownMenuItem><Link href="/wishlist">Wish list♥</Link></DropdownMenuItem>
    <DropdownMenuItem><Link href="/allorders">All Orders</Link></DropdownMenuItem>
    <DropdownMenuItem><Link href="/changepassword">Change Password</Link></DropdownMenuItem>
    <DropdownMenuItem><span className='cursor-pointer' onClick={logout}>SignOut</span></DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

                   
                    </>
                    }
                </ul>
            </div>
        </div>
    </nav>
    </>
  )
}
