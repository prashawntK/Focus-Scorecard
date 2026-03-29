import { z } from "zod";

const cuid = z.string().min(1);
const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

// POST /api/goals
export const createGoalSchema = z.object({
  name: z.string().min(1).max(200),
  emoji: z.string().max(8).default("🎯"),
  category: z.string().min(1).max(100),
  goalType: z.enum(["timer", "checkbox", "steps"]).default("timer"),
  dailyTarget: z.number().min(0).default(0),
  priority: z.enum(["must", "should", "could"]).default("should"),
  activeDays: z.array(z.number().int().min(0).max(6)).default([0, 1, 2, 3, 4, 5, 6]),
  description: z.string().max(1000).optional(),
  motivation: z.string().max(500).optional(),
  pomodoroSettings: z.unknown().optional(),
  sortOrder: z.number().int().default(0),
  steps: z.array(z.object({ name: z.string().min(1).max(200) })).default([]),
});

// PATCH /api/goals/[id]
export const updateGoalSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  emoji: z.string().max(8).optional(),
  category: z.string().min(1).max(100).optional(),
  goalType: z.enum(["timer", "checkbox", "steps"]).optional(),
  dailyTarget: z.number().min(0).optional(),
  priority: z.enum(["must", "should", "could"]).optional(),
  activeDays: z.array(z.number().int().min(0).max(6)).optional(),
  description: z.string().max(1000).nullable().optional(),
  motivation: z.string().max(500).nullable().optional(),
  pomodoroSettings: z.unknown().optional(),
  sortOrder: z.number().int().optional(),
  isArchived: z.boolean().optional(),
  archivedAt: z.string().datetime().nullable().optional(),
  steps: z.array(z.object({ id: cuid.optional(), name: z.string().min(1).max(200) })).optional(),
});

// PATCH /api/goals/reorder, /api/chores/reorder, /api/extra-curriculars/reorder
export const reorderSchema = z.object({
  orderedIds: z.array(cuid).min(1),
});

// POST /api/chores
export const createChoreSchema = z.object({
  name: z.string().min(1).max(200),
  emoji: z.string().max(8).default("🧹"),
  deadline: z.string().min(1),
  estimatedMinutes: z.number().int().min(1).max(9999).default(30),
  description: z.string().max(1000).nullable().optional(),
});

// PATCH /api/chores/[id]
export const updateChoreSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  emoji: z.string().max(8).optional(),
  deadline: z.string().min(1).optional(),
  estimatedMinutes: z.number().int().min(1).max(9999).optional(),
  description: z.string().max(1000).nullable().optional(),
});

// POST /api/chores/toggle
export const choreToggleSchema = z.object({ id: cuid });

// POST /api/chores/log-time
export const choreLogTimeSchema = z.object({
  choreId: cuid,
  minutesSpent: z.number().positive(),
});

// POST /api/journal
export const journalSchema = z.object({
  content: z.string().max(10000).optional(),
  mood: z.number().int().min(1).max(5).optional(),
  date: dateString.optional(),
});

// POST /api/energy
export const energySchema = z.object({
  level: z.number().int().min(1).max(5),
  note: z.string().max(500).optional(),
});

// POST /api/timer/start
export const timerStartSchema = z.object({ goalId: cuid });

// POST /api/timer/stop
export const timerStopSchema = z.object({
  sessionId: cuid,
  focusRating: z.number().int().min(1).max(5).optional(),
  elapsed: z.number().positive().optional(),
});

// POST /api/timer/cancel
export const timerCancelSchema = z.object({ sessionId: cuid });

// POST /api/timer/manual
export const timerManualSchema = z.object({
  goalId: cuid,
  minutes: z.number().positive(),
  date: dateString.optional(),
  focusRating: z.number().int().min(1).max(5).optional(),
});

// POST /api/scores
export const scoresSchema = z.object({ date: dateString.optional() });

// POST /api/logs/toggle
export const logsToggleSchema = z.object({
  goalId: cuid,
  date: dateString.optional(),
});

// POST /api/streaks?action=freeze
export const streakFreezeSchema = z.object({ goalId: cuid.optional() });

// POST /api/rewards
export const createRewardSchema = z.object({
  name: z.string().min(1).max(200),
  emoji: z.string().max(8).default("🎁"),
  cost: z.number().int().positive(),
  description: z.string().max(500).optional(),
});

// POST /api/rewards/redeem
export const redeemRewardSchema = z.object({ rewardId: cuid });

// POST /api/steps/complete and /api/steps/uncomplete
export const stepActionSchema = z.object({ stepId: cuid });

// POST /api/stripe/checkout
export const stripeCheckoutSchema = z.object({ priceId: z.string().min(1) });

// POST /api/extra-curriculars
export const createExtraCurricularSchema = z.object({
  name: z.string().min(1).max(200),
  emoji: z.string().max(8).default("✨"),
  targetMinutes: z.number().int().positive().optional(),
});

// PATCH /api/extra-curriculars/[id]
export const updateExtraCurricularSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  emoji: z.string().max(8).optional(),
  targetMinutes: z.number().int().positive().nullable().optional(),
  sortOrder: z.number().int().optional(),
});

// POST /api/extra-curriculars/toggle
export const extraCurricularToggleSchema = z.object({ id: cuid });

// POST /api/extra-curriculars/log-time
export const extraCurricularLogTimeSchema = z.object({
  ecId: cuid,
  minutesSpent: z.number().positive(),
});

// PATCH /api/settings
export const updateSettingsSchema = z.object({
  hyperfocusGuardEnabled: z.boolean().optional(),
  hyperfocusGuardMinutes: z.number().int().min(30).max(480).optional(),
  defaultWorkMinutes: z.number().int().min(5).max(90).optional(),
  defaultBreakMinutes: z.number().int().min(1).max(30).optional(),
  weeklyFreezeLimit: z.number().int().min(0).max(3).optional(),
  theme: z.string().max(50).optional(),
  journeyEnabled: z.boolean().optional(),
});

// ─── Journey / Islands ──────────────────────────────────────────────────────

// POST /api/islands
export const createIslandSchema = z.object({
  name: z.string().min(1).max(100),
  emoji: z.string().max(8).default("🏝️"),
  description: z.string().max(500).optional(),
  sortOrder: z.number().int().default(0),
});

// PATCH /api/islands/[id]
export const updateIslandSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  emoji: z.string().max(8).optional(),
  description: z.string().max(500).nullable().optional(),
});

// PATCH /api/islands/reorder
export const reorderIslandsSchema = z.object({
  ids: z.array(z.string().min(1)).min(1),
});

// PATCH /api/islands/[id]/assign-goal  — assign a goal to this island
export const assignGoalSchema = z.object({
  goalId: cuid,
  islandOrder: z.number().int().min(0).default(0),
});

// PATCH /api/goals/[id]/island  — move a goal to a different island (or remove)
export const moveGoalIslandSchema = z.object({
  islandId: z.string().min(1).nullable(), // null = remove from journey
});

// PATCH /api/user
export const updateUserSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  age: z.number().int().positive().optional(),
  onboardingCompleted: z.boolean().optional(),
  theme: z.string().max(50).optional(),
});
