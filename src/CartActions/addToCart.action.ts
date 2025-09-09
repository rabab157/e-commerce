"use server"

import getMyToken from "@/utilites/getMyToken";

export default async function AddToCart(id:string) {
try{
    let token=await getMyToken();
if (!token){
    throw new Error("Token not found");
}
let res =fetch(`https://ecommerce.routemisr.com/api/v1/cart`,{
    method:"POST",
    headers:{
            token,
            "Content-Type":"application/json"
        },
    body:JSON.stringify({productId :id})
    
});
let payload = (await res).json();  
return payload
}
catch(err){
    return err
}
}