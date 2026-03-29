import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { withApiHandler, getAuthUserId, parseBody } from "@/lib/api";
import { PLAN_LIMITS } from "@/lib/plan";
import { createGoalSchema } from "@/lib/schemas";

export const GET = withApiHandler(async (req: NextRequest) => {
  const userId = await getAuthUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const showArchived = searchParams.get("archived") === "true";

  const goals = await prisma.goal.findMany({
    where: { isArchived: showArchived, userId },
    orderBy: { sortOrder: "asc" },
    include: { streaks: true, steps: { orderBy: { sortOrder: "asc" } } },
  });

  return NextResponse.json(goals);
});

export const POST = withApiHandler(async (req: NextRequest) => {
  const userId = await getAuthUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const {
    name,
    emoji,
    category,
    goalType,
    dailyTarget,
    priority,
    activeDays,
    description,
    motivation,
    pomodoroSettings,
    sortOrder,
    steps,
  } = await parseBody(req, createGoalSchema);

  // Enforce free tier goal limit
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { plan: true } });
  const plan = (user?.plan ?? "free") as "free" | "pro";
  if (plan === "free") {
    const goalCount = await prisma.goal.count({ where: { userId, isArchived: false } });
    if (goalCount >= PLAN_LIMITS.free.maxGoals) {
      return NextResponse.json(
        { error: `Free plan allows up to ${PLAN_LIMITS.free.maxGoals} active goals. Upgrade to Pro for unlimited goals.`, code: "PLAN_LIMIT" },
        { status: 403 }
      );
    }
  }

  const validSteps = steps.filter((s) => s.name?.trim());

  const goal = await prisma.goal.create({
    data: {
      name,
      emoji,
      category,
      goalType,
      dailyTarget,
      priority,
      activeDays,
      description,
      motivation,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      pomodoroSettings: pomodoroSettings as any,
      sortOrder,
      userId,
      ...(validSteps.length > 0 && {
        steps: {
          create: validSteps.map((s, i) => ({ name: s.name.trim(), sortOrder: i })),
        },
      }),
    },
  });

  await prisma.streak.create({ data: { goalId: goal.id, userId } });

  return NextResponse.json(goal, { status: 201 });
});
