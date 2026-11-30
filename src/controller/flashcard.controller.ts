import type { RequestHandler } from "express";
import { FlashCardRepository } from "../Repositories/flashcard.repository.ts";
import { mapperFlashCardToDTO } from "../lib/mappers.ts";
import { ApplicationError } from "../lib/errors.ts";
import { unlink } from "node:fs/promises";
import path from "node:path";
export class FlashCardController {
    public flashCardRepo: FlashCardRepository
    constructor(flashCardRepo: FlashCardRepository) {
        this.flashCardRepo = flashCardRepo
    }
    getFlashCards: RequestHandler = async (req, res) => {
        //get the collectionId from params
        const collectionId = Number(req.params.collectionId)
        // find in data base
        const cards = await this.flashCardRepo.findAllFlashes(collectionId);
        // check if exist or not
        if (!cards) {
            throw new ApplicationError("collection not found", 404)
        }
        return res.status(200).json({
            cards: cards.map((c) => mapperFlashCardToDTO(c))
        })
    }
    createFlashCard: RequestHandler = async (req, res) => {
        //get the collectionId from params
        const collectionId = Number(req.params.collectionId)
        //get the data from body
        const { frontText, backText } = req.body
        // get the images from files (Type Assertion)
        const files = req.files as { [fieldname: string]: Express.Multer.File[] }
        console.log("BODY:", req.body);
        console.log("FILES:", req.files);
        const frontImage = files.frontImage?.[0];
        const backImage = files.backImage?.[0];
        const newCard = await this.flashCardRepo.createNewFlash(
            collectionId,
            frontText,
            backText,
            frontImage?.filename,
            backImage?.filename
        )
        return res.status(201).json({
            card: mapperFlashCardToDTO(newCard)
        });
    }
    updateFlashCard: RequestHandler = async (req, res) => {
        // get the collection id from prams
        const collectionId = Number(req.params.collectionId);
        // get the card id from params
        const cardId = Number(req.params.cardId);
        // get the data from body
        const { frontText, backText, removeFrontImage, removeBackImage } = req.body;
        // type Assertion
        const files = req.files as { [key: string]: Express.Multer.File[]; };
        // get the frontImage
        const frontImage = files.frontImage?.[0];
        // get the backImage
        const backImage = files.backImage?.[0];
        // check if exist or not
        const oldCard = await (await this.flashCardRepo.findAllFlashes(collectionId)).find((old) => old.id === cardId)
        if (!oldCard) {
            throw new ApplicationError("Flashcard not found", 404);
        }
        // get new data if exist
        const newFrontText = frontText ?? oldCard.front_text;
        const newBackText = backText ?? oldCard.back_text;
        const newFrontImage = removeFrontImage === "true" ? null : frontImage?.filename ?? oldCard.front_image_path;
        const newBackImage = removeBackImage === "true" ? null : backImage?.filename ?? oldCard.back_image_path;
        // update the card
        const updatedCard = await this.flashCardRepo.updateFlashCard(
            collectionId,
            newFrontText,
            newBackText,
            cardId,
            newFrontImage,
            newBackImage
        );
        // Delete old front image if it was removed or replaced
        if (oldCard.front_image_path && oldCard.front_image_path !== newFrontImage) {
            await unlink(
                path.join(process.cwd(), "uploads", oldCard.front_image_path)
            ).catch(err => console.error("Failed to delete old front image:", err));
        }

        // Delete old back image if it was removed or replaced
        if (oldCard.back_image_path && oldCard.back_image_path !== newBackImage) {
            await unlink(
                path.join(process.cwd(), "uploads", oldCard.back_image_path)
            ).catch(err => console.error("Failed to delete old back image:", err));
        }
        return res.status(200).json({
            card: mapperFlashCardToDTO(updatedCard)
        });
    }
    deleteFlashCard: RequestHandler = async (req, res) => {
        // get the collection id from prams
        const collectionId = Number(req.params.collectionId);
        // get the card id from params
        const cardId = Number(req.params.cardId);
        const existCard = await (await this.flashCardRepo.findAllFlashes(collectionId)).find((old) => old.id === cardId)
        if (!existCard) {
            throw new ApplicationError("Flashcard not found", 404);
        }
        await this.flashCardRepo.deleteFlashCard(collectionId, cardId)
        return res.status(200).json({ ok: true })
    }
}