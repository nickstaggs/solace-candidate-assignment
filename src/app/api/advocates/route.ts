import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";
import { NextRequest, NextResponse } from "next/server";
import { asc, desc, or, ilike, sql, count } from "drizzle-orm";
import Advocate from "../../types/advocate";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = searchParams.get("page")
    ? parseInt(searchParams.get("page") as string, 10)
    : 1;
  const limit = searchParams.get("limit")
    ? parseInt(searchParams.get("limit") as string, 10)
    : 10;
  const sortBy = searchParams.get("sortBy") || "id";
  const order = searchParams.get("order") || "asc";
  const search = searchParams.get("search") || "";

  const offset = (page - 1) * limit;

  let data: Advocate[];
  let total = 0;

  
  const searchFilter = search
    ? or(
        ilike(advocates.firstName, `%${search}%`),
        ilike(advocates.lastName, `%${search}%`),
        ilike(advocates.city, `%${search}%`),
        ilike(advocates.degree, `%${search}%`)
      )
    : undefined;

  const totalQuery = await db
    .select({ count: count(advocates.id) })
    .from(advocates)
    .where(searchFilter);
  total = Number(totalQuery[0].count);

  const query = db.select().from(advocates).where(searchFilter);

  if (sortBy) {
    const column = advocates[sortBy as keyof typeof advocates.$inferSelect];
    if (column) {
      query.orderBy(order === "asc" ? asc(column) : desc(column));
    }
  }

  query.limit(limit).offset(offset);
  data = (await query) as Advocate[];


  return NextResponse.json({
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  });
}
