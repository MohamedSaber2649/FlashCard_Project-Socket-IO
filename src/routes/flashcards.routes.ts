
import { Router } from "express";
import { FlashCardController } from "../controller/flashcard.controller.ts";
import { FlashCardRepository } from "../Repositories/flashcard.repository.ts";
import { uploads } from "../lib/upload.ts";
import checkAuth from "../middleware/checkAuth.ts";
import checkSchema from "../middleware/validate.ts";
import { cleanupUploads } from "../lib/cleanupUploads.ts";
import { flashCardSchema, updateFlashCardSchema } from "../validation/flashcards.schema.ts";

export const flashCardRoute = Router();

const flashCardRepo = new FlashCardRepository();
const flashCardController = new FlashCardController(flashCardRepo);

// Get all flashcards
flashCardRoute.get(
    "/:collectionId/cards",
    checkAuth,
    flashCardController.getFlashCards
);

// Create flashcard
flashCardRoute.post(
    "/:collectionId/cards",
    checkAuth,
    uploads.fields([
        { name: "frontImage", maxCount: 1 },
        { name: "backImage", maxCount: 1 }
    ]),
    cleanupUploads,
    checkSchema(flashCardSchema),
    flashCardController.createFlashCard
);

// Update flashcard
flashCardRoute.patch(
    "/:collectionId/cards/:cardId",
    checkAuth,
    uploads.fields([
        { name: "frontImage", maxCount: 1 },
        { name: "backImage", maxCount: 1 }
    ]),
    checkSchema(updateFlashCardSchema),
    cleanupUploads,
    flashCardController.updateFlashCard
);

// Delete flashcard
flashCardRoute.delete(
    "/:collectionId/cards/:cardId",
    checkAuth,
    flashCardController.deleteFlashCard
);


