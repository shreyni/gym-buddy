export type WeekdayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type WorkoutDayId = 'upper1' | 'lower1' | 'upper2' | 'lower2' | 'rest';

export type WeeklySchedule = Record<WeekdayKey, WorkoutDayId>;

export interface SetLogEntry {
  completed: boolean;
  weight: string;
  reps: string;
}

export interface ExerciseSessionLog {
  sets: SetLogEntry[];
}

export interface DailyChecklistState {
  cardioDone: boolean;
  cardioMinutes: number;
  stepsDone: boolean;
  stepsCount: number;
  warmUpChecked: Record<string, boolean>;
  deadHangsSets: boolean[];
  sciaticaChecked: Record<string, boolean>;
}

export interface WorkoutHistoryEntry {
  id: string;
  timestamp: string;
  dateKey: string;
  weekday: WeekdayKey;
  workoutDayId: WorkoutDayId;
  workoutTitle: string;
  completedSets: number;
  totalSets: number;
  cardioMinutes: number;
  stepsCount: number;
  exercises: Array<{
    exerciseId: string;
    name: string;
    sets: SetLogEntry[];
  }>;
}

export interface GymBuddyState {
  schedule: WeeklySchedule;
  dailyWorkoutLogs: Record<string, Record<string, ExerciseSessionLog>>;
  dailyChecklists: Record<string, DailyChecklistState>;
  lastWeights: Record<string, string[]>;
  exerciseSwaps: Record<string, number>;
  history: WorkoutHistoryEntry[];
  autoRestTimer: boolean;
  defaultRestSeconds: number;
}

const STORAGE_KEY = 'gym_buddy_state_v1';

export const DEFAULT_WEEKLY_SCHEDULE: WeeklySchedule = {
  mon: 'upper1',
  tue: 'lower1',
  wed: 'rest',
  thu: 'upper2',
  fri: 'lower2',
  sat: 'rest',
  sun: 'rest',
};

export function createDefaultDailyChecklist(): DailyChecklistState {
  return {
    cardioDone: false,
    cardioMinutes: 20,
    stepsDone: false,
    stepsCount: 10000,
    warmUpChecked: {},
    deadHangsSets: [false, false],
    sciaticaChecked: {},
  };
}

export function createDefaultState(): GymBuddyState {
  return {
    schedule: { ...DEFAULT_WEEKLY_SCHEDULE },
    dailyWorkoutLogs: {},
    dailyChecklists: {},
    lastWeights: {},
    exerciseSwaps: {},
    history: [],
    autoRestTimer: true,
    defaultRestSeconds: 90,
  };
}

export function loadGymBuddyState(): GymBuddyState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<GymBuddyState>;
    const defaults = createDefaultState();
    return {
      ...defaults,
      ...parsed,
      schedule: {
        ...DEFAULT_WEEKLY_SCHEDULE,
        ...(parsed.schedule ?? {}),
      },
      dailyWorkoutLogs: parsed.dailyWorkoutLogs ?? {},
      dailyChecklists: parsed.dailyChecklists ?? {},
      lastWeights: parsed.lastWeights ?? {},
      exerciseSwaps: parsed.exerciseSwaps ?? {},
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return createDefaultState();
  }
}

export function saveGymBuddyState(state: GymBuddyState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function getTodayWeekdayKey(date: Date = new Date()): WeekdayKey {
  const map: WeekdayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  return map[date.getDay()];
}

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
