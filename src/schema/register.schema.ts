import * as z from'zod'

export const registerSchema=z.object({
    name:z.string().nonempty('this field cannot be empty').min(2,"min leangth is 2").max(10,"max leangth is 2"),
    email:z.email().nonempty('this field cannot be empty'),
    password:z.string().nonempty('this field cannot be empty').min(6,"min leangth is 6"),
    rePassword:z.string().nonempty('this field cannot be empty'),
    phone:z.string().regex(/^(2|\+2)?01[0125][0-9]{8}$/)
}) .refine((object)=>object.password===object.rePassword ,{
    path:['rePassword'],
    error:"Password & Repassword not match !!"
}) ;
export type registerSchemaType =z.infer<typeof registerSchema>