"use client";
import { Button } from '@/components/ui/button';
import getUserWishList from '@/WishLictActions/getWishList.action';
import React, { useEffect, useState, useContext } from 'react';
import { ProductType } from '@/types/product.type';
import Image from 'next/image';
import removeFromWishList from '@/WishLictActions/removeFromWishList.action';
import { toast } from 'sonner';
import { WishListContext } from '@/context/wishListContext';


export default function WishList() {
  const [userWishList, setUserWishList] = useState<ProductType[]>([]);
  const [removeDisable, setRemoveDisable] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const context = useContext(WishListContext);
  const refreshWishlist = context?.refreshWishlist;

  async function getWishList() {
    const res = await getUserWishList();
    if (res.status === "success") {
      setIsLoading(false);
      setUserWishList(res.data);
    }
  }

  useEffect(() => {
    getWishList();
  }, []);

  async function remveProductFromWishList(id: string) {
    setRemoveDisable(true);
    const data = await removeFromWishList(id);

    if (data.status === "success") {
      toast.success("Product removed successfully", {
        position: "top-center",
        duration: 2000,
      });

      
      if (refreshWishlist) await refreshWishlist();

      setUserWishList((prev) => prev.filter((product) => product._id !== id));
    } else {
      toast.error("Cannot remove this product now !!", {
        position: "top-center",
        duration: 2000,
      });
    }

    setRemoveDisable(false);
  }

  if (isLoading) {
    return (
      <div className='h-screen flex justify-center items-center'>
        <span className="loader"></span>
      </div>
    );
  }

  return (
    <>
    <h1 className='text-center text-emerald-600 font-bold text-5xl my-6'>Wish List ♥</h1>
      {userWishList.length > 0 ? (
        <div className='w-[80%] mx-auto my-12'>
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-16 py-3">Image</th>
                  <th scope="col" className="px-6 py-3">Product</th>
                  <th scope="col" className="px-6 py-3">Price</th>
                  <th scope="col" className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {userWishList.map((product: ProductType) => (
                  <tr
                    key={product._id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <td className="p-4">
                      <Image
                        src={product.imageCover}
                        className="w-16 md:w-32 max-w-full max-h-full"
                        alt={product.title}
                        width={500}
                        height={500}
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {product.title}
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {product.price} EGP
                    </td>
                    <td className="px-6 py-4">
                      <button
                        disabled={removeDisable}
                        onClick={() => remveProductFromWishList(product._id)}
                        className='disabled:text-slate-700 text-red-600 font-semibold cursor-pointer'
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <h1 className='text-center font-bold text-3xl my-12 text-red-800'>
          No products added yet !!
        </h1>
      )}
    </>
  );
}
