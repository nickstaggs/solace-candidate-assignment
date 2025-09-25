import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";

export async function GET() {
  let data;
  if (!process.env.DATABASE_URL) {
    data = advocateData;
  } else {
    data = await db.select().from(advocates);
  }

  return Response.json({ data });
}
