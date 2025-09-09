import * as z from'zod'

export const verifyCodeSchema=z.object({

   resetCode :z.string().nonempty('this field cannot be empty'),
    
}) 
export type verifyCodeSchemaType =z.infer<typeof verifyCodeSchema>