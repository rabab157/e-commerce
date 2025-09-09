

export default async function verifyCode(verifycode: string) {
  try {
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ resetCode:verifycode }),
    });

    const data = await res.json();

    return data;
  }
  catch (error) {
    throw error;
  }
}
