import type { WeekdayKey, WorkoutDayId } from '../utils/storage';

export interface TimerSpec {
  mode: 'countdown' | 'stopwatch';
  seconds?: number;
  label: string;
}

export interface ExerciseAlternative {
  id: string;
  name: string;
  note?: string;
  spineCue?: string;
  talktofitId?: string;
  formCues: string[];
}

export interface ExerciseItem {
  id: string;
  name: string;
  sets: number;
  targetReps: string;
  /** Default numeric or short rep placeholder for set logger */
  defaultRepsValue: string;
  /** Whether weight input (lbs) is typically logged for this movement */
  tracksWeight: boolean;
  /** Short spine-safety highlight shown right on the card */
  spineCue?: string;
  /** Apartment-gym swap badge text when swapped from commercial machine */
  swappedFrom?: string;
  /** Optional toggleable alternative movement (for swapped lower-body exercises) */
  alternative?: ExerciseAlternative;
  /** Optional built-in hold/stopwatch timer specification */
  timer?: TimerSpec;
  /** Closest matching exercise ID in TalktoFit catalog.json (populated/verified in Task 6) */
  talktofitId?: string;
  /** Concise step-by-step form cues shown in the drawer (and fallback when no 3D match exists) */
  formCues: string[];
}

export interface WarmUpPhase {
  id: string;
  phaseNumber: number;
  title: string;
  subtitle: string;
  exercises: ExerciseItem[];
}

export interface WorkoutDayPlan {
  id: WorkoutDayId;
  shortTitle: string;
  title: string;
  subtitle: string;
  isRestDay: boolean;
  goals: {
    cardioMinutes?: number;
    stepsTarget: number;
  };
  exercises: ExerciseItem[];
}

export const WEEKDAYS: Array<{ key: WeekdayKey; short: string; full: string }> = [
  { key: 'mon', short: 'Mon', full: 'Monday' },
  { key: 'tue', short: 'Tue', full: 'Tuesday' },
  { key: 'wed', short: 'Wed', full: 'Wednesday' },
  { key: 'thu', short: 'Thu', full: 'Thursday' },
  { key: 'fri', short: 'Fri', full: 'Friday' },
  { key: 'sat', short: 'Sat', full: 'Saturday' },
  { key: 'sun', short: 'Sun', full: 'Sunday' },
];

export const WARM_UP_PHASES: WarmUpPhase[] = [
  {
    id: 'warmup-phase-1',
    phaseNumber: 1,
    title: 'Phase 1 — Pulse Raises',
    subtitle: 'Elevate heart rate & warm synovial fluid',
    exercises: [
      {
        id: 'wu-march-in-place',
        name: 'March in place',
        sets: 1,
        targetReps: '30s',
        defaultRepsValue: '30s',
        tracksWeight: false,
        timer: { mode: 'countdown', seconds: 30, label: '30s March' },
        talktofitId: 'high-knees-running',
        formCues: [
          'Stand tall with ribs stacked over pelvis and light core brace.',
          'Drive knees up to hip height with brisk, rhythmic opposite-arm swings.',
          'Land softly on mid-foot and keep steady nasal breathing for 30 seconds.',
        ],
      },
    ],
  },
  {
    id: 'warmup-phase-2',
    phaseNumber: 2,
    title: 'Phase 2 — Dynamic Mobility',
    subtitle: 'Lubricate neck, shoulders, spine, hips & ankles',
    exercises: [
      {
        id: 'wu-neck-circles',
        name: 'Neck circles',
        sets: 1,
        targetReps: '10 each side',
        defaultRepsValue: '10/side',
        tracksWeight: false,
        formCues: [
          'Relax shoulders away from ears and keep upper back tall.',
          'Draw slow, controlled circles—10 clockwise and 10 counter-clockwise.',
          'Avoid forcing end-range extension if neck feels tight.',
        ],
      },
      {
        id: 'wu-arm-circles',
        name: 'Arm circles',
        sets: 1,
        targetReps: '10 each side',
        defaultRepsValue: '10/side',
        tracksWeight: false,
        talktofitId: 'arm-circles-front-back',
        formCues: [
          'Extend arms out to shoulder height with palms facing down.',
          'Make 10 controlled forward circles then 10 backward circles, gradually widening.',
          'Keep ribcage down so motion comes from the shoulder joints, not lower back.',
        ],
      },
      {
        id: 'wu-cat-cow',
        name: 'Cat cow',
        sets: 1,
        targetReps: '6 reps',
        defaultRepsValue: '6',
        tracksWeight: false,
        spineCue: 'Move slowly through pain-free spinal range.',
        talktofitId: 'cat-camel',
        formCues: [
          'Start on hands and knees with wrists under shoulders and knees under hips.',
          'Inhale to gently drop belly and lift chest (Cow); exhale to round spine smoothly (Cat).',
          'Keep movements smooth and controlled—no snapping into lower-back extension.',
        ],
      },
      {
        id: 'wu-front-back-leg-swings',
        name: 'Front-back leg swings',
        sets: 1,
        targetReps: '10 each leg',
        defaultRepsValue: '10/leg',
        tracksWeight: false,
        spineCue: 'Brace core so lower back does not arch on backswing.',
        talktofitId: 'leg-swings-front-to-back',
        formCues: [
          'Hold a rack or wall lightly for balance while standing tall.',
          'Swing the outside leg forward and back smoothly for 10 reps per leg.',
          'Keep pelvis level and hinge from the hip rather than swinging the lumbar spine.',
        ],
      },
      {
        id: 'wu-ankle-circles',
        name: 'Ankle circles',
        sets: 1,
        targetReps: '6 each side/leg',
        defaultRepsValue: '6/side',
        tracksWeight: false,
        talktofitId: 'seated-ankle-circles',
        formCues: [
          'Lift one foot slightly off the ground while holding a stable support.',
          'Trace big, slow circles with your toes—6 clockwise and 6 counter-clockwise per ankle.',
          'Keep the shin relatively still so the ankle joint does the work.',
        ],
      },
    ],
  },
  {
    id: 'warmup-phase-3',
    phaseNumber: 3,
    title: 'Phase 3 — Activation',
    subtitle: 'Wake up thoracic mobility, hips & scapular stabilizers',
    exercises: [
      {
        id: 'wu-worlds-greatest-stretch',
        name: "World's greatest stretch",
        sets: 1,
        targetReps: '3 each side',
        defaultRepsValue: '3/side',
        tracksWeight: false,
        spineCue: 'Rotate through mid-back (thoracic spine), keep hips square.',
        talktofitId: 'worlds-greatest-stretch',
        formCues: [
          'Step into a deep lunge with back knee lifted or resting softly on a pad.',
          'Plant the opposite hand on the floor and rotate the inside arm toward the ceiling.',
          'Hold 2 seconds at the top, return elbow toward instep, and complete 3 reps per side.',
        ],
      },
      {
        id: 'wu-scapular-push-ups',
        name: 'Scapular push ups',
        sets: 1,
        targetReps: '12 reps',
        defaultRepsValue: '12',
        tracksWeight: false,
        talktofitId: 'push-up-plus',
        formCues: [
          'Hold a straight-arm plank (or incline on bench) with elbows locked.',
          'Squeeze shoulder blades together to lower chest 1–2 inches, then push floor away to protract.',
          'Keep glutes and abs braced so hips stay completely still for all 12 reps.',
        ],
      },
    ],
  },
];

export const DEAD_HANGS_EXERCISE: ExerciseItem = {
  id: 'daily-dead-hangs',
  name: 'Dead Hangs',
  sets: 2,
  targetReps: '5–10s+ (build up)',
  defaultRepsValue: '10s',
  tracksWeight: false,
  spineCue: 'Decompresses spine, improves grip & shoulder mobility.',
  timer: { mode: 'stopwatch', label: 'Hang Stopwatch' },
  talktofitId: 'dead-hang',
  formCues: [
    'Grip pull-up bar shoulder-width with palms facing forward (overhand).',
    'Let hips hang heavy and relax lower back while keeping a slight active engagement in shoulders.',
    'Start with 5–10s per set and gradually build duration as grip and shoulders adapt.',
  ],
};

export const DAILY_SCIATICA_STRETCHES: ExerciseItem[] = [
  {
    id: 'sci-cat-cow',
    name: 'Cat Cow Pose',
    sets: 2,
    targetReps: '10',
    defaultRepsValue: '10',
    tracksWeight: false,
    spineCue: 'Gentle spinal mobilization—never push into sharp pain.',
    talktofitId: 'cat-camel',
    formCues: [
      'Hands under shoulders, knees under hips on a mat.',
      'Slowly alternate between gentle spinal flexion (Cat) and soft extension (Cow).',
      'Match each rep to a slow exhale/inhale for 2 sets of 10.',
    ],
  },
  {
    id: 'sci-cobra-dynamic',
    name: 'Cobra Dynamic',
    sets: 2,
    targetReps: '10',
    defaultRepsValue: '10',
    tracksWeight: false,
    spineCue: 'Keep pelvis relaxed on the floor; press only to comfortable range.',
    talktofitId: 'prone-press-up-spinal-extension',
    formCues: [
      'Lie face down with hands placed beneath shoulders and glutes relaxed.',
      'Press through palms to gently lift chest while keeping hips anchored to the mat.',
      'Pause 1–2 seconds at the top and lower smoothly for 2 sets of 10.',
    ],
  },
  {
    id: 'sci-prone-scorpion',
    name: 'Prone Scorpion, each leg',
    sets: 2,
    targetReps: '10',
    defaultRepsValue: '10/leg',
    tracksWeight: false,
    spineCue: 'Keep chest anchored; rotate smoothly without jerking lower back.',
    formCues: [
      'Lie face down with arms extended out to a T for stability.',
      'Bend one knee and reach that foot slowly across toward the opposite hand.',
      'Return with control and alternate legs for 10 reps per leg.',
    ],
  },
  {
    id: 'sci-hip-flexor-stretch',
    name: 'Hip Flexor Stretch',
    sets: 2,
    targetReps: '15',
    defaultRepsValue: '15',
    tracksWeight: false,
    spineCue: 'Tuck tailbone gently (posterior pelvic tilt) instead of arching back.',
    talktofitId: 'half-kneeling-hip-flexor-rock',
    formCues: [
      'Kneel in a half-kneeling stance with back knee on a pad.',
      'Squeeze the back glute and tuck pelvis slightly, then shift forward gently.',
      'Feel a clean stretch in the front of the hip without lumbar hyperextension.',
    ],
  },
  {
    id: 'sci-sitting-glute-stretch',
    name: 'Sitting Glute Stretch',
    sets: 2,
    targetReps: '30s',
    defaultRepsValue: '30s',
    tracksWeight: false,
    timer: { mode: 'countdown', seconds: 30, label: '30s Hold' },
    spineCue: 'Hinge forward with a flat back—do not round lumbar spine.',
    formCues: [
      'Sit upright on a chair or bench and cross one ankle over the opposite knee.',
      'Sit tall through the crown of your head and lean forward slightly from the hips.',
      'Hold 30 seconds each side while breathing deeply.',
    ],
  },
  {
    id: 'sci-hamstring-stretch',
    name: 'Hamstring Stretch',
    sets: 2,
    targetReps: '15s',
    defaultRepsValue: '15s',
    tracksWeight: false,
    timer: { mode: 'countdown', seconds: 15, label: '15s Hold' },
    spineCue: 'Keep slight bend in knee if nerve tension pulls behind knee.',
    formCues: [
      'Place one heel forward on a low bench or floor with toes pointing up.',
      'Keep your spine tall and hinge gently at the hips until you feel a mild mid-hamstring stretch.',
      'Hold 15 seconds per side; avoid aggressive tugging.',
    ],
  },
  {
    id: 'sci-piriformis-stretch',
    name: 'Piriformis Stretch',
    sets: 2,
    targetReps: '15s',
    defaultRepsValue: '15s',
    tracksWeight: false,
    timer: { mode: 'countdown', seconds: 15, label: '15s Hold' },
    spineCue: 'Keep head and lower back resting flat on the floor.',
    formCues: [
      'Lie on your back with knees bent; cross one ankle over the opposite thigh (figure-4).',
      'Thread hands behind the bottom thigh and draw it gently toward your chest.',
      'Hold 15 seconds per side while keeping tailbone heavy on the mat.',
    ],
  },
];

const LOWER_SWAPPED_LEG_EXTENSION = (prefix: string): ExerciseItem => ({
  id: `${prefix}-leg-extension`,
  name: 'Seated Banded / Cable Leg Extension',
  sets: 4,
  targetReps: '15',
  defaultRepsValue: '15',
  tracksWeight: true,
  swappedFrom: 'Leg Extension',
  spineCue: 'Keep neutral spine.',
  talktofitId: 'machine-leg-extension',
  alternative: {
    id: `${prefix}-leg-extension-alt`,
    name: 'Step-Ups / Light DB Bulgarian Split Squats',
    note: 'Apartment-gym quad alternative',
    spineCue: 'Keep neutral spine and control knee tracking over mid-foot.',
    talktofitId: 'dumbbell-bulgarian-split-squat',
    formCues: [
      'Set a stable bench at knee height (or elevate rear foot for light DB split squats).',
      'Brace core, keep torso tall with neutral spine, and drive through the front heel.',
      'Lower slowly under control without bouncing off the bottom.',
    ],
  },
  formCues: [
    'Sit tall on a bench with a resistance band or low-cable ankle strap secured behind you.',
    'Keep neutral spine and brace abs so your pelvis does not tuck under.',
    'Extend the knee smoothly to full quad squeeze, pause 1 second, and lower with control.',
  ],
});

const LOWER_SWAPPED_HAMSTRING_CURL = (prefix: string): ExerciseItem => ({
  id: `${prefix}-hamstring-curl`,
  name: 'Swiss Ball Hamstring Curl / Light DB Romanian Deadlift',
  sets: 4,
  targetReps: '15',
  defaultRepsValue: '15',
  tracksWeight: true,
  swappedFrom: 'Hamstring Curl',
  spineCue: 'Hinge at hips with neutral spine.',
  talktofitId: 'deficit-dumbbell-romanian-deadlift',
  alternative: {
    id: `${prefix}-hamstring-curl-alt`,
    name: 'Banded / Cable Hamstring Curl',
    note: 'Seated or prone apartment-gym swap',
    spineCue: 'Keep hips flat and neutral—do not arch lower back when curling.',
    talktofitId: 'band-leg-curl',
    formCues: [
      'Anchor a band or low cable around your ankles while seated or lying prone on a mat.',
      'Keep thighs steady and curl heels toward glutes smoothly.',
      'Control the eccentric return without letting the lower back arch.',
    ],
  },
  formCues: [
    'Swiss Ball Curl: Bridge hips up with heels on ball, curl ball toward glutes while keeping core tight.',
    'Light DB RDL: Soft knees, push hips straight back, hinge at hips with neutral spine.',
    'Stop when hamstrings are fully loaded and drive hips forward with glutes.',
  ],
});

export const WORKOUT_DAYS: Record<WorkoutDayId, WorkoutDayPlan> = {
  upper1: {
    id: 'upper1',
    shortTitle: 'Upper 1',
    title: 'Day 1 — Upper Body',
    subtitle: 'Chest, back, shoulders, arms & spine-safe core',
    isRestDay: false,
    goals: {
      cardioMinutes: 20,
      stepsTarget: 10000,
    },
    exercises: [
      {
        id: 'u1-machine-chest-press',
        name: 'Machine chest press',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Keep upper back & glutes planted flat on the pad.',
        talktofitId: 'machine-chest-press',
        formCues: [
          'Adjust seat so handles align with mid-chest and elbows track at ~45°.',
          'Plant feet firmly and keep shoulder blades retracted against the pad.',
          'Press smoothly without locking elbows hard, then control a 2-second return.',
        ],
      },
      {
        id: 'u1-smith-incline-press',
        name: 'Smith machine incline chest press',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Maintain subtle upper-back arch without over-arching lower back.',
        talktofitId: 'smith-machine-incline-bench-press',
        formCues: [
          'Set bench to 30° incline so bar lowers cleanly to upper chest.',
          'Keep wrists stacked directly over elbows and feet planted firmly.',
          'Lower under control and press evenly to full upper-chest contraction.',
        ],
      },
      {
        id: 'u1-seated-cable-row',
        name: 'Seated cable row',
        sets: 4,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Keep torso upright—avoid rounding or swinging lower back.',
        talktofitId: 'machine-seated-cable-row',
        formCues: [
          'Sit tall with knees slightly bent and chest lifted.',
          'Pull handle toward lower ribs by driving elbows back and squeezing shoulder blades.',
          'Resist leaning backward at the finish; extend arms smoothly without rounding spine.',
        ],
      },
      {
        id: 'u1-wide-lat-pulldown',
        name: 'Wide grip lat pull down',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Slight natural lean back—brace ribs down, no lumbar sway.',
        talktofitId: 'wide-grip-lat-pulldown',
        formCues: [
          'Lock thighs snugly under pad and take a grip slightly wider than shoulders.',
          'Initiate by pulling shoulder blades down, then drive elbows toward hips to upper chest.',
          'Control the bar back up to a full lat stretch without shrugging neck.',
        ],
      },
      {
        id: 'u1-seated-db-shoulder-press',
        name: 'Seated DB shoulder press',
        sets: 4,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Keep lower back supported against the upright bench pad.',
        talktofitId: 'dumbbell-seated-overhead-press',
        formCues: [
          'Set bench near upright (80–85°) and brace abs against the pad.',
          'Start dumbbells at ear height with elbows slightly forward (~30° scapular plane).',
          'Press overhead smoothly without flaring ribs; lower slowly to ear level.',
        ],
      },
      {
        id: 'u1-bicep-cable-curls',
        name: 'Bicep cable curls',
        sets: 4,
        targetReps: '15',
        defaultRepsValue: '15',
        tracksWeight: true,
        talktofitId: 'cable-bar-curl',
        formCues: [
          'Stand tall facing low pulley with elbows pinned softly by your ribs.',
          'Curl bar toward shoulders while keeping wrists neutral and torso still.',
          'Lower slowly to full arm extension to keep constant cable tension.',
        ],
      },
      {
        id: 'u1-tricep-pushdown',
        name: 'Tricep push down',
        sets: 4,
        targetReps: '15',
        defaultRepsValue: '15',
        tracksWeight: true,
        talktofitId: 'cable-bar-pushdown',
        formCues: [
          'Stand tall with a slight hip hinge and elbows glued to your sides.',
          'Press attachment straight down until arms fully extend and squeeze triceps.',
          'Let forearms rise only to 90° without elbows drifting forward.',
        ],
      },
      {
        id: 'u1-planks',
        name: 'Planks',
        sets: 3,
        targetReps: '60s',
        defaultRepsValue: '60s',
        tracksWeight: false,
        spineCue: 'Squeeze glutes & tuck ribs—never let hips sag into lower back.',
        timer: { mode: 'countdown', seconds: 60, label: '60s Plank' },
        talktofitId: 'front-plank-on-elbows',
        formCues: [
          'Elbows directly under shoulders, forearms parallel, toes tucked.',
          'Squeeze glutes and quads while pulling belly button gently toward spine.',
          'Hold a straight line from ears to heels for 60 seconds with steady breathing.',
        ],
      },
      {
        id: 'u1-deadbugs',
        name: 'Deadbugs',
        sets: 3,
        targetReps: '15',
        defaultRepsValue: '15',
        tracksWeight: false,
        spineCue: 'Press lower back flat into the floor throughout every rep.',
        talktofitId: 'dead-bug',
        formCues: [
          'Lie on your back with arms straight up and knees bent 90° over hips.',
          'Exhale and press lumbar spine into the mat while extending opposite arm and leg.',
          'Stop before your lower back lifts off the floor, then return slowly and switch.',
        ],
      },
    ],
  },

  lower1: {
    id: 'lower1',
    shortTitle: 'Lower 1',
    title: 'Day 2 — Lower Body',
    subtitle: 'Spine-friendly quads, hamstrings, glutes & core stability',
    isRestDay: false,
    goals: {
      cardioMinutes: 20,
      stepsTarget: 10000,
    },
    exercises: [
      {
        id: 'l1-swiss-ball-squats',
        name: 'Swiss Ball squats',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Keep lower back supported smoothly against the Swiss ball.',
        talktofitId: 'bodyweight-squat',
        formCues: [
          'Place Swiss ball behind lower-mid back against a wall with feet slightly forward.',
          'Lower smoothly until thighs reach parallel while keeping knees aligned over toes.',
          'Drive through mid-foot and heels to stand tall without locking knees hard.',
        ],
      },
      LOWER_SWAPPED_LEG_EXTENSION('l1'),
      LOWER_SWAPPED_HAMSTRING_CURL('l1'),
      {
        id: 'l1-glute-bridges-db',
        name: 'Glute bridges DB',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Finish with glute squeeze & level pelvis—do not hyperextend lower back.',
        talktofitId: 'glute-bridge',
        formCues: [
          'Lie on back with knees bent, feet hip-width, and dumbbell resting across hip crease.',
          'Drive through heels to lift hips until torso forms a straight line from shoulders to knees.',
          'Pause 1 second squeezing glutes hard, then lower smoothly to the mat.',
        ],
      },
      {
        id: 'l1-weighted-calf-raises',
        name: 'Weighted Calf Raises',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        talktofitId: 'kettlebell-calf-raise',
        formCues: [
          'Stand tall holding dumbbells with balls of feet on a low plate or step.',
          'Lower heels slowly to a gentle stretch, then drive straight up onto big toes.',
          'Pause 1 second at peak contraction for every rep.',
        ],
      },
      {
        id: 'l1-clamshells',
        name: 'Clamshells',
        sets: 4,
        targetReps: '15',
        defaultRepsValue: '15',
        tracksWeight: false,
        spineCue: 'Keep pelvis stacked vertically—do not roll hips backward.',
        talktofitId: 'banded-clamshell',
        formCues: [
          'Lie on your side with hips stacked, knees bent ~45°, and feet together.',
          'Lift the top knee using your outer glute without rocking your pelvis back.',
          'Pause briefly at the top and lower slowly for 15 reps each side.',
        ],
      },
      {
        id: 'l1-side-planks-dynamic',
        name: 'Side Planks dynamic, each side',
        sets: 3,
        targetReps: '15',
        defaultRepsValue: '15/side',
        tracksWeight: false,
        spineCue: 'Keep shoulders, hips & ankles stacked in one clean plane.',
        talktofitId: 'elbow-side-plank',
        formCues: [
          'Set elbow directly beneath shoulder and stack feet (or bend bottom knee to scale).',
          'Lower hip smoothly toward the mat, then drive hips back up using obliques.',
          'Complete 15 controlled reps on each side without twisting the spine.',
        ],
      },
      {
        id: 'l1-bird-dog',
        name: 'Bird Dog, each side',
        sets: 3,
        targetReps: '15',
        defaultRepsValue: '15/side',
        tracksWeight: false,
        spineCue: 'Brace core to keep hips level and prevent lower-back sagging.',
        talktofitId: 'bird-dog',
        formCues: [
          'Start on hands and knees with neutral spine and eyes looking between thumbs.',
          'Extend opposite arm and leg straight back (heel height, not higher than hip).',
          'Pause 2 seconds with zero hip shift, then return slowly for 15 reps each side.',
        ],
      },
    ],
  },

  upper2: {
    id: 'upper2',
    shortTitle: 'Upper 2',
    title: 'Day 3 — Upper Body 2',
    subtitle: 'Hypertrophy upper push/pull, arms & anti-lateral core',
    isRestDay: false,
    goals: {
      cardioMinutes: 20,
      stepsTarget: 10000,
    },
    exercises: [
      {
        id: 'u2-machine-chest-press',
        name: 'Machine chest press',
        sets: 4,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Keep upper back & glutes planted flat on the pad.',
        talktofitId: 'machine-chest-press',
        formCues: [
          'Adjust seat so handles line up with mid-chest and elbows sit slightly below shoulders.',
          'Keep shoulder blades pinched back and feet braced into the floor.',
          'Press smoothly and control the eccentric back to a comfortable chest stretch.',
        ],
      },
      {
        id: 'u2-pec-dec-flys',
        name: 'Pec Dec Flys',
        sets: 3,
        targetReps: '15',
        defaultRepsValue: '15',
        tracksWeight: true,
        talktofitId: 'machine-pec-fly',
        formCues: [
          'Sit tall with back flat against pad and soft bend locked in both elbows.',
          'Sweep handles together in an arc, squeezing inner chest for 1 second.',
          'Return slowly until arms line up with torso—avoid overstretching anterior shoulders.',
        ],
      },
      {
        id: 'u2-seated-cable-row',
        name: 'Seated cable row',
        sets: 4,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Keep torso upright—avoid rounding or swinging lower back.',
        talktofitId: 'machine-seated-cable-row',
        formCues: [
          'Brace core and sit upright with neutral spine.',
          'Drive elbows back toward hips, squeezing shoulder blades firmly together.',
          'Return smoothly with shoulders staying down away from ears.',
        ],
      },
      {
        id: 'u2-wide-lat-pulldown',
        name: 'Wide grip lat pull down',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Brace ribs down—avoid leaning far back to heave the weight.',
        talktofitId: 'wide-grip-lat-pulldown',
        formCues: [
          'Grip bar slightly outside shoulder width with thighs locked under pad.',
          'Pull elbows down toward ribs until bar reaches upper chest.',
          'Control the ascent back to full overhead reach.',
        ],
      },
      {
        id: 'u2-machine-shoulder-press',
        name: 'Machine Shoulder Press',
        sets: 4,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Press lower back gently into the backrest throughout the set.',
        talktofitId: 'selectorized-overhead-press-machine',
        formCues: [
          'Adjust seat so handles start near shoulder/ear level.',
          'Brace abs and press straight up without shrugging traps.',
          'Lower under control to full range without letting weight stack slam.',
        ],
      },
      {
        id: 'u2-barbell-curl',
        name: 'Barbell curl',
        sets: 4,
        targetReps: '15',
        defaultRepsValue: '15',
        tracksWeight: true,
        spineCue: 'Brace glutes & abs—do not lean back to swing the bar up.',
        talktofitId: 'barbell-curl',
        formCues: [
          'Stand tall with shoulder-width underhand grip and elbows near your sides.',
          'Curl bar smoothly toward chest without elbows swinging forward.',
          'Lower over 2 seconds to full arm extension.',
        ],
      },
      {
        id: 'u2-tricep-rope-pushdown',
        name: 'Tricep rope push down',
        sets: 4,
        targetReps: '15',
        defaultRepsValue: '15',
        tracksWeight: true,
        talktofitId: 'cable-rope-pushdown',
        formCues: [
          'Grip rope ends with neutral wrists and elbows tucked close to ribs.',
          'Extend elbows fully and spread rope handles apart at the bottom.',
          'Control return to 90° elbow bend keeping upper arms stationary.',
        ],
      },
      {
        id: 'u2-hanging-knee-raises',
        name: 'Hanging Knee Raises',
        sets: 3,
        targetReps: '15',
        defaultRepsValue: '15',
        tracksWeight: false,
        spineCue: 'Avoid swinging—curl pelvis slightly up with abs, lower slowly.',
        talktofitId: 'hanging-knee-raises',
        formCues: [
          'Hang from pull-up bar with active shoulders (or use captain’s chair).',
          'Exhale and draw knees smoothly up toward chest, curling pelvis slightly.',
          'Lower legs all the way down under control to stop any momentum.',
        ],
      },
      {
        id: 'u2-farmers-carry',
        name: 'Farmers carry',
        sets: 3,
        targetReps: '20m',
        defaultRepsValue: '20m',
        tracksWeight: true,
        spineCue: 'Walk tall with packed shoulders & braced core—no side leaning.',
        talktofitId: 'dumbbell-farmer-carry',
        formCues: [
          'Pick up dumbbells using a hip hinge with neutral spine.',
          'Stand tall, pull shoulders slightly back and down, and brace abs firmly.',
          'Walk brisk, controlled steps for 20 meters without swaying side to side.',
        ],
      },
    ],
  },

  lower2: {
    id: 'lower2',
    shortTitle: 'Lower 2',
    title: 'Day 4 — Lower Body 2',
    subtitle: 'Posterior chain, glutes, quad swaps & spinal resilience',
    isRestDay: false,
    goals: {
      cardioMinutes: 20,
      stepsTarget: 10000,
    },
    exercises: [
      {
        id: 'l2-swiss-ball-squats',
        name: 'Swiss Ball squats',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Keep lower back supported smoothly against the Swiss ball.',
        talktofitId: 'bodyweight-squat',
        formCues: [
          'Position Swiss ball against wall behind lower back, feet slightly forward.',
          'Sit down smoothly to parallel with knees tracking over middle toes.',
          'Drive up evenly through mid-foot and heels.',
        ],
      },
      LOWER_SWAPPED_LEG_EXTENSION('l2'),
      LOWER_SWAPPED_HAMSTRING_CURL('l2'),
      {
        id: 'l2-glute-bridges-db',
        name: 'Glute bridges DB',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        spineCue: 'Finish with glute squeeze & level pelvis—do not hyperextend lower back.',
        talktofitId: 'glute-bridge',
        formCues: [
          'Rest dumbbell securely on hip crease with feet planted hip-width.',
          'Push through heels to lift hips until knees, hips, and shoulders align.',
          'Hold 1 second at top squeezing glutes, then lower with control.',
        ],
      },
      {
        id: 'l2-weighted-calf-raises',
        name: 'Weighted Calf Raises',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: true,
        talktofitId: 'kettlebell-calf-raise',
        formCues: [
          'Hold dumbbells at sides with balls of feet on a low edge or flat floor.',
          'Rise smoothly onto balls of feet and pause 1 second at full height.',
          'Lower slowly under control through full ankle range.',
        ],
      },
      {
        id: 'l2-clamshells',
        name: 'Clamshells',
        sets: 4,
        targetReps: '15',
        defaultRepsValue: '15',
        tracksWeight: false,
        spineCue: 'Keep pelvis stacked vertically—do not roll hips backward.',
        talktofitId: 'banded-clamshell',
        formCues: [
          'Lie on your side with hips stacked and knees bent ~45°.',
          'Open top knee smoothly while keeping feet touching and torso still.',
          'Complete 15 controlled reps per side.',
        ],
      },
      {
        id: 'l2-hyperextension',
        name: 'Hyperextension',
        sets: 3,
        targetReps: '12',
        defaultRepsValue: '12',
        tracksWeight: false,
        spineCue: 'Stop at neutral straight line—do NOT hyperextend past flat back.',
        talktofitId: 'back-extension',
        formCues: [
          'Set pad just below hip bones so you hinge cleanly at the hips.',
          'Cross arms over chest, lower torso with a flat spine, and squeeze glutes to rise.',
          'Stop once torso aligns with legs; avoid cranking the lumbar spine past neutral.',
        ],
      },
      {
        id: 'l2-bird-dog',
        name: 'Bird Dog, each side',
        sets: 3,
        targetReps: '15',
        defaultRepsValue: '15/side',
        tracksWeight: false,
        spineCue: 'Brace core to keep hips level and prevent lower-back sagging.',
        talktofitId: 'bird-dog',
        formCues: [
          'Hands under shoulders, knees under hips, spine neutral.',
          'Extend opposite arm and leg slowly while keeping pelvis completely level.',
          'Pause 2 seconds and return cleanly for 15 reps each side.',
        ],
      },
    ],
  },

  rest: {
    id: 'rest',
    shortTitle: 'Rest',
    title: 'Rest / Active Recovery',
    subtitle: 'Daily sciatica stretches, light walking & 10K steps goal',
    isRestDay: true,
    goals: {
      stepsTarget: 10000,
    },
    exercises: [],
  },
};

export const WORKOUT_ASSIGNMENT_OPTIONS: Array<{ id: WorkoutDayId; label: string }> = [
  { id: 'upper1', label: 'Upper 1' },
  { id: 'lower1', label: 'Lower 1' },
  { id: 'upper2', label: 'Upper 2' },
  { id: 'lower2', label: 'Lower 2' },
  { id: 'rest', label: 'Rest / Active Recovery' },
];
