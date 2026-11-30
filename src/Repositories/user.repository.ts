import { eq } from "drizzle-orm";
import { db } from "../db/index.ts";
import { users } from "../db/schema.ts";
export class UserRebository {
    // find user by id
    async findById(id: number) {
        const [user] = await db.select()
            .from(users)
            .where(eq(users.id, id))
            .limit(1);
        return user;
    }
    // find user by email
    async findByEmail(email: string) {
        return await db.select()
            .from(users)
            .where(eq(users.email, email)).limit(1)
    }
    // create a new user in database
    async createUser(email: string, password: string) {
        const [user] = await db
            .insert(users)
            .values({ email: email, password_hash: password })
            .returning();
        return user;
    }

}