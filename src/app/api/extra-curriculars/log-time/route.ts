import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { todayString } from "@/lib/utils";
import { withApiHandler, getAuthUserId, parseBody } from "@/lib/api";
import { extraCurricularLogTimeSchema } from "@/lib/schemas";

export const POST = withApiHandler(async (req: NextRequest) => {
  const userId = await getAuthUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { ecId, minutesSpent } = await parseBody(req, extraCurricularLogTimeSchema);

  const date = todayString();

  const log = await prisma.extraCurricularTimeLog.create({
    data: { extraCurricularId: ecId, date, minutesSpent, userId },
  });

  return NextResponse.json(log, { status: 201 });
});
