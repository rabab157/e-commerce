'use client';
import React, { useContext, useEffect, useState } from 'react';

import { ProductType } from '@/types/product.type';
import addToWishList from '@/WishLictActions/AddToWishList.action';
import removeFromWishList from '@/WishLictActions/removeFromWishList.action';
import { toast } from 'sonner';
import { WishListContext } from '@/context/wishListContext';

export default function HeartIcon({ id }: { id: string }) {
  const context = useContext(WishListContext);
  const [isInWishlist, setIsInWishlist] = useState(false);

  if (!context) {
    throw new Error('HeartIcon must be used within a WishListContextProvider');
  }

  const { productWishList, refreshWishlist } = context;

  useEffect(() => {
    const found = productWishList.find((product: ProductType) => product.id === id);
    setIsInWishlist(!!found);
  }, [productWishList, id]);

  async function toggleWishlist() {
    if (isInWishlist) {
      const res = await removeFromWishList(id);
      if (res.status === 'success') {
        toast.success('Removed from wishlist 💔',{
          position:"top-center",
          duration:2000
        }
        );
        await refreshWishlist(); 
      } else {
        toast.error('Failed to remove!',{
          position:"top-center",
          duration:2000
        });
      }
    } else {
      const res = await addToWishList(id);
      if (res.status === 'success') {
        toast.success('Added to wishlist ❤️',{
          position:"top-center",
          duration:2000
        });
        await refreshWishlist();
      } else {
        toast.error('Failed to add!',{
          position:"top-center",
          duration:2000
        });
      }
    }
  }

  return (
    <span onClick={toggleWishlist} className="flex justify-start p-4 cursor-pointer">
      <i
        className={`fa-solid fa-heart fa-xl transition-colors duration-200 ${
          isInWishlist ? 'text-red-600' : 'text-gray-600'
        }`}
      ></i>
    </span>
  );
}
