import * as z from'zod'

export const forgetPasswordSchema=z.object({

    email:z.email().nonempty('this field cannot be empty'),
    
}) 
export type forgetPasswordSchemaType =z.infer<typeof forgetPasswordSchema>