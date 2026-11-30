import { type RequestHandler } from "express";
import { CollectionRepository } from "../Repositories/collection.repository.ts";
import { ApplicationError } from "./errors.ts";
export const ownerShip = (collectionRepository: CollectionRepository): RequestHandler => {
    return async (req, _res, next) => {
        // get the userId
        const userId = req.user.userId;
        // get the collectionId from params
        const collectionId = Number(req.params.collectionId);
        // find the specific collection by userId and collectionId
        const collection = await collectionRepository.findCollectionById(collectionId, userId);
        if (!collection) {
            throw new ApplicationError("Collection not found", 404);
        }
        next();
    };
};