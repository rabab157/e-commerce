"use server"

import getMyToken from "@/utilites/getMyToken";

export default async function removeFromWishList(id:string) {
    let token = await getMyToken();
    if(!token){
       throw new Error("please login to be able to see wishList ")
    }
    
    let res =await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,{
        method:"DELETE",
        headers:{
            token,
            "Content-Type":"application/json"
        } 
        
    })

    let payload =await res.json();
    return payload
}