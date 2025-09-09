"use server"

import getMyToken from "@/utilites/getMyToken";
import { jwtDecode } from "jwt-decode";

export default async function UserOrders() {
try{
    const token=await getMyToken();
if (!token){
    throw new Error("Token not found");
}
 const decodedToken:{id:string} = jwtDecode(token)
 const {id}=decodedToken

const res =fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${id}`,{
    method:"GET",

});
const payload = (await res).json(); 

return payload
}
catch(err){
    return err
}
}