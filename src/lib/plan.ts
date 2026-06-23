// ── Training plan data ─────────────────────────────────────
// Carbon Lime · Push / Pull / Legs split.

export interface Exercise {
  name: string;
  muscle: string;
  sets: string;
  note: string;
  /** Image filename in /public, e.g. "Dumbbell-Press.gif". */
  gif?: string;
}

export interface TrainingDay {
  label: string;
  typeLabel: string;
  sub: string;
  warmup: string;
  exercises: Exercise[];
  tip: string;
}

export interface WeekDay {
  key: string;
  short: string;
  type: string;
  off: boolean;
}

export const WEEK: WeekDay[] = [
  { key: "sat", short: "Sat", type: "Push", off: false },
  { key: "sun", short: "Sun", type: "Pull", off: false },
  { key: "mon", short: "Mon", type: "Legs", off: false },
  { key: "tue", short: "Tue", type: "Rest", off: true },
  { key: "wed", short: "Wed", type: "Push", off: false },
  { key: "thu", short: "Thu", type: "Pull", off: false },
  { key: "fri", short: "Fri", type: "Rest", off: true },
];

export const PLAN: Record<string, TrainingDay> = {
  sat: {
    label: "Saturday",
    typeLabel: "Push · Day 1",
    sub: "Chest · Shoulders · Triceps",
    warmup: "5–7 min treadmill or bike, light pace",
    exercises: [
      {
        name: "Incline barbell / dumbbell bench press",
        muscle: "Upper chest — key for chest-over-belly profile",
        sets: "4 × 10",
        note: "Priority #1. Upper chest lifts your whole chest shape.",
        gif: "barbell-incline-bench-press.webp",
      },
      {
        name: "Flat dumbbell bench press",
        muscle: "Overall chest mass",
        sets: "3 × 10",
        note: "Full stretch at bottom, squeeze at top.",
        gif: "Dumbbell-Press.gif",
      },
      {
        name: "Pec deck fly (machine)",
        muscle: "Inner chest, chest width",
        sets: "3 × 12",
        note: "Slow and controlled — feel the squeeze.",
        gif: "Pec-Deck-Fly.gif",
      },
      {
        name: "Dumbbell shoulder press (seated)",
        muscle: "Front & side delts — adds width",
        sets: "3 × 10",
        note: "Do not arch lower back, core tight.",
        gif: "dumbbell-seated-shoulder-press.webp",
      },
      {
        name: "Lateral raises (dumbbell)",
        muscle: "Side delts — widens your frame visually",
        sets: "3 × 15",
        note: "Very light weight. Slight bend in elbow.",
        gif: "dumbbell-lateral-raise.webp",
      },
      {
        name: "Cable tricep pushdown",
        muscle: "Triceps — adds arm thickness",
        sets: "3 × 12",
        note: "Elbows pinned to sides throughout.",
        gif: "cable-pushdown.webp",
      },
    ],
    tip: "Saturday sets your week’s tone. Incline chest is the #1 priority for you — it builds the upper chest that sits above your belly and immediately changes your profile. Never skip or rush this.",
  },
  sun: {
    label: "Sunday",
    typeLabel: "Pull · Day 1",
    sub: "Back · Biceps · Rear delts · Forearms",
    warmup: "5–7 min bike or row machine",
    exercises: [
      {
        name: "Lat pulldown — wide grip",
        muscle: "Lats — creates V-taper, makes waist look smaller",
        sets: "4 × 10",
        note: "Pull to upper chest, lean back slightly, controlled.",
      },
      {
        name: "Seated cable row",
        muscle: "Mid back, rhomboids",
        sets: "3 × 10",
        note: "Squeeze shoulder blades hard at end of each rep.",
      },
      {
        name: "Single arm dumbbell row",
        muscle: "Lats, mid back",
        sets: "3 × 10 each",
        note: "Knee on bench, pull elbow toward hip.",
      },
      {
        name: "Face pulls (cable)",
        muscle: "Rear delts, posture muscles",
        sets: "3 × 15",
        note: "Helps fix forward posture which worsens belly appearance.",
      },
      {
        name: "Barbell / dumbbell curl",
        muscle: "Biceps",
        sets: "3 × 12",
        note: "Full extension at bottom, no swinging.",
      },
      {
        name: "Hammer curl",
        muscle: "Biceps + forearm thickness",
        sets: "3 × 12",
        note: "Directly targets thin arm and wrist area.",
      },
      {
        name: "Wrist curl (dumbbell, both directions)",
        muscle: "Forearms — wrist size over time",
        sets: "3 × 15",
        note: "Slow reps, full range. Targets thin wrist concern.",
      },
    ],
    tip: "A wide back makes your waist look narrower without losing any belly fat — pure illusion of shape. Face pulls specifically fix posture which is a big part of why your belly looks like it protrudes.",
  },
  mon: {
    label: "Monday",
    typeLabel: "Legs + Core",
    sub: "Quads · Hamstrings · Glutes · Abs",
    warmup: "5 min bike · 15 bodyweight squats · leg swings",
    exercises: [
      {
        name: "Barbell squat",
        muscle: "Quads, glutes, core — biggest mass builder",
        sets: "4 × 10",
        note: "Chest up, knees track toes, go to parallel.",
      },
      {
        name: "Leg press (machine)",
        muscle: "Quads, glutes",
        sets: "3 × 12",
        note: "Feet shoulder-width. Do not lock knees at top.",
      },
      {
        name: "Lying leg curl (machine)",
        muscle: "Hamstrings",
        sets: "3 × 12",
        note: "Slow on the way down — 2 seconds eccentric.",
      },
      {
        name: "Standing calf raise",
        muscle: "Calves",
        sets: "3 × 15",
        note: "Full stretch at bottom, pause at top.",
      },
      {
        name: "Plank",
        muscle: "Core, transverse abs",
        sets: "3 × 30–45 sec",
        note: "Straight line, no sagging hips — core tight throughout.",
      },
      {
        name: "Hanging knee raise",
        muscle: "Lower abs",
        sets: "3 × 12",
        note: "Directly targets belly area. Control the swing.",
      },
      {
        name: "Cable woodchop",
        muscle: "Obliques — tightens waist sides",
        sets: "3 × 12 each",
        note: "Rotate from core, not arms.",
      },
    ],
    tip: "Never skip leg day. Squats and leg press trigger more testosterone and growth hormone than any upper body lift — they grow your whole body. Core work here directly addresses your belly concern.",
  },
  wed: {
    label: "Wednesday",
    typeLabel: "Push · Day 2",
    sub: "Chest (heavier) · Shoulders · Triceps",
    warmup: "5–7 min treadmill",
    exercises: [
      {
        name: "Flat barbell bench press",
        muscle: "Overall chest mass — main strength builder",
        sets: "4 × 8",
        note: "Heavier than Saturday. This is your main strength lift.",
      },
      {
        name: "Incline dumbbell press",
        muscle: "Upper chest — second hit this week",
        sets: "3 × 10",
        note: "Upper chest gets trained twice per week intentionally.",
      },
      {
        name: "Dumbbell chest fly (flat)",
        muscle: "Chest stretch, inner chest",
        sets: "3 × 12",
        note: "Wide arc, feel the stretch, squeeze center.",
      },
      {
        name: "Overhead press — barbell or dumbbell",
        muscle: "Shoulders — builds width and mass",
        sets: "3 × 8",
        note: "Standing or seated, core braced.",
      },
      {
        name: "Lateral raises",
        muscle: "Side delts",
        sets: "3 × 15",
        note: "Same as Saturday — try slightly heavier.",
      },
      {
        name: "Lying EZ bar tricep extension",
        muscle: "Triceps long head — arm size from side view",
        sets: "3 × 10",
        note: "Lower behind head slowly, extend fully.",
      },
    ],
    tip: "Wednesday is your heavier push day — aim to beat Saturday’s weights on flat bench by small amounts each week. That progressive overload is what actually builds size. Track your weights in your phone.",
  },
  thu: {
    label: "Thursday",
    typeLabel: "Pull · Day 2 + Arms",
    sub: "Back · Biceps · Forearms · Grip",
    warmup: "5–7 min bike or row machine",
    exercises: [
      {
        name: "Pull-ups or assisted pull-ups",
        muscle: "Lats, biceps — best width builder",
        sets: "3 × max (6–8)",
        note: "Use assisted machine if needed. Progress weekly.",
      },
      {
        name: "Chest-supported dumbbell row",
        muscle: "Mid back — no lower back fatigue",
        sets: "3 × 10",
        note: "Lie face down on incline bench, row both arms.",
      },
      {
        name: "Close grip lat pulldown",
        muscle: "Lower lats — V-taper detail",
        sets: "3 × 12",
        note: "Different angle from Sunday wide grip.",
      },
      {
        name: "Reverse grip lat pulldown",
        muscle: "Biceps + lower lats",
        sets: "3 × 12",
        note: "Palms facing you — hits bicep differently.",
      },
      {
        name: "Preacher curl (EZ bar)",
        muscle: "Biceps peak",
        sets: "3 × 10",
        note: "No momentum — pure isolation.",
      },
      {
        name: "Concentration curl",
        muscle: "Biceps shape",
        sets: "3 × 12 each",
        note: "Slow squeeze at top, full extension at bottom.",
      },
      {
        name: "Farmer’s carry",
        muscle: "Forearms, grip, traps",
        sets: "3 × 30 sec",
        note: "Heavy dumbbells. Best exercise for thin wrists and hands.",
      },
    ],
    tip: "Farmer’s carry is the single best exercise for your thin wrist and hand concern — nothing else builds grip and forearm thickness as efficiently. Results show in 3–4 months of consistency.",
  },
};
