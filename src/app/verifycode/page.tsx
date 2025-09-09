"use client"
import verifyCode from '@/api/VerifyCode.api'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { verifyCodeSchema, verifyCodeSchemaType } from '@/schema/verifycode.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

export default function VerifyCode() {

      const router=useRouter()
async function handleforget(values:verifyCodeSchemaType){
    try{
      const res= await verifyCode (values.resetCode)

     if(res.status==="Success"){
      toast.success(res.status,{position:'top-center',duration:4000});
     router.push("/resetPassword")

    }
    else{

      toast.error("not correct",{position:'top-center',duration:4000})
    }
    }
   catch(err){
    }

     

}
const form=useForm<verifyCodeSchemaType>({
    defaultValues:{
      resetCode:"",
    },
    resolver:zodResolver(verifyCodeSchema)
  })
    return <>
  <div className='w-[80%] mx-auto p-5 my-10'>
<h2 className='text-center text-emerald-600 font-bold text-2xl my-5'>Forget Password??</h2>
<Form {...form}>
<form onSubmit={form.handleSubmit(handleforget)}>
  
  <FormField
    control={form.control}
    name="resetCode"
    render={({field}) => (
      <FormItem className='my-5'>
        <FormLabel>Verification Code:</FormLabel>
        <FormControl>
        <Input type='text'  {...field}/>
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
