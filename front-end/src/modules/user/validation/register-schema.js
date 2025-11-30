import {z} from 'zod';

export const registerSchema=z.object({
    email: z.string().
    min(1, 'Email is Required').email('Invalid Email format'),

    password: z.string()
    .min(8, 'password must be >=8')
    .max(25, 'password must be <25'),

    name: z.string()
    .min(2, 'name must be >=2')
    .max(25, 'name maximum allowed character are 25').
    trim()
    
});