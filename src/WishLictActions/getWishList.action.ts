"use server"

import getMyToken from "@/utilites/getMyToken";

export default async function getUserWishList() {
    let token = await getMyToken();
    if(!token){
       throw new Error("please login to be able to see wishList ")
    }
    
    let res =await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`,{
        method:"GET",
        headers:{
            token,
            "Content-Type":"application/json"
        }
        
    })
    let payload =await res.json();
    return payload
}