import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { todayString } from "@/lib/utils";
import { withApiHandler, getAuthUserId, parseBody } from "@/lib/api";
import { extraCurricularToggleSchema } from "@/lib/schemas";

export const POST = withApiHandler(async (req: NextRequest) => {
  const userId = await getAuthUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await parseBody(req, extraCurricularToggleSchema);

  const date = todayString();

  const existing = await prisma.extraCurricularLog.findUnique({
    where: { extraCurricularId_date: { extraCurricularId: id, date } },
  });

  const log = await prisma.extraCurricularLog.upsert({
    where: { extraCurricularId_date: { extraCurricularId: id, date } },
    update: { completed: !existing?.completed },
    create: { extraCurricularId: id, date, completed: true, userId },
  });

  return NextResponse.json(log);
});
