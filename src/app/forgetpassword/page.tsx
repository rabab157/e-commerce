"use client"
import forgetPssword from '@/api/ForgetPassword.api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import React from 'react'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { forgetPasswordSchema, forgetPasswordSchemaType } from '@/schema/forgetpassword.schema'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

export default function ForgetPassword() {
  const router=useRouter()
async function handleforget(values:forgetPasswordSchemaType){
    try{
      const res= await forgetPssword(values.email)
     if(res.statusMsg==="success"){
      toast.success(res.message,{position:'top-center',duration:4000});
     router.push("/verifycode")

    }
    else{

      toast.error(res?.message,{position:'top-center',duration:4000})
    }
    }
   catch(err){
    }

     

}
const form=useForm<forgetPasswordSchemaType>({
    defaultValues:{
      email:"",
    },
    resolver:zodResolver(forgetPasswordSchema)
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

    {/* <label htmlFor="email" className='text-semibold text-xl my-5'>please enter your verification Email:</label>
  <Input id="email" className=' my-3' type="email" placeholder='Email..'/> */}
  <div className="w-full flex justify-center"><Button className='!bg-emerald-600 w-full my-3'>Enter</Button></div>
  </form>
  </Form>
  </div>

  </>
}
