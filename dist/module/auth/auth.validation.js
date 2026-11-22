import z from 'zod';
export const signupSchema = {
    body: z.object({
        name: z.string(),
        email: z.string().email(),
        password: z.string().min(4),
        confirmPassword: z.string().min(4)
    }).superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                message: "password and confirm password do not matched",
            });
        }
    }),
    // params: z.object({
    //     id: z.string()
    // })
};
