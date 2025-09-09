// app/orders/page.tsx

import UserOrders from '@/api/UserOrders'
import { CartItem, OrderType } from '@/types/order.type'
import Image from 'next/image'
import React from 'react'

export default async function Page() {
  const res = await UserOrders()

  return (
    <>
      <h1 className='text-center text-emerald-600 font-bold text-5xl my-6'>
        All Orders
      </h1>

      {res?.data?.length > 0 ? (
        <div className='w-[90%] mx-auto my-12 space-y-12'>
          {res.data.map((order: OrderType) => (
            <div key={order._id} className='relative overflow-x-auto shadow-md sm:rounded-lg border border-gray-200'>
              <div className="flex justify-between">
                <h3 className='text-emerald-600 font-semibold text-xl p-4'>
                Total Price: {order.totalOrderPrice} EGP
              </h3>
              <span className='text-gray-600 font-semibold text-2xs p-4'>
                Created At: {order.createdAt}
              </span>
              </div>


              <table className="w-full text-sm text-center text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th className="px-4 py-3">Image</th>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Qty</th>
                    <th className="px-4 py-3">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {order.cartItems.map((item: CartItem) => (
                    <tr
                      key={`${order._id}-${item._id || item.product._id}`}
                      className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                      <td className="p-4">
                        <Image
                          src={item.product.imageCover}
                          alt={item.product.title}
                          width={80}
                          height={80}
                          className="object-cover mx-auto"
                        />
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {item.product.title}
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {item.count}
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {item.price} EGP
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      ) : (
        <h2 className='text-center font-bold text-3xl my-12 text-red-800'>
         You haven't placed any orders yet !!
        </h2>
      )}
    </>
  )
}
