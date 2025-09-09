"use client"

import ClearCart from '@/CartActions/clearCart.action'
import getLoggedUserCart from '@/CartActions/getUserCart.action'
import removeItemFromCart from '@/CartActions/removeCartItem.action'
import UpdateCartQuantity from '@/CartActions/updataCartQuantity.action'
import { Button } from '@/components/ui/button'
import { CartContext } from '@/context/CartContext'
import { CartProductType } from '@/types/cart.type'
import Link from 'next/link'
import React, { useContext, useEffect, useState } from 'react'
import { toast } from 'sonner'


export default function Cart() {
const context = useContext(CartContext);
   
     if (!context) {
       throw new Error("AddBtn must be used within a CartContextProvider");
     }
   
     const { numberOfCartItem ,setnumberOfCartItem} = context;
 
  const [products ,setProducts]=useState([])
  const [isLoading ,setisLoading]=useState(true)
  const [removeDisable ,setremoveDisable]=useState(false)
  const [updateDisable ,setupdateDisable]=useState(false)
  const [updateLoading ,setupdateLoading]=useState(false)
  const [productId ,setproductId]=useState("")
  const [total ,settotal]=useState(0)
 
async function getusercart(){

try{
    const res =await getLoggedUserCart()
   if (res.status==="success"){
    // set state
    
    settotal(res.data.totalCartPrice)
    setProducts(res.data.products);
    
      setisLoading(false);
   }
}
  
  catch(err){
  setisLoading(false);
  }
} 

async function deleteProduct(id: string) {
  setremoveDisable(true);
  setupdateDisable(true);

  try {
    const res = await removeItemFromCart(id);

    if (res.status === "success") {
      toast.success("Product deleted successfully", {
        position: "top-center",
        duration: 2000,
      });
      let sum=0;
      res.data.products.forEach((product:CartProductType)=>{
        sum+=product.count;
      });
      setnumberOfCartItem(sum)
      getusercart()
      setProducts(res.data.products);
      setremoveDisable(false);
      setupdateDisable(false);
    } else {
      toast.error("Can't delete this product now!", {
        position: "top-center",
        duration: 2000,
      });
    }
  } catch (err) {
    toast.error("An error occurred!", {
      position: "top-center",
      duration: 2000,
    });
    setremoveDisable(false);
      setupdateDisable(false);
  // } finally {
    
  //   setremoveDisable(false);
  //   setupdateDisable(false);
  // }
}}

async function updateProduct(id:string ,count:string,sign:string){
  setproductId(id)
setupdateDisable(true)
setupdateLoading(true)
setremoveDisable(true)
    const res =await UpdateCartQuantity(id,count)
   if (res.status==="success"){
    toast.success("Quantity updated succefully",{
       position:"top-center",duration:2000
    });
    if(sign==="+"){

      setnumberOfCartItem(numberOfCartItem+1)
    }
    else if(sign==="-"){
      setnumberOfCartItem(numberOfCartItem-1)

    }
    getusercart()
    setProducts(res.data.products);
    setupdateDisable(false)
    setupdateLoading(false)
    setremoveDisable(false)
    
   }
    else{
     toast.error("Can not update the Quantity now !!",{
       position:"top-center",duration:2000
    })
    setupdateDisable(false)
    setupdateLoading(false)
    setremoveDisable(false)
  }

  
} 

async function clear(){
  const res=await ClearCart()
  if(res.message==="success"){
  setProducts([]);
  setnumberOfCartItem(0)
  getusercart()
  }
}

useEffect(()=>{
  getusercart()
},[])

if(isLoading){
  return <div className='h-screen flex justify-center items-center'>
        <span className="loader"></span></div>
}

  return <>
  <h1 className='text-center text-emerald-600 font-bold text-5xl my-6'>Cart Shop</h1>
  {products.length>0 ?
  <div className='w-[80%] mx-auto  my-12'>
    <div className='flex justify-between items-center'>
      <h3 className='text-emerald-600 font-semibold'>Total Price : {total} EGP</h3>
      <span onClick={clear} className='text-red-700 hover:text-red-900 cursor-pointer my-4 font-semibold' >Clear Cart</span>
    </div>
<div className="relative overflow-x-auto shadow-md sm:rounded-lg">
  <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" className="px-16 py-3 text-center">
          Image
        </th>
        <th scope="col" className="px-4 py-3 text-center">
          Product
        </th>
        <th scope="col" className="px-4 py-3 text-center">
          Qty
        </th>
        <th scope="col" className="px-4 py-3 text-center">
          Price
        </th>
        <th scope="col" className="px-4 py-3 text-center">
          Action
        </th>
      </tr>
       </thead>
       <tbody>
        
  {products.map((product:CartProductType)=>
  
   <tr key={product._id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
        <td className="p-4">
          <img src={product.product.imageCover} className="w-16 md:w-32 max-w-full max-h-full" alt="Apple Watch" />
        </td>
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
          {product.product.title}
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center">
            <button disabled={updateDisable} onClick={()=>updateProduct(product.product.id,`${product.count-1}`,"-")} className="disabled:text-2xl disabled:bg-slate-700 disabled:text-white disabled:p-2  disabled:rounded-2xl inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
              <span className="sr-only">Quantity button</span>
              <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h16" />
              </svg>
            </button>
            <div>
              {product.product.id===productId?(
                updateLoading ?<i className="fa-solid fa-spinner fa-spin"></i>:<span>{product.count}</span>
              ):(<span>{product.count}</span>)}
            
            </div>
            <button disabled={updateDisable} onClick={()=>updateProduct(product.product.id,`${product.count+1}`,"+")} className="disabled:text-2xl disabled:bg-slate-700 disabled:text-white disabled:p-2  disabled:rounded-2xl inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
              <span className="sr-only">Quantity button</span>
              <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 1v16M1 9h16" />
              </svg>
            </button>
          </div>
        </td>
        <td className="px-6 py-4 font-semibold text-emerald-600 dark:text-white">
          {product.price*product.count}EGP
        </td>
        <td className="px-6 py-4">
         <button disabled={removeDisable} onClick={()=>deleteProduct(product.product.id)} className='disabled:text-slate-700   text-red-600 font-semibold cursor-pointer '>Remove <i className="text-red-600 fa-solid fa-trash"></i></button>
        </td>
      </tr>
  )}
   
    </tbody>
  </table>
</div>
<div className='w-full flex justify-center my-5'>
   <Link href={"/order"}>
   <Button className=' bg-emerald-600 hover:bg-emerald-700 px-12' >Order Now</Button>
   </Link>
   
</div>


  </div>
  :<h1 className='text-center font-bold text-3xl my-12 text-red-800'>No products added yet !!</h1>}
  </>
}
