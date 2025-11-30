import {z} from 'zod';

export const loginSchema=z.object({
    email: z.string().
    min(1, 'Email is Required').email('Invalid Email format'),

    password: z.string()
    .min(8, 'password must be >=8')
    .max(25, 'password must be <25'),

    
});