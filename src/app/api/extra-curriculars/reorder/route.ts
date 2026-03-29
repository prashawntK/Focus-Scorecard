import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { withApiHandler, getAuthUserId, parseBody } from "@/lib/api";
import { reorderSchema } from "@/lib/schemas";

export const PATCH = withApiHandler(async (req: NextRequest) => {
  const userId = await getAuthUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { orderedIds } = await parseBody(req, reorderSchema);

  const owned = await prisma.extraCurricular.findMany({
    where: { id: { in: orderedIds }, userId },
    select: { id: true },
  });
  if (owned.length !== orderedIds.length) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.extraCurricular.update({ where: { id }, data: { sortOrder: index } })
    )
  );

  return NextResponse.json({ success: true });
});
