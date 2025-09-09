import * as z from'zod'

export const orderSchema=z.object({
    details:z.string().nonempty('this field cannot be empty'),
    phone:z.string().regex(/^(2|\+2)?01[0125][0-9]{8}$/),
    city:z.string().nonempty('this field cannot be empty'),
    
    
}) 
export type orderSchemaType =z.infer<typeof orderSchema>