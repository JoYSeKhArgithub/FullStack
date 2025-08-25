import { userRoles } from '@/types/userRole.types';
import {z} from 'zod';

const registerScehma = z.object({
    username: z.string({required_error: "username is required"})
                .min(3,{message: "username must be at least 3 characters"})
                .max(255,{message: "username is not more than 255 characters"})
                .regex(/^[a-z0-9]+$/, {
                    message: "username must contain only lowercase letters and numbers without spaces",
                }),

    email:    z.string({required_error: "Email is Required"})
                .email({message: "Invalid email address"}),

    fullname: z.string({required_error: "Name is Required"})
                .min(3,{message: "Name must be at least 3 chars"})
                .max(255,{message: "Name must be at least of 3 chars"})
                .regex(/^[A-Za-z\s]+$/, { message: "Name must contain only letters and spaces" }),

    password: z.string({required_error: "Password is Required"})
                .min(8,{message: "password must be at least of 8 characters"})
                .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/, {
                    message: "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
                }),
    role: z.enum([
        userRoles.ADMIN,
        userRoles.GUARD,
        userRoles.OPERATOR,
        userRoles.COORDINATOR
    ], {
        required_error: "Role is required",
        invalid_type_error: "Invalid role"
    })

})

const loginSchema = z.object({
    username: z.string({required_error: "username is required"})
                .min(3,{message: "username must be at least 3 characters"})
                .max(255,{message: "username is not more than 255 characters"})
                .regex(/^[a-z0-9]+$/, {
                    message: "username must contain only lowercase letters and numbers without spaces",
                }),
    email:    z.string({required_error: "Email is Required"})
                .email({message: "Invalid email address"}),
    password: z.string({required_error: "Password is Required"})
                .min(8,{message: "password must be at least of 6 characters"})
                .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/, {
                    message: "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
                })
})


export {registerScehma,loginSchema};