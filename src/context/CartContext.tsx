"use client";

import { createContext, useEffect, useState, ReactNode, Dispatch, SetStateAction } from "react";
import getLoggedUserCart from "@/CartActions/getUserCart.action";

// 1. نوع البيانات داخل الـ context
interface CartContextType {
  numberOfCartItem: number;
  setnumberOfCartItem: Dispatch<SetStateAction<number>>;
}

// 2. إنشاء الـ context بالقيمة المبدئية undefined (ونتحقق منها وقت الاستخدام)
export const CartContext = createContext<CartContextType | undefined>(undefined);

// 3. نوع Props بتاع الـ Provider
interface CartContextProviderProps {
  children: ReactNode;
}

// 4. Provider نفسه
export default function CartContextProvider({ children }: CartContextProviderProps) {
  const [numberOfCartItem, setnumberOfCartItem] = useState<number>(0);

  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();
      if (res.status === "success") {
        let sum = 0;
        res.data.products.forEach((product: { count: number }) => {
          sum += product.count;
        });
        setnumberOfCartItem(sum);
      }
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItem, setnumberOfCartItem }}>
      {children}
    </CartContext.Provider>)
}