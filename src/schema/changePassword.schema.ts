import * as z from'zod'

export const changePasswordSchema=z.object({
    
    currentPassword:z.string().nonempty('this field cannot be empty').min(6,"min leangth is 6"),
    password:z.string().nonempty('this field cannot be empty').min(6,"min leangth is 6"),
    rePassword:z.string().nonempty('this field cannot be empty'),
}) .refine((object)=>object.password===object.rePassword ,{
    path:['rePassword'],
    error:"Password & Repassword not match !!"
}) ;
export type changePasswordSchemaType =z.infer<typeof changePasswordSchema>