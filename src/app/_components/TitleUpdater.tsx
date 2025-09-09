'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function TitleUpdater() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/') {
      document.title = 'FreshCart';
    } else if (pathname.startsWith('/products')) {
      document.title = 'Products-FreshCart';
    } else if (pathname.startsWith('/login')) {
      document.title = 'Login-FreshCart';
    } else if (pathname.startsWith('/cart')) {
      document.title = 'Cart-FreshCart';
    } else if (pathname.startsWith('/wishlist')) {
      document.title = 'WishList-FreshCart';
    } else if (pathname.startsWith('/register')) {
      document.title = 'Register-FreshCart';
    } else if (pathname.startsWith('/categories')) {
      document.title = 'Categories-FreshCart';
    } else if (pathname.startsWith('/brands')) {
      document.title = 'Brands-FreshCart';
    } else if (pathname.startsWith('/forgetpassword')) {
      document.title = 'Forget Password-FreshCart';
    } 
     else if (pathname.startsWith('/resetPassword')) {
      document.title = 'Reset Password-FreshCart';
    } 
     else if (pathname.startsWith('/verifycode')) {
      document.title = 'Verify Code-FreshCart';
    } 
     else if (pathname.startsWith('/order')) {
      document.title = 'Order-FreshCart';
    } 
     else if (pathname.startsWith('/changepassword')) {
      document.title = 'Change Password-FreshCart';
    } 
     else if (pathname.startsWith('/allorders')) {
      document.title = 'All Orders-FreshCart';
    } 
    else {
      document.title = 'Not-Found-FreshCart';
    }
  }, [pathname]);

  return null; 
}
