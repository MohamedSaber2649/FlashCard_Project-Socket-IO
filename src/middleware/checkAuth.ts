
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Env } from "../lib/env.ts";

export interface TokenPayload {
    userId: number;
}
export default function checkAuth(req: Request, res: Response, next: NextFunction): void {
    // get the token from cookie
    const token = req.cookies?.flashcards_token;
    // check if token exist or not
    if (!token) {
        res.status(401).json({
            error: "Authentication required"
        });
        return;
    }
    // decoded this token
    try {
        const decoded = jwt.verify(token, Env.JWT_SECRET) as TokenPayload;
        req.user = { userId: decoded.userId };
        next();
    } catch {
        res.status(401).json({ error: "Invalid or expired token" });
    }
}
