import type { Request, Response, NextFunction } from "express";
import { ApplicationError } from "../lib/errors.ts";
export function errorHandlerApp(err: Error, _req: Request, res: Response, _next: NextFunction) {
    console.error("ERROR:", err);
    if (err instanceof ApplicationError) {
        return res.status(err.status).json({
            error: err.message
        });
    }
    return res.status(500).json({
        error: "Internal Server Error"
    });
}