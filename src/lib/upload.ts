import { randomUUID } from "crypto";
import multer from "multer";
import path from "path";
const uploadPath = path.resolve(process.cwd(), "uploads");
const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadPath)
    },
    filename: (_req, file, cb) => {
        const imageName = `${randomUUID()}-${Date.now()}${path.extname(file.originalname)}`;
        cb(null, imageName);
    },
})
const fileFilter: multer.Options["fileFilter"] = (_req, file, cb) => {
    const types = ["image/jpeg", "image/png", "image/webp", "image/gif"]
    if (!types.includes(file.mimetype)) {
        return cb(new Error("Only JPEG, PNG, WebP, and GIF images are allowed"));
    }
    cb(null, true)
}
export const uploads = multer({ storage, fileFilter, limits: { fileSize: 20 * 1024 * 1024 } })