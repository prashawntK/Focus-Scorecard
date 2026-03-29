import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { withApiHandler, getAuthUserId, parseBody } from "@/lib/api";
import { timerCancelSchema } from "@/lib/schemas";

export const POST = withApiHandler(async (req: NextRequest) => {
  const userId = await getAuthUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { sessionId } = await parseBody(req, timerCancelSchema);

  // Delete the session without touching DailyLog or score — discards the session entirely
  await prisma.timerSession.deleteMany({
    where: { id: sessionId, userId },
  });

  return NextResponse.json({ success: true });
});
