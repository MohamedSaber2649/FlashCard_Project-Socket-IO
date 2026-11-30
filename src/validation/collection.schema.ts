import z from "zod"
export const collectionSchema = z.object({
    title: z.string()
        .trim()
        .min(1, "Title is Required")
        .max(100, "Title must not exceed 100 characters")
})