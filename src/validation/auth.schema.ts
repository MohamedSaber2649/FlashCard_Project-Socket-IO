import z from "zod";
export const authSchemaRegister = z.object({
    email: z.email(),
    password: z.string().regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/,
        "Password must contain at least 6 characters, one uppercase letter, one lowercase letter, and one special character"
    ),
})
export const authSchemaLogin = z.object({
    email: z.email(),
    password: z.string().min(6, "must be at least 6 characters")
})