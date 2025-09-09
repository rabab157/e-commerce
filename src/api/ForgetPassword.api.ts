// src/api/ForgetPassword.api.ts

export default async function forgetPssword(email: string) {
  try {
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();


    return data;
  } catch (error) {
    console.error("Error in forgetPssword:", error);
    throw error;
  }
}
