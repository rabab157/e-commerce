"use client";

import AddToCart from '@/CartActions/addToCart.action';
import { Button } from '@/components/ui/button';
import { CartContext } from '@/context/CartContext';
import React, { useContext } from 'react';
import { toast } from 'sonner';

export default function AddBtn({ id }: { id: string }) {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("AddBtn must be used within a CartContextProvider");
  }

  const { numberOfCartItem, setnumberOfCartItem } = context;

  async function checkAddProduct(id: string) {
    const res = await AddToCart(id);
    if (res.status === "success") {
      toast.success('Product Added successfully', {
        position: "top-center",
        duration: 4000,
      });
      setnumberOfCartItem(numberOfCartItem + 1);
    } else {
      toast.error(res.message, {
        position: "top-center",
        duration: 4000,
      });
    }
  }

  return (
    <Button onClick={() => checkAddProduct(id)} className='cursor-pointer w-full my-2 !bg-emerald-600 hover:!bg-emerald-700'>
      Add to cart
    </Button>
  );
}
