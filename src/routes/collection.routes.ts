import { Router } from "express"
import { CollectionController } from "../controller/collection.controller.ts"
import checkAuth from "../middleware/checkAuth.ts"
import checkSchema from "../middleware/validate.ts"
import { collectionSchema } from "../validation/collection.schema.ts"
import { ownerShip } from "../lib/ownership.ts"
import { CollectionRepository } from "../Repositories/collection.repository.ts"
export const collectionRoute = Router();
// create inestance from ControllerRepository
const collectionRepo: CollectionRepository = new CollectionRepository();
//create inestance from CollectionController
const collectionController: CollectionController = new CollectionController(collectionRepo);
//                                     Route Chain
collectionRoute.route("/collections")
    // get all collection from database
    .get(
        checkAuth,
        collectionController.findAllCollection
    )
    // create new collection in database
    .post(
        checkAuth,
        checkSchema(collectionSchema),
        collectionController.createCollection
    )
collectionRoute.route("/collections/:collectionId")
    // get specific collection from database
    .get(
        checkAuth,
        ownerShip(collectionRepo),
        collectionController.findCollection
    )
    // update specific collection in database
    .patch(
        checkAuth,
        ownerShip(collectionRepo),
        checkSchema(collectionSchema),
        collectionController.updateCollection
    )
    // delete specific collection in database
    .delete(
        checkAuth,
        ownerShip(collectionRepo),
        collectionController.deleteCollection
    )