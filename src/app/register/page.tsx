"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { registerSchema, registerSchemaType } from '@/schema/register.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from "sonner"


export default function Register() {
  const router=useRouter()

  const form=useForm<registerSchemaType>({
    defaultValues:{
      name:"",
      email:"",
      password:"",
      rePassword:"",
      phone:""
    },
    resolver:zodResolver(registerSchema)
  })

  async function  handelRegister(values:registerSchemaType){
   try{
     const res= await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,values)
    if(res.data.message==="success"){

      toast.success('You registered successfully',{position:'top-center',duration:4000});
      router.push('/login')

    }
  }
    catch(err:any){
      toast.error(err.response.data.message,{position:'top-center',duration:4000})
    }

  }
  return (
  <>
  <div className='w-1/2 mx-auto my-12 '>
  <h2 className='text-3xl font-bold text-center'>Register Now</h2>
<Form {...form}>
<form onSubmit={form.handleSubmit(handelRegister)}>
    <FormField
    control={form.control}
    name="name"
    render={({field}) => (
      <FormItem className='my-5'>
        <FormLabel>Name:</FormLabel>
        <FormControl>
        <Input  {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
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
  <FormField
    control={form.control}
    name="phone"
    render={({field}) => (
      <FormItem className='my-5'>
        <FormLabel>Phone:</FormLabel>
        <FormControl>
        <Input  type='tel' {...field}/>
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
<Button className='w-full my-4 cursor-pointer'>Register</Button>
  </form>  
</Form>
  </div> 
  </>
  )
}
