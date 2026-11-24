import z from 'zod'




export const updateProfileSchema = {
    body: z.object({
        name: z.string(),
        email:z.email(),
        age:z.number().min(18).max(80),
        phone:z.string()
    })


}