import z from 'zod';
import { checkRole } from '../../common/enums/enum.js';
export const signupSchema = {
    body: z.object({
        name: z.string(),
        email: z.string().email(),
        password: z.string().min(4),
        confirmPassword: z.string().min(4),
        age: z.number().min(18).max(90),
        phone: z.string(),
    }).superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                message: "password and confirm password do not matched",
                path: ["confirmPassword"]
            });
        }
    }),
};
export const signInSchema = {
    body: z.object({
        email: z.string().email(),
        password: z.string().min(4),
    })
};
