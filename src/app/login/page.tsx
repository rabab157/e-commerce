"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { loginSchema, loginSchemaType } from '@/schema/login.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from "sonner"
import ForgetPassword from '../forgetpassword/page'
import Link from 'next/link'


export default function Login() {
  

  const router=useRouter()

  const form=useForm<loginSchemaType>({
    defaultValues:{
      email:"",
      password:""
    },
    resolver:zodResolver(loginSchema)
  })

  async function  handelLogin(values:loginSchemaType){

   const res =await signIn("credentials",{
      email:values.email,
      password:values.password,
      redirect:false,
      callbackUrl:"/"
    })
    if(res?.ok){

toast.success("You logedin successfully",{position:"top-center",duration:3000})
router.push("/login")
    }
    else{
      toast.error(res?.error,{position:"top-center",duration:3000})
    }
  //  try{
  //    const res= await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`,values)
  //   if(res.data.message==="success"){
  //     toast.success('You loged in successfully',{position:'top-center',duration:4000});
  //     router.push('/')

  //   }
  // }
  //   catch(err:any){
  //     toast.error(err.response.data.message,{position:'top-center',duration:4000})
  //   }

  }

  return (
  <>
  <div className='w-1/2 mx-auto my-12 '>
  <h2 className='text-3xl font-bold text-center'>Login Now</h2>
<Form {...form}>
<form onSubmit={form.handleSubmit(handelLogin)}>
  
  <FormField
    control={form.control}
    name="email"
    render={({field}) => (
      <FormItem className='my-5'>
        <FormLabel>Email:</FormLabel>
        <FormControl>
        <Input type='email'  {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField 
    control={form.control}
    name="password"
    render={({field}) => (
      <FormItem className='my-5'>
        <FormLabel>Password:</FormLabel>
        <FormControl>
        <Input  type='password' {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  <Link href="/forgetpassword">
  <span  className="text-center hover:text-emerald-600 font-semibold">Forget Password?</span>
  </Link>
  
<Button className='!bg-emerald-600 w-full my-4 cursor-pointer'>Login</Button>
  </form>  
</Form>
  </div> 
  </>
  )
}
