export interface TalktoFitMuscle {
  name: string;
  share: number;
}

export interface TalktoFitMistake {
  id: string;
  label: string;
  region: string;
}

export interface TalktoFitMeta {
  id: string;
  name: string;
  muscles: TalktoFitMuscle[];
  mistakes: TalktoFitMistake[];
}

export const TALKTOFIT_CATALOG: Record<string, TalktoFitMeta> = {
  "bodyweight-squat": {
    "id": "bodyweight-squat",
    "name": "Bodyweight Squat",
    "muscles": [
      {
        "name": "Quads",
        "share": 1
      },
      {
        "name": "Glutes",
        "share": 0.85
      },
      {
        "name": "Adductors",
        "share": 0.5
      },
      {
        "name": "Hamstrings",
        "share": 0.35
      }
    ],
    "mistakes": [
      {
        "id": "knees",
        "label": "Knees cave in",
        "region": "knees"
      },
      {
        "id": "heels",
        "label": "Heels come off the floor",
        "region": "feet"
      },
      {
        "id": "back",
        "label": "Back rounds",
        "region": "back"
      }
    ]
  },
  "dumbbell-bulgarian-split-squat": {
    "id": "dumbbell-bulgarian-split-squat",
    "name": "Dumbbell Bulgarian Split Squat",
    "muscles": [
      {
        "name": "Quads",
        "share": 1
      },
      {
        "name": "Glutes",
        "share": 0.9
      },
      {
        "name": "Hamstrings",
        "share": 0.45
      },
      {
        "name": "Adductors",
        "share": 0.4
      },
      {
        "name": "Calves",
        "share": 0.3
      },
      {
        "name": "Forearms",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "knees",
        "label": "Knees cave in",
        "region": "knees"
      },
      {
        "id": "lean",
        "label": "Torso tips over the front leg",
        "region": "torso"
      },
      {
        "id": "half",
        "label": "Back knee stays too high",
        "region": "knees"
      }
    ]
  },
  "machine-leg-extension": {
    "id": "machine-leg-extension",
    "name": "Machine Leg Extension",
    "muscles": [
      {
        "name": "Quads",
        "share": 1
      }
    ],
    "mistakes": [
      {
        "id": "half",
        "label": "Knees do not straighten",
        "region": "knees"
      },
      {
        "id": "lift",
        "label": "Back leaves the pad",
        "region": "back"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "band-leg-curl": {
    "id": "band-leg-curl",
    "name": "Band Leg Curl",
    "muscles": [
      {
        "name": "Hamstrings",
        "share": 1
      },
      {
        "name": "Calves",
        "share": 0.35
      },
      {
        "name": "Glutes",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "half",
        "label": "Only half of the way",
        "region": "knees"
      },
      {
        "id": "lift",
        "label": "Hips lift to help",
        "region": "hips"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "deficit-dumbbell-romanian-deadlift": {
    "id": "deficit-dumbbell-romanian-deadlift",
    "name": "Deficit Dumbbell Romanian Deadlift",
    "muscles": [
      {
        "name": "Hamstrings",
        "share": 1
      },
      {
        "name": "Glutes",
        "share": 0.9
      },
      {
        "name": "Lower Back",
        "share": 0.65
      },
      {
        "name": "Adductors",
        "share": 0.4
      },
      {
        "name": "Forearms",
        "share": 0.35
      },
      {
        "name": "Upper Back",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "back",
        "label": "Back rounds",
        "region": "back"
      },
      {
        "id": "squat",
        "label": "Squatting instead of hinging",
        "region": "knees"
      },
      {
        "id": "over",
        "label": "Leaning back at the top",
        "region": "back"
      }
    ]
  },
  "dumbbell-farmer-carry": {
    "id": "dumbbell-farmer-carry",
    "name": "Dumbbell Farmer Carry",
    "muscles": [
      {
        "name": "Forearms",
        "share": 1
      },
      {
        "name": "Traps",
        "share": 0.8
      },
      {
        "name": "Core",
        "share": 0.7
      },
      {
        "name": "Glutes",
        "share": 0.4
      },
      {
        "name": "Quads",
        "share": 0.4
      }
    ],
    "mistakes": [
      {
        "id": "side",
        "label": "Body tips to one side",
        "region": "torso"
      },
      {
        "id": "slouch",
        "label": "Upper back slouches",
        "region": "back"
      },
      {
        "id": "shrug",
        "label": "Shoulders creep up to the ears",
        "region": "shoulders"
      }
    ]
  },
  "glute-bridge": {
    "id": "glute-bridge",
    "name": "Glute Bridge",
    "muscles": [
      {
        "name": "Glutes",
        "share": 1
      },
      {
        "name": "Hamstrings",
        "share": 0.7
      },
      {
        "name": "Quads",
        "share": 0.3
      },
      {
        "name": "Core",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "half",
        "label": "Hips stop too low",
        "region": "hips"
      },
      {
        "id": "arch",
        "label": "Lower back arches",
        "region": "back"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "back-extension": {
    "id": "back-extension",
    "name": "Back Extension",
    "muscles": [
      {
        "name": "Lower Back",
        "share": 1
      },
      {
        "name": "Glutes",
        "share": 0.9
      },
      {
        "name": "Hamstrings",
        "share": 0.8
      }
    ],
    "mistakes": [
      {
        "id": "over",
        "label": "Going up too far",
        "region": "back"
      },
      {
        "id": "neck",
        "label": "Head is thrown back",
        "region": "neck"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "banded-clamshell": {
    "id": "banded-clamshell",
    "name": "Banded Clamshell",
    "muscles": [
      {
        "name": "Abductors",
        "share": 1
      },
      {
        "name": "Glutes",
        "share": 0.9
      }
    ],
    "mistakes": [
      {
        "id": "half",
        "label": "Legs open only halfway",
        "region": "knees"
      },
      {
        "id": "roll",
        "label": "Hips roll back",
        "region": "hips"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "kettlebell-calf-raise": {
    "id": "kettlebell-calf-raise",
    "name": "Kettlebell Calf Raise",
    "muscles": [
      {
        "name": "Calves",
        "share": 1
      }
    ],
    "mistakes": [
      {
        "id": "half",
        "label": "Heels rise only half of the way",
        "region": "feet"
      },
      {
        "id": "soft",
        "label": "Body rocks forward",
        "region": "torso"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "smith-machine-incline-bench-press": {
    "id": "smith-machine-incline-bench-press",
    "name": "Smith Machine Incline Bench Press",
    "muscles": [
      {
        "name": "Chest",
        "share": 0.9
      },
      {
        "name": "Front Delts",
        "share": 0.8
      },
      {
        "name": "Triceps",
        "share": 0.6
      }
    ],
    "mistakes": [
      {
        "id": "flare",
        "label": "Elbows flare out",
        "region": "elbows"
      },
      {
        "id": "half",
        "label": "Only half of the way down",
        "region": "chest"
      }
    ]
  },
  "push-up-plus": {
    "id": "push-up-plus",
    "name": "Push-Up Plus",
    "muscles": [
      {
        "name": "Front Delts",
        "share": 0.7
      },
      {
        "name": "Chest",
        "share": 0.6
      },
      {
        "name": "Core",
        "share": 0.4
      },
      {
        "name": "Upper Back",
        "share": 0.5
      }
    ],
    "mistakes": [
      {
        "id": "sag",
        "label": "Hips sag",
        "region": "hips"
      },
      {
        "id": "pike",
        "label": "Hips are too high",
        "region": "hips"
      },
      {
        "id": "neck",
        "label": "Head drops forward",
        "region": "neck"
      }
    ]
  },
  "machine-chest-press": {
    "id": "machine-chest-press",
    "name": "Machine Chest Press",
    "muscles": [
      {
        "name": "Chest",
        "share": 1
      },
      {
        "name": "Front Delts",
        "share": 0.6
      },
      {
        "name": "Triceps",
        "share": 0.6
      }
    ],
    "mistakes": [
      {
        "id": "half",
        "label": "Only half of the way",
        "region": "elbows"
      },
      {
        "id": "off",
        "label": "Back leaves the pad",
        "region": "back"
      },
      {
        "id": "neck",
        "label": "Head drops forward",
        "region": "neck"
      }
    ]
  },
  "machine-pec-fly": {
    "id": "machine-pec-fly",
    "name": "Machine Pec Fly",
    "muscles": [
      {
        "name": "Chest",
        "share": 1
      },
      {
        "name": "Front Delts",
        "share": 0.5
      }
    ],
    "mistakes": [
      {
        "id": "bent",
        "label": "Elbows bend into a press",
        "region": "elbows"
      },
      {
        "id": "slouch",
        "label": "Upper back slouches",
        "region": "back"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "dumbbell-seated-overhead-press": {
    "id": "dumbbell-seated-overhead-press",
    "name": "Dumbbell Seated Overhead Press",
    "muscles": [
      {
        "name": "Front Delts",
        "share": 1
      },
      {
        "name": "Side Delts",
        "share": 0.7
      },
      {
        "name": "Triceps",
        "share": 0.7
      },
      {
        "name": "Traps",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "arch",
        "label": "Lower back arches",
        "region": "back"
      },
      {
        "id": "half",
        "label": "Arms stop short",
        "region": "elbows"
      },
      {
        "id": "front",
        "label": "Weight drifts forward",
        "region": "arms"
      }
    ]
  },
  "selectorized-overhead-press-machine": {
    "id": "selectorized-overhead-press-machine",
    "name": "Selectorized Overhead Press Machine",
    "muscles": [
      {
        "name": "Front Delts",
        "share": 1
      },
      {
        "name": "Side Delts",
        "share": 0.7
      },
      {
        "name": "Triceps",
        "share": 0.7
      },
      {
        "name": "Traps",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "arch",
        "label": "Lower back arches",
        "region": "back"
      },
      {
        "id": "half",
        "label": "Arms stop short",
        "region": "elbows"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "arm-circles-front-back": {
    "id": "arm-circles-front-back",
    "name": "Arm Circles Front / Back",
    "muscles": [
      {
        "name": "Side Delts",
        "share": 1
      },
      {
        "name": "Front Delts",
        "share": 0.7
      },
      {
        "name": "Rear Delts",
        "share": 0.7
      },
      {
        "name": "Traps",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "arch",
        "label": "Lower back arches",
        "region": "back"
      },
      {
        "id": "neck",
        "label": "Head drops forward",
        "region": "neck"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "barbell-curl": {
    "id": "barbell-curl",
    "name": "Barbell Curl",
    "muscles": [
      {
        "name": "Biceps",
        "share": 1
      },
      {
        "name": "Forearms",
        "share": 0.5
      }
    ],
    "mistakes": [
      {
        "id": "swing",
        "label": "Body swings to help",
        "region": "back"
      },
      {
        "id": "drift",
        "label": "Elbows drift forward",
        "region": "elbows"
      },
      {
        "id": "wrists",
        "label": "Wrists bend back",
        "region": "wrists"
      }
    ]
  },
  "cable-bar-curl": {
    "id": "cable-bar-curl",
    "name": "Cable Bar Curl",
    "muscles": [
      {
        "name": "Biceps",
        "share": 1
      },
      {
        "name": "Forearms",
        "share": 0.5
      }
    ],
    "mistakes": [
      {
        "id": "swing",
        "label": "Body swings to help",
        "region": "back"
      },
      {
        "id": "drift",
        "label": "Elbows drift forward",
        "region": "elbows"
      },
      {
        "id": "wrists",
        "label": "Wrists bend back",
        "region": "wrists"
      }
    ]
  },
  "cable-bar-pushdown": {
    "id": "cable-bar-pushdown",
    "name": "Cable Bar Pushdown",
    "muscles": [
      {
        "name": "Triceps",
        "share": 1
      },
      {
        "name": "Forearms",
        "share": 0.25
      }
    ],
    "mistakes": [
      {
        "id": "drift",
        "label": "Elbows drift forward",
        "region": "elbows"
      },
      {
        "id": "lean",
        "label": "Leaning on the weight",
        "region": "torso"
      },
      {
        "id": "half",
        "label": "Arms do not straighten",
        "region": "elbows"
      }
    ]
  },
  "cable-rope-pushdown": {
    "id": "cable-rope-pushdown",
    "name": "Cable Rope Pushdown",
    "muscles": [
      {
        "name": "Triceps",
        "share": 1
      },
      {
        "name": "Forearms",
        "share": 0.25
      }
    ],
    "mistakes": [
      {
        "id": "drift",
        "label": "Elbows drift forward",
        "region": "elbows"
      },
      {
        "id": "lean",
        "label": "Leaning on the weight",
        "region": "torso"
      },
      {
        "id": "half",
        "label": "Arms do not straighten",
        "region": "elbows"
      }
    ]
  },
  "machine-seated-cable-row": {
    "id": "machine-seated-cable-row",
    "name": "Machine Seated Cable Row",
    "muscles": [
      {
        "name": "Upper Back",
        "share": 1
      },
      {
        "name": "Lats",
        "share": 0.9
      },
      {
        "name": "Rear Delts",
        "share": 0.6
      },
      {
        "name": "Biceps",
        "share": 0.6
      },
      {
        "name": "Traps",
        "share": 0.5
      },
      {
        "name": "Lower Back",
        "share": 0.4
      }
    ],
    "mistakes": [
      {
        "id": "swing",
        "label": "Leaning far back",
        "region": "back"
      },
      {
        "id": "slouch",
        "label": "Upper back slouches",
        "region": "back"
      },
      {
        "id": "shrug",
        "label": "Shoulders creep up to the ears",
        "region": "shoulders"
      }
    ]
  },
  "dead-hang": {
    "id": "dead-hang",
    "name": "Dead Hang",
    "muscles": [
      {
        "name": "Forearms",
        "share": 1
      },
      {
        "name": "Lats",
        "share": 0.4
      },
      {
        "name": "Upper Back",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "neck",
        "label": "Head pokes forward",
        "region": "neck"
      },
      {
        "id": "knees",
        "label": "Knees pull up",
        "region": "hips"
      }
    ]
  },
  "wide-grip-lat-pulldown": {
    "id": "wide-grip-lat-pulldown",
    "name": "Wide-Grip Lat Pulldown",
    "muscles": [
      {
        "name": "Lats",
        "share": 1
      },
      {
        "name": "Upper Back",
        "share": 0.9
      },
      {
        "name": "Rear Delts",
        "share": 0.5
      },
      {
        "name": "Biceps",
        "share": 0.5
      },
      {
        "name": "Traps",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "swing",
        "label": "Leaning far back",
        "region": "back"
      },
      {
        "id": "half",
        "label": "Bar stops too high",
        "region": "elbows"
      },
      {
        "id": "shrug",
        "label": "Shoulders creep up to the ears",
        "region": "shoulders"
      }
    ]
  },
  "dead-bug": {
    "id": "dead-bug",
    "name": "Dead Bug",
    "muscles": [
      {
        "name": "Core",
        "share": 1
      },
      {
        "name": "Hip Flexors",
        "share": 0.5
      },
      {
        "name": "Front Delts",
        "share": 0.2
      }
    ],
    "mistakes": [
      {
        "id": "arch",
        "label": "Lower back lifts off the floor",
        "region": "back"
      },
      {
        "id": "neck",
        "label": "Chin is pulled to the chest",
        "region": "neck"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "front-plank-on-elbows": {
    "id": "front-plank-on-elbows",
    "name": "Front Plank on Elbows",
    "muscles": [
      {
        "name": "Core",
        "share": 1
      },
      {
        "name": "Front Delts",
        "share": 0.4
      },
      {
        "name": "Glutes",
        "share": 0.3
      },
      {
        "name": "Quads",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "sag",
        "label": "Hips sag",
        "region": "hips"
      },
      {
        "id": "pike",
        "label": "Hips are too high",
        "region": "hips"
      },
      {
        "id": "neck",
        "label": "Head drops forward",
        "region": "neck"
      }
    ]
  },
  "bird-dog": {
    "id": "bird-dog",
    "name": "Bird Dog",
    "muscles": [
      {
        "name": "Core",
        "share": 1
      },
      {
        "name": "Glutes",
        "share": 0.8
      },
      {
        "name": "Lower Back",
        "share": 0.7
      },
      {
        "name": "Front Delts",
        "share": 0.4
      }
    ],
    "mistakes": [
      {
        "id": "arch",
        "label": "Lower back arches",
        "region": "back"
      },
      {
        "id": "open",
        "label": "Hips roll open",
        "region": "hips"
      },
      {
        "id": "neck",
        "label": "Head drops forward",
        "region": "neck"
      }
    ]
  },
  "elbow-side-plank": {
    "id": "elbow-side-plank",
    "name": "Elbow Side Plank",
    "muscles": [
      {
        "name": "Obliques",
        "share": 1
      },
      {
        "name": "Core",
        "share": 0.9
      },
      {
        "name": "Glutes",
        "share": 0.4
      },
      {
        "name": "Abductors",
        "share": 0.5
      }
    ],
    "mistakes": [
      {
        "id": "sag",
        "label": "Hips drop",
        "region": "hips"
      },
      {
        "id": "roll",
        "label": "Chest rolls forward",
        "region": "torso"
      },
      {
        "id": "neck",
        "label": "Head drops forward",
        "region": "neck"
      }
    ]
  },
  "hanging-knee-raises": {
    "id": "hanging-knee-raises",
    "name": "Hanging Knee Raises",
    "muscles": [
      {
        "name": "Core",
        "share": 1
      },
      {
        "name": "Hip Flexors",
        "share": 0.8
      },
      {
        "name": "Forearms",
        "share": 0.3
      }
    ],
    "mistakes": [
      {
        "id": "half",
        "label": "Legs lift only a little",
        "region": "hips"
      },
      {
        "id": "swing",
        "label": "Body swings",
        "region": "torso"
      }
    ]
  },
  "cat-camel": {
    "id": "cat-camel",
    "name": "Cat Camel",
    "muscles": [
      {
        "name": "Core",
        "share": 1
      },
      {
        "name": "Lower Back",
        "share": 0.8
      },
      {
        "name": "Upper Back",
        "share": 0.6
      }
    ],
    "mistakes": [
      {
        "id": "half",
        "label": "Back moves only a little",
        "region": "back"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "prone-press-up-spinal-extension": {
    "id": "prone-press-up-spinal-extension",
    "name": "Prone Press Up Spinal Extension",
    "muscles": [
      {
        "name": "Lower Back",
        "share": 1
      },
      {
        "name": "Triceps",
        "share": 0.6
      },
      {
        "name": "Core",
        "share": 0.5
      }
    ],
    "mistakes": [
      {
        "id": "shrug",
        "label": "Shoulders sink to the ears",
        "region": "shoulders"
      },
      {
        "id": "neck",
        "label": "Head is thrown back",
        "region": "neck"
      }
    ]
  },
  "half-kneeling-hip-flexor-rock": {
    "id": "half-kneeling-hip-flexor-rock",
    "name": "Half Kneeling Hip Flexor Rock",
    "muscles": [
      {
        "name": "Hip Flexors",
        "share": 1
      },
      {
        "name": "Quads",
        "share": 0.7
      },
      {
        "name": "Glutes",
        "share": 0.4
      }
    ],
    "mistakes": [
      {
        "id": "slouch",
        "label": "Upper back slouches",
        "region": "back"
      },
      {
        "id": "half",
        "label": "Not far enough",
        "region": "hips"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "leg-swings-front-to-back": {
    "id": "leg-swings-front-to-back",
    "name": "Leg Swings (Front to Back)",
    "muscles": [
      {
        "name": "Hip Flexors",
        "share": 1
      },
      {
        "name": "Hamstrings",
        "share": 0.8
      },
      {
        "name": "Glutes",
        "share": 0.6
      }
    ],
    "mistakes": [
      {
        "id": "slouch",
        "label": "Upper back slouches",
        "region": "back"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "worlds-greatest-stretch": {
    "id": "worlds-greatest-stretch",
    "name": "World’s Greatest Stretch",
    "muscles": [
      {
        "name": "Hip Flexors",
        "share": 1
      },
      {
        "name": "Adductors",
        "share": 0.8
      },
      {
        "name": "Glutes",
        "share": 0.7
      },
      {
        "name": "Core",
        "share": 0.5
      },
      {
        "name": "Obliques",
        "share": 0.8
      },
      {
        "name": "Upper Back",
        "share": 0.5
      }
    ],
    "mistakes": [
      {
        "id": "slouch",
        "label": "Upper back slouches",
        "region": "back"
      },
      {
        "id": "half",
        "label": "Not far enough",
        "region": "torso"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "seated-ankle-circles": {
    "id": "seated-ankle-circles",
    "name": "Seated Ankle Circles",
    "muscles": [
      {
        "name": "Tibialis",
        "share": 1
      },
      {
        "name": "Calves",
        "share": 0.9
      }
    ],
    "mistakes": [
      {
        "id": "slouch",
        "label": "Upper back slouches",
        "region": "back"
      },
      {
        "id": "half",
        "label": "Movement is too small",
        "region": "feet"
      },
      {
        "id": "tempo",
        "label": "Rushing the reps",
        "region": "torso"
      }
    ]
  },
  "high-knees-running": {
    "id": "high-knees-running",
    "name": "High Knees Running",
    "muscles": [
      {
        "name": "Hip Flexors",
        "share": 1
      },
      {
        "name": "Quads",
        "share": 0.9
      },
      {
        "name": "Calves",
        "share": 0.8
      },
      {
        "name": "Glutes",
        "share": 0.5
      },
      {
        "name": "Core",
        "share": 0.5
      }
    ],
    "mistakes": [
      {
        "id": "slouch",
        "label": "Upper back slouches",
        "region": "back"
      },
      {
        "id": "low",
        "label": "Knees stay too low",
        "region": "knees"
      }
    ]
  }
};
