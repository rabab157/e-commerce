"use server"

import getMyToken from "@/utilites/getMyToken";

export default async function removeFromWishList(id:string) {
    const token = await getMyToken();
    if(!token){
       throw new Error("please login to be able to see wishList ")
    }
    
    const res =await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,{
        method:"DELETE",
        headers:{
            token,
            "Content-Type":"application/json"
        } 
        
    })

    const payload =await res.json();
    return payload
}