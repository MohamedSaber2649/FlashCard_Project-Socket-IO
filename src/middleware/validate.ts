import z from "zod"
import type { Request, Response, NextFunction } from "express";
export default function checkSchema(schema: z.ZodType) {
    return (req: Request, res: Response, next: NextFunction): void => {
        // get the data from body
        const data = req.body
        // parsing the schema
        const result = schema.safeParse(data);
        // check Schema
        if (!result.success) {
            // map errors
            const errors = result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            }));
            res.status(422).json({
                error: errors[0]?.message || "Validation failed",
                details: errors
            });
            return;
        }
        req.body = result.data
        next();
    }
}