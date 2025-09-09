"use client"
import changeMyPassword from '@/api/ChangePassword'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { changePasswordSchema, changePasswordSchemaType } from '@/schema/changePassword.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from "sonner"


export default function ChangedPassword() {
  const router=useRouter()

  const form=useForm<changePasswordSchemaType>({
    defaultValues:{
      
      currentPassword:"",
      password:"",
      rePassword:"",
    },
    resolver:zodResolver(changePasswordSchema)
  })

  async function  handelpassword(values:changePasswordSchemaType){
try{

    const res= await changeMyPassword(values.currentPassword,values.password,values.rePassword)
   if(res?.statusMsg==="success"){
     toast.success('Password Changed successfully',{position:'top-center',duration:2000});
     router.push("/")

   }
 else{
toast.error(res.message,{position:'top-center',duration:2000});
 }
}
catch(err){
}
    
  }
  return (
  <>
  <div className='w-1/2 mx-auto my-12 '>
  <h2 className='text-3xl font-bold text-center'>Change Password</h2>
<Form {...form}>
<form onSubmit={form.handleSubmit(handelpassword)}>
    <FormField
    control={form.control}
    name="currentPassword"
    render={({field}) => (
      <FormItem className='my-5'>
        <FormLabel>Currenrt Password :</FormLabel>
        <FormControl>
        <Input type='password'  {...field}/>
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
        <FormLabel>New Passwerd:</FormLabel>
        <FormControl>
        <Input type='password'  {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField 
    control={form.control}
    name="rePassword"
    render={({field}) => (
      <FormItem className='my-5'>
        <FormLabel>RePassword:</FormLabel>
        <FormControl>
        <Input  type='password' {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
  
<Button className='w-full my-4 cursor-pointer !bg-emerald-600'>Change Password</Button>
  </form>  
</Form>
  </div> 
  </>
  )
}
