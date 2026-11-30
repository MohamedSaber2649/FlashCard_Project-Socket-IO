import { and, asc, eq } from "drizzle-orm"
import { db } from "../db/index.ts"
import { flashCards } from "../db/schema.ts"
export class FlashCardRepository {
    async findAllFlashes(collectionId: number) {
        const cards = await db.select()
            .from(flashCards)
            .where(eq(flashCards.collection_id, collectionId))
            .orderBy(asc(flashCards.id))
        if (!cards) {
            throw new Error("Failed to find flashCards")
        }
        return cards;
    }
    async createNewFlash(collectionId: number, frontText: string, backText: string, frontImageUrl?: string, backImageUrl?: string) {
        const [newFlash] = await db.insert(flashCards)
            .values({
                collection_id: collectionId,
                front_text: frontText,
                back_text: backText,
                front_image_path: frontImageUrl ?? null,
                back_image_path: backImageUrl ?? null
            }).returning()
        if (!newFlash) {
            throw new Error("Failed to create flashCard")
        }
        return newFlash
    }
    async updateFlashCard(collectionId: number, frontText: string, backText: string, cardId: number, frontImageUrl?: string | null, backImageUrl?: string | null) {
        const [updated] = await db.update(flashCards).set({
            front_text: frontText,
            back_text: backText,
            front_image_path: frontImageUrl,
            back_image_path: backImageUrl
        }).where(
            and(
                eq(flashCards.collection_id, collectionId),
                eq(flashCards.id, cardId)
            )
        ).returning();
        if (!updated) {
            throw new Error("Failed to update flashCard")
        }
        return updated;
    }
    async deleteFlashCard(collectionId: number, cardId: number) {
        const [removed] = await db.delete(flashCards)
            .where(
                and(
                    eq(flashCards.collection_id, collectionId),
                    eq(flashCards.id, cardId)
                )
            ).returning()
        if (!removed) {
            throw new Error("Failed to delete flashCard")
        }
        return removed;
    }
}