"use server";

import getLoggedUserCart from "@/CartActions/getUserCart.action";
import getMyToken from "@/utilites/getMyToken";

export default async function changeMyPassword(currentPassword: string, password: string, rePassword: string) {
 
    const token = await getMyToken();

    if (!token) {
      throw new Error("Token not found");
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/users/changeMyPassword`, {
        method: "PUT",
        headers: {
            token, 
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
                currentPassword,
                password,
                rePassword,
        }),
    });
    
    const payload = await res.json();
    return payload;
}



