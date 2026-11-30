import { drizzle } from 'drizzle-orm/node-postgres';
import { Env } from '../lib/env.ts';
import { relations } from './schema.ts';
export const db = drizzle({
    connection: Env.DATABASE_URL,
    relations
});