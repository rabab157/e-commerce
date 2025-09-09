// WishListContext.tsx
'use client';
import React, { createContext, useEffect, useState } from 'react';
import getUserWishList from '@/WishLictActions/getWishList.action';
import { ProductType } from '@/types/product.type';

interface WishListContextType {
  productWishList: ProductType[];
  refreshWishlist: () => Promise<void>; // علشان تحدثي القائمة بعد الإضافة
}

export const WishListContext = createContext<WishListContextType | null>(null);

export default function WishListContextProvider({ children }: { children: React.ReactNode }) {
  const [productWishList, setProductWishList] = useState<ProductType[]>([]);

  const refreshWishlist = async () => {
    try {
      const res = await getUserWishList();
      if (res?.data) {
        setProductWishList(res.data);
      }
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    }
  };

  useEffect(() => {
    refreshWishlist();
  }, []);

  return (
    <WishListContext.Provider value={{ productWishList, refreshWishlist }}>
      {children}
    </WishListContext.Provider>
  );
}
