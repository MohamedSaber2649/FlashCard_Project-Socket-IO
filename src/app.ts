import path from "node:path";
import cookieParser from "cookie-parser";
import express, { type ErrorRequestHandler, type Express } from "express";
import { errorHandlerApp } from "./middleware/errorHandler.ts";
import { authRoute } from "./routes/auth.routes.ts";
import { collectionRoute } from "./routes/collection.routes.ts";
import { flashCardRoute } from "./routes/flashcards.routes.ts";
export function createApp(): Express {
  const app = express();

  app.use(express.json());
  app.use(cookieParser())
  app.use((req, _res, next) => {
    console.log(new Date().toLocaleString(), req.method, req.url);
    next();
  });

  app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));
  app.use(express.static(path.resolve(process.cwd(), "public")));

  app.use("/api/auth", authRoute)
  app.use("/api", collectionRoute)
  app.use("/api/collections", flashCardRoute)

  app.use(errorHandlerApp);
  const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
  };
  app.use(errorHandler);

  return app;
}
