"use client"
import resetPassword from '@/api/ResetPassword.api'
import verifyCode from '@/api/VerifyCode.api'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { resetPasswordSchema, resetPasswordSchemaType } from '@/schema/resetpassword.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { signIn } from 'next-auth/react';

export default function ResetPassword() {

      const router=useRouter()
async function handleforget(values:resetPasswordSchemaType){


    // const res =await signIn("credentials ",{
    //       email:values.email,
    //       password:values.newPassword,
    //       redirect:false,
    //       callbackUrl:"/"
    //     })
    //     if(res?.ok){
    // toast.success("Password Changed successfully",{position:"top-center",duration:3000})
    // window.location.href="/"
    //     }
    //     else{
    //       toast.error(res?.error,{position:"top-center",duration:3000})
    //     }
    try{
      const res= await resetPassword (values.email,values.newPassword)

     if(res){
      toast.success("success",{position:'top-center',duration:4000});
     router.push("/login")

    }
    else{

      toast.error("error try again",{position:'top-center',duration:4000})
    }
    }
   catch(err){
    }

     

}
const form=useForm<resetPasswordSchemaType>({
    defaultValues:{
      email:"",
      newPassword:""
    },
    resolver:zodResolver(resetPasswordSchema)
  })
    return <>
  <div className='w-[80%] mx-auto p-5 my-10'>
<h2 className='text-center text-emerald-600 font-bold text-2xl my-5'>Forget Password??</h2>
<Form {...form}>
<form onSubmit={form.handleSubmit(handleforget)}>
  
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
    name="newPassword"
    render={({field}) => (
      <FormItem className='my-5'>
        <FormLabel>New Password:</FormLabel>
        <FormControl>
        <Input type='password'  {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />

    {/* <label htmlFor="email" className='text-semibold text-xl my-5'>please enter your verification Email:</label>
  <Input id="email" className=' my-3' type="email" placeholder='Email..'/> */}
  <div className="w-full flex justify-center"><Button className='!bg-emerald-600 w-full my-3'>Enter</Button></div>
  </form>
  </Form>
  </div>

  </>
}
