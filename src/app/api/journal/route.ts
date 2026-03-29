import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { todayString } from "@/lib/utils";
import { withApiHandler, getAuthUserId, parseBody } from "@/lib/api";
import { journalSchema } from "@/lib/schemas";

export const GET = withApiHandler(async (req: NextRequest) => {
  const userId = await getAuthUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date") ?? todayString();
  const entry = await prisma.journalEntry.findFirst({ where: { date, userId } });
  return NextResponse.json(entry);
});

export const POST = withApiHandler(async (req: NextRequest) => {
  const userId = await getAuthUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { content, mood, date } = await parseBody(req, journalSchema);
  const logDate = date ?? todayString();
  const entry = await prisma.journalEntry.upsert({
    where: { date: logDate },
    update: { ...(content !== undefined && { content }), mood },
    create: { date: logDate, content: content ?? "", mood, userId },
  });
  return NextResponse.json(entry);
});
