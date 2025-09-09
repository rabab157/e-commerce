"use client"
import { useEffect, useState } from 'react'
import { ProductType, Subcategory } from '@/types/product.type'
import getProducts from '@/api/Products.api'
import Link from 'next/link'

export default function RelatedProducts({ product }: { product: ProductType }) {
  const [related, setRelated] = useState<ProductType[]>([])

  useEffect(() => {
    const fetchRelated = async () => {
      const subcategoryId = product.subcategory[0]?._id
      if (!subcategoryId) return

      const data = await getProducts()

     

      const relatedProducts = data
        .filter((p: ProductType) =>
          p.subcategory.some(
            (sub: Subcategory) =>
              sub._id === subcategoryId && p._id !== product._id
          )
        )
        .slice(0, 6)

      setRelated(relatedProducts)
    }

    fetchRelated()
  }, [product])

  return (
    <div className='container mx-auto my-8'>
      <h3 className='text-3xl font-semibold mb-4 text-center text-emerald-600 my-5'>Related Products</h3>
      <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4'>
        {related.map((p) => (
            <div className='w-[90%] mx-auto'>
             <Link href = {`/products/${p._id}`}>

          <div key={p._id} className='border p-2 rounded shadow'>
            <img src={p.imageCover} alt={p.title} className='w-full h-40 object-cover' />
            <h4 className='text-sm font-bold mt-2'>{p.title}</h4>
            <p className='text-emerald-600'>{p.price} EGP</p>
          </div>
             </Link>
            </div>
        ))}
      </div>
    </div>
  )
}
