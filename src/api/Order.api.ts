"use server";

import getLoggedUserCart from "@/CartActions/getUserCart.action";
import getMyToken from "@/utilites/getMyToken";

export default async function Order(details: string, phone: string, city: string) {
  try {
    const token = await getMyToken();

    if (!token) {
      throw new Error("Token not found");
    }

   const data=await getLoggedUserCart();
   if(data.status==="success"){
    const {cartId} =data
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`, {
        method: "POST",
        headers: {
            token, 
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            shippingAddress: {
                details,
                phone,
                city,
            },
        }),
    });
    
    const payload = await res.json();
  
    return payload;
}

  } catch (err: any) {
    console.error("Order Error:", err);
    return { status: "error", message: err.message || "Unknown error" };
  }
}
