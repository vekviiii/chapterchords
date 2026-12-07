/** Just a boilerplate for now, since we don't have a real book yet. Once we do, this will be used to save and load reading progress from the server.*/

// import { NextRequest, NextResponse } from "next/server";

// export async function GET(req: NextRequest) {
//   const userId = await getUserId();
//   if (!userId) return NextResponse.json({ paragraphId: null }, { status: 401 });

//   const bookId = req.nextUrl.searchParams.get("bookId");
//   if (!bookId) return NextResponse.json({ error: "bookId required" }, { status: 400 });

//   const db = (await clientPromise).db();
//   const doc = await db.collection("readingProgress").findOne({ userId, bookId });
//   return NextResponse.json({ paragraphId: doc?.paragraphId ?? null });
// }

// export async function PUT(req: NextRequest) {
//   const userId = await getUserId();
//   if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

//   const { bookId, paragraphId } = await req.json();
//   if (typeof bookId !== "string" || typeof paragraphId !== "string") {
//     return NextResponse.json({ error: "invalid body" }, { status: 400 });
//   }

//   const db = (await clientPromise).db();
//   await db
//     .collection("readingProgress")
//     .updateOne(
//       { userId, bookId },
//       { $set: { paragraphId, updatedAt: new Date() } },
//       { upsert: true },
//     );
//   return NextResponse.json({ ok: true });
// }
