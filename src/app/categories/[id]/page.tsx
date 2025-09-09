
import React from 'react'

import Image from 'next/image';
import { subcategory } from '@/types/subcategory.type';
import getSubOfCategory from '@/api/getSubOfCategory.api';

export default async function CategoryDetails({params}:{params:Promise<{id:string}>}) {
    const {id}=await params;
    const res =await getSubOfCategory(id)
    


   
  return <>
  <div>
    {res.map((category:subcategory) => (
    <h2 className='text-center text-4xl my-12 text-emerald-600'>{category.name}</h2>
    
      
    )) 
  }
  </div>
  </>
}
