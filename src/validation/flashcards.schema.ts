import z from "zod"
export const flashCardSchema = z.object({
    frontText: z.string()
        .trim()
        .min(1, "must contain a chrachter")
        .max(100, "Text must not exceed 100 characters"),
    backText: z.string()
        .trim()
        .min(1, "must contain a charachter")
        .max(200, "Text must not exceed 100 characters")
})
export const updateFlashCardSchema = z.object({
    frontText: z.string().min(1).optional(),
    backText: z.string().min(1).optional(),

    removeFrontImage: z.enum(["true", "false"]).optional(),
    removeBackImage: z.enum(["true", "false"]).optional()
});