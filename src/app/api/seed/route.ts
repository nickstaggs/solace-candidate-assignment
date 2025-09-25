import { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";

export async function POST() {
  if (process.env.NODE_ENV === 'development') {
    const records = await (db as PostgresJsDatabase<Record<string, never>>).insert(advocates).values(advocateData).returning();

    return Response.json({ advocates: records });
  } else {
    return Response.json({ message: 'Not Found' }, { status: 404 });
  }
}
