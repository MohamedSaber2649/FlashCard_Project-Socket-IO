
import type { Request, Response, NextFunction } from "express";
import { unlink } from "node:fs/promises";

export function cleanupUploads(req: Request, res: Response, next: NextFunction) {
    // wait the res to finish
    res.on("finish", async () => {
        // if the status < 400 the code is true so return
        if (res.statusCode < 400) return;

        const files = req.files as { [fieldname: string]: Express.Multer.File[]; } | undefined;

        if (!files) return;

        const uploadedFiles = Object.values(files).flat();

        await Promise.all(
            uploadedFiles.map(file =>
                unlink(file.path).catch(err =>
                    console.error("Failed to delete file:", err)
                )
            )
        );
    });
    next();
}
