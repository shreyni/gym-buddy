import { useEffect, useState } from 'react';
import {
  Box,
  Check,
  ChevronDown,
  Dumbbell,
  Flame,
  HeartPulse,
  SlidersHorizontal,
  Sparkles,
  Timer,
  X,
} from 'lucide-react';
import { CustomizeWeekModal } from './components/CustomizeWeekModal';
import { DailyGoalsCard } from './components/DailyGoalsCard';
import { ExerciseCard } from './components/ExerciseCard';
import { FormDemoDrawer } from './components/FormDemoDrawer';
import { HoldTimer } from './components/HoldTimer';
import { RestTimerBar } from './components/RestTimerBar';
import { WeeklyBar } from './components/WeeklyBar';
import {
  DAILY_SCIATICA_STRETCHES,
  DEAD_HANGS_EXERCISE,
  WARM_UP_PHASES,
  WEEKDAYS,
  WORKOUT_DAYS,
  type ExerciseItem,
} from './data/workouts';
import {
  createDefaultDailyChecklist,
  DEFAULT_WEEKLY_SCHEDULE,
  getLocalDateKey,
  getTodayWeekdayKey,
  loadGymBuddyState,
  saveGymBuddyState,
  type DailyChecklistState,
  type GymBuddyState,
  type SetLogEntry,
  type WeekdayKey,
  type WorkoutDayId,
  type WorkoutHistoryEntry,
} from './utils/storage';

type TabId = 'workout' | 'warmup' | 'sciatica';

function buildInitialSets(exercise: ExerciseItem, lastWeights?: string[]): SetLogEntry[] {
  return Array.from({ length: exercise.sets }, (_, idx) => ({
    completed: false,
    weight: exercise.tracksWeight ? lastWeights?.[idx] ?? lastWeights?.[0] ?? '' : '',
    reps: exercise.defaultRepsValue,
  }));
}

export default function App() {
  const todayKey = getTodayWeekdayKey();
  const dateKey = getLocalDateKey();

  const [state, setState] = useState<GymBuddyState>(() => loadGymBuddyState());
  const [activeTab, setActiveTab] = useState<TabId>('workout');
  const [selectedDay, setSelectedDay] = useState<WeekdayKey>(todayKey);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  const [deadHangsOpen, setDeadHangsOpen] = useState(false);
  const [sciaticaQuickOpen, setSciaticaQuickOpen] = useState<boolean>(
    () => WORKOUT_DAYS[loadGymBuddyState().schedule[todayKey]].isRestDay
  );

  // Single active 3D Form Demo / Tips drawer key (max 1 WebGL canvas mounted)
  const [openDemoKey, setOpenDemoKey] = useState<string | null>(null);
  const [restTriggerKey, setRestTriggerKey] = useState(0);

  useEffect(() => {
    saveGymBuddyState(state);
  }, [state]);

  const toggleDemo = (key: string) => {
    setOpenDemoKey((prev) => (prev === key ? null : key));
  };

  const handleSelectDay = (day: WeekdayKey) => {
    setOpenDemoKey(null);
    setSelectedDay(day);
    setSciaticaQuickOpen(WORKOUT_DAYS[state.schedule[day]].isRestDay);
    setDeadHangsOpen(false);
  };

  const handleSelectTab = (tab: TabId) => {
    setOpenDemoKey(null);
    setActiveTab(tab);
  };

  const activeWorkoutId = state.schedule[selectedDay];
  const activePlan = WORKOUT_DAYS[activeWorkoutId];
  const dayInfo = WEEKDAYS.find((d) => d.key === selectedDay) ?? WEEKDAYS[0];

  const daySessionKey = `${dateKey}_${selectedDay}_${activeWorkoutId}`;
  const checklistKey = `${dateKey}_${selectedDay}`;
  const checklist: DailyChecklistState =
    state.dailyChecklists[checklistKey] ?? createDefaultDailyChecklist();

  const dayLogs = state.dailyWorkoutLogs[daySessionKey] ?? {};

  const getActiveVariantKey = (exercise: ExerciseItem) => {
    const useAlt = Boolean(state.exerciseSwaps[exercise.id]) && Boolean(exercise.alternative);
    return useAlt && exercise.alternative ? exercise.alternative.id : exercise.id;
  };

  const getExerciseSets = (exercise: ExerciseItem): SetLogEntry[] => {
    const variantKey = getActiveVariantKey(exercise);
    const existing = dayLogs[variantKey]?.sets;
    if (existing && existing.length === exercise.sets) {
      return existing;
    }
    return buildInitialSets(exercise, state.lastWeights[variantKey]);
  };

  const updateChecklist = (updater: (prev: DailyChecklistState) => DailyChecklistState) => {
    setState((prev) => {
      const current = prev.dailyChecklists[checklistKey] ?? createDefaultDailyChecklist();
      return {
        ...prev,
        dailyChecklists: {
          ...prev.dailyChecklists,
          [checklistKey]: updater(current),
        },
      };
    });
  };

  const handleToggleSet = (exercise: ExerciseItem, setIndex: number) => {
    const variantKey = getActiveVariantKey(exercise);
    const currentSets = getExerciseSets(exercise);
    const willBeCompleted = !currentSets[setIndex]?.completed;

    setState((prev) => {
      const prevDayLogs = prev.dailyWorkoutLogs[daySessionKey] ?? {};
      const setsForEx =
        prevDayLogs[variantKey]?.sets ??
        buildInitialSets(exercise, prev.lastWeights[variantKey]);

      const nextSets = setsForEx.map((s, idx) =>
        idx === setIndex ? { ...s, completed: !s.completed } : s
      );

      const nextLastWeights = exercise.tracksWeight
        ? nextSets.map((s, idx) => s.weight.trim() || prev.lastWeights[variantKey]?.[idx] || '')
        : prev.lastWeights[variantKey];

      return {
        ...prev,
        dailyWorkoutLogs: {
          ...prev.dailyWorkoutLogs,
          [daySessionKey]: {
            ...prevDayLogs,
            [variantKey]: { sets: nextSets },
          },
        },
        lastWeights:
          exercise.tracksWeight && nextLastWeights
            ? { ...prev.lastWeights, [variantKey]: nextLastWeights }
            : prev.lastWeights,
      };
    });

    if (willBeCompleted && state.autoRestTimer) {
      setRestTriggerKey((k) => k + 1);
    }
  };

  const handleUpdateSetField = (
    exercise: ExerciseItem,
    setIndex: number,
    field: 'weight' | 'reps',
    value: string
  ) => {
    const variantKey = getActiveVariantKey(exercise);
    setState((prev) => {
      const prevDayLogs = prev.dailyWorkoutLogs[daySessionKey] ?? {};
      const currentSets =
        prevDayLogs[variantKey]?.sets ??
        buildInitialSets(exercise, prev.lastWeights[variantKey]);

      const nextSets = currentSets.map((s, idx) =>
        idx === setIndex ? { ...s, [field]: value } : s
      );

      const nextLastWeights =
        field === 'weight' && exercise.tracksWeight
          ? nextSets.map((s, idx) => s.weight.trim() || prev.lastWeights[variantKey]?.[idx] || '')
          : prev.lastWeights[variantKey];

      return {
        ...prev,
        dailyWorkoutLogs: {
          ...prev.dailyWorkoutLogs,
          [daySessionKey]: {
            ...prevDayLogs,
            [variantKey]: { sets: nextSets },
          },
        },
        lastWeights:
          field === 'weight' && exercise.tracksWeight && nextLastWeights
            ? { ...prev.lastWeights, [variantKey]: nextLastWeights }
            : prev.lastWeights,
      };
    });
  };

  const handleToggleAlternative = (exercise: ExerciseItem) => {
    setState((prev) => ({
      ...prev,
      exerciseSwaps: {
        ...prev.exerciseSwaps,
        [exercise.id]: prev.exerciseSwaps[exercise.id] ? 0 : 1,
      },
    }));
  };

  const handleFinishWorkout = () => {
    const exerciseSummaries = activePlan.exercises.map((ex) => {
      const useAlt = Boolean(state.exerciseSwaps[ex.id]) && Boolean(ex.alternative);
      const activeName = useAlt && ex.alternative ? ex.alternative.name : ex.name;
      const sets = getExerciseSets(ex);
      return {
        exerciseId: getActiveVariantKey(ex),
        name: activeName,
        sets,
      };
    });

    const totalSets = exerciseSummaries.reduce((acc, e) => acc + e.sets.length, 0);
    const completedSets = exerciseSummaries.reduce(
      (acc, e) => acc + e.sets.filter((s) => s.completed).length,
      0
    );

    const historyEntry: WorkoutHistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      dateKey,
      weekday: selectedDay,
      workoutDayId: activeWorkoutId,
      workoutTitle: activePlan.title,
      completedSets,
      totalSets,
      cardioMinutes: checklist.cardioDone ? checklist.cardioMinutes : 0,
      stepsCount: checklist.stepsCount,
      exercises: exerciseSummaries,
    };

    setState((prev) => {
      const updatedLastWeights = { ...prev.lastWeights };
      activePlan.exercises.forEach((ex) => {
        if (!ex.tracksWeight) return;
        const variantKey = getActiveVariantKey(ex);
        const sets = getExerciseSets(ex);
        const weights = sets.map((s) => s.weight.trim());
        if (weights.some(Boolean)) {
          updatedLastWeights[variantKey] = weights;
        }
      });

      const nextDailyLogs = { ...prev.dailyWorkoutLogs };
      delete nextDailyLogs[daySessionKey];

      const prevChecklist = prev.dailyChecklists[checklistKey] ?? createDefaultDailyChecklist();

      return {
        ...prev,
        lastWeights: updatedLastWeights,
        dailyWorkoutLogs: nextDailyLogs,
        dailyChecklists: {
          ...prev.dailyChecklists,
          [checklistKey]: {
            ...prevChecklist,
            cardioDone: false,
            deadHangsSets: [false, false],
            warmUpChecked: {},
          },
        },
        history: [historyEntry, ...prev.history],
      };
    });
  };

  const handleScheduleChange = (day: WeekdayKey, workoutId: WorkoutDayId) => {
    setState((prev) => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [day]: workoutId,
      },
    }));
    if (day === selectedDay) {
      setSciaticaQuickOpen(WORKOUT_DAYS[workoutId].isRestDay);
    }
  };

  const handleResetSchedule = () => {
    setState((prev) => ({
      ...prev,
      schedule: { ...DEFAULT_WEEKLY_SCHEDULE },
    }));
  };

  const totalWarmUpItems = WARM_UP_PHASES.reduce((acc, p) => acc + p.exercises.length, 0);
  const completedWarmUpItems = WARM_UP_PHASES.reduce(
    (acc, p) => acc + p.exercises.filter((e) => checklist.warmUpChecked[e.id]).length,
    0
  );
  const completedDeadHangs = checklist.deadHangsSets.filter(Boolean).length;
  const completedSciatica = DAILY_SCIATICA_STRETCHES.filter(
    (s) => checklist.sciaticaChecked[s.id]
  ).length;

  const totalWorkingSets = activePlan.exercises.reduce((acc, ex) => acc + ex.sets, 0);
  const completedWorkingSets = activePlan.exercises.reduce(
    (acc, ex) => acc + getExerciseSets(ex).filter((s) => s.completed).length,
    0
  );

  const totalDailyUnits = activePlan.isRestDay
    ? DAILY_SCIATICA_STRETCHES.length + 1
    : totalWorkingSets + 2 + 2;
  const completedDailyUnits = activePlan.isRestDay
    ? completedSciatica + (checklist.stepsDone ? 1 : 0)
    : completedWorkingSets +
      completedDeadHangs +
      (checklist.cardioDone ? 1 : 0) +
      (checklist.stepsDone ? 1 : 0);
  const completedPercent =
    totalDailyUnits > 0 ? Math.round((completedDailyUnits / totalDailyUnits) * 100) : 0;

  const renderCompactMoveRow = (
    ex: ExerciseItem,
    checked: boolean,
    onToggleChecked: () => void,
    demoKeyPrefix: string,
    titleText: string,
    targetText: string
  ) => {
    const demoKey = `${demoKeyPrefix}:${ex.id}`;
    const isDemoOpen = openDemoKey === demoKey;
    return (
      <div key={demoKey} className="compact-move-card">
        <div className="compact-move-row">
          <button
            type="button"
            className={`compact-move-main ${checked ? 'checked' : ''}`}
            onClick={onToggleChecked}
          >
            <span className="check-circle">
              <Check size={14} strokeWidth={3} />
            </span>
            <div className="compact-move-text">
              <span className="compact-move-name">{titleText}</span>
              <span className="compact-move-target">{targetText}</span>
            </div>
          </button>

          <button
            type="button"
            className={`demo-3d-btn small ${isDemoOpen ? 'open' : ''}`}
            onClick={() => toggleDemo(demoKey)}
            data-testid={`demo-toggle-${demoKeyPrefix}-${ex.id}`}
            aria-label={isDemoOpen ? `Close demo for ${ex.name}` : `3D demo for ${ex.name}`}
          >
            {isDemoOpen ? <X size={14} /> : <Box size={14} />}
            <span>{isDemoOpen ? 'Close' : ex.talktofitId ? '3D' : 'Tips'}</span>
          </button>
        </div>

        {isDemoOpen && (
          <FormDemoDrawer
            exerciseName={ex.name}
            talktofitId={ex.talktofitId}
            formCues={ex.formCues}
            spineCue={ex.spineCue}
          />
        )}

        {ex.timer && <HoldTimer spec={ex.timer} testIdPrefix={`${demoKeyPrefix}-${ex.id}`} />}
      </div>
    );
  };

  return (
    <div className="app-shell">
      {/* Compact Sticky Header */}
      <header className="top-bar">
        <div className="brand-group">
          <div className="brand-icon" aria-hidden="true">
            <Dumbbell size={18} strokeWidth={2.3} />
          </div>
          <h1 className="brand-title">Gym Buddy</h1>
          <span
            className={`day-badge ${activePlan.isRestDay ? 'rest' : ''}`}
            data-testid="active-day-badge"
          >
            {dayInfo.short} · {activePlan.shortTitle}
          </span>
        </div>

        <div className="top-actions">
          <button
            type="button"
            className={`top-icon-btn ${state.autoRestTimer ? 'active' : ''}`}
            onClick={() => setRestTriggerKey((k) => k + 1)}
            aria-label="Start rest timer"
            data-testid="manual-rest-btn"
            title="Start rest timer"
          >
            <Timer size={18} />
          </button>
          <button
            type="button"
            className="top-icon-btn"
            onClick={() => setCustomizerOpen(true)}
            aria-label="Customize week"
            data-testid="customize-week-btn"
            title="Customize week"
          >
            <SlidersHorizontal size={17} />
          </button>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'workout' && (
          <>
            {/* Sleek 7-day Strip */}
            <WeeklyBar
              schedule={state.schedule}
              selectedDay={selectedDay}
              todayKey={todayKey}
              onSelectDay={handleSelectDay}
            />

            {/* Compact Day Banner + Integrated Progress Bar */}
            <section className="day-summary-strip" data-testid="daily-progress-card">
              <div className="day-summary-row">
                <h2 className="day-summary-title" data-testid="active-workout-title">
                  {activePlan.title}
                </h2>
                <span
                  className={`micro-chip ${completedPercent >= 100 ? 'done' : 'accent'}`}
                  data-testid="daily-progress-percent"
                >
                  {completedPercent}%
                </span>
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={completedPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="progress-fill"
                  style={{ width: `${Math.min(100, completedPercent)}%` }}
                />
              </div>
            </section>

            {/* Quick Strip for Warm Up & Dead Hangs on Gym Days */}
            {!activePlan.isRestDay && (
              <div className="quick-strip-grid">
                <button
                  type="button"
                  className={`quick-pill-btn ${completedWarmUpItems === totalWarmUpItems ? 'done' : ''}`}
                  data-testid="quick-warmup-card"
                  onClick={() => handleSelectTab('warmup')}
                >
                  <Flame size={15} className="quick-icon warmup" />
                  <span>Warm Up</span>
                  <span className="quick-count">
                    {completedWarmUpItems}/{totalWarmUpItems}
                  </span>
                </button>

                <button
                  type="button"
                  className={`quick-pill-btn ${completedDeadHangs === 2 ? 'done' : ''} ${
                    deadHangsOpen ? 'expanded' : ''
                  }`}
                  data-testid="quick-deadhangs-card"
                  onClick={() => setDeadHangsOpen((v) => !v)}
                  aria-expanded={deadHangsOpen}
                >
                  <Sparkles size={15} className="quick-icon hangs" />
                  <span>Dead Hangs</span>
                  <span className="quick-count">{completedDeadHangs}/2</span>
                  <ChevronDown
                    size={15}
                    className={`chevron-icon ${deadHangsOpen ? 'rotated' : ''}`}
                  />
                </button>
              </div>
            )}

            {/* Expandable Dead Hangs Bar */}
            {!activePlan.isRestDay && deadHangsOpen && (
              <section className="exercise-card" style={{ padding: 12 }}>
                <div className="exercise-card-top">
                  <div className="exercise-title-col">
                    <h3 className="exercise-name">Dead Hangs</h3>
                    <span className="micro-chip">2 sets · 5–10s+</span>
                  </div>
                  <button
                    type="button"
                    className={`demo-3d-btn small ${openDemoKey === 'dead-hangs' ? 'open' : ''}`}
                    onClick={() => toggleDemo('dead-hangs')}
                    data-testid="demo-toggle-daily-dead-hangs"
                  >
                    {openDemoKey === 'dead-hangs' ? <X size={14} /> : <Box size={14} />}
                    <span>{openDemoKey === 'dead-hangs' ? 'Close' : '3D'}</span>
                  </button>
                </div>

                {openDemoKey === 'dead-hangs' && (
                  <FormDemoDrawer
                    exerciseName={DEAD_HANGS_EXERCISE.name}
                    talktofitId={DEAD_HANGS_EXERCISE.talktofitId}
                    formCues={DEAD_HANGS_EXERCISE.formCues}
                    spineCue={DEAD_HANGS_EXERCISE.spineCue}
                  />
                )}

                {DEAD_HANGS_EXERCISE.timer && (
                  <HoldTimer
                    spec={DEAD_HANGS_EXERCISE.timer}
                    testIdPrefix={DEAD_HANGS_EXERCISE.id}
                  />
                )}

                <div className="hang-sets-row">
                  {[0, 1].map((idx) => {
                    const done = Boolean(checklist.deadHangsSets[idx]);
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`check-row ${done ? 'checked' : ''}`}
                        onClick={() =>
                          updateChecklist((prev) => {
                            const next = [...prev.deadHangsSets];
                            next[idx] = !next[idx];
                            return { ...prev, deadHangsSets: next };
                          })
                        }
                      >
                        <span className="check-circle">
                          <Check size={14} strokeWidth={3} />
                        </span>
                        <span style={{ fontWeight: 700 }}>Set {idx + 1}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Main Exercises */}
            {!activePlan.isRestDay &&
              activePlan.exercises.map((ex, idx) => {
                const variantKey = getActiveVariantKey(ex);
                const demoKey = `workout:${ex.id}`;
                return (
                  <ExerciseCard
                    key={ex.id}
                    index={idx}
                    exercise={ex}
                    sets={getExerciseSets(ex)}
                    lastWeights={state.lastWeights[variantKey]}
                    isUsingAlternative={Boolean(state.exerciseSwaps[ex.id])}
                    isDemoOpen={openDemoKey === demoKey}
                    onToggleDemo={() => toggleDemo(demoKey)}
                    onToggleAlternative={() => handleToggleAlternative(ex)}
                    onToggleSet={(setIdx) => handleToggleSet(ex, setIdx)}
                    onUpdateSetField={(setIdx, field, val) =>
                      handleUpdateSetField(ex, setIdx, field, val)
                    }
                  />
                );
              })}

            {/* Daily Sciatica Stretches (defaults open on Rest Days, collapsed on Gym Days; always toggleable) */}
            <section className="collapsible-card" data-testid="daily-sciatica-card">
              <button
                type="button"
                className="collapsible-trigger compact"
                onClick={() => setSciaticaQuickOpen((v) => !v)}
                aria-expanded={sciaticaQuickOpen}
              >
                <div className="collapsible-title-wrap">
                  <HeartPulse size={16} style={{ color: 'var(--accent-purple)' }} />
                  <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>Sciatica Stretches</span>
                  <span className="micro-chip">
                    {completedSciatica}/{DAILY_SCIATICA_STRETCHES.length}
                  </span>
                </div>
                <ChevronDown
                  size={18}
                  className={`chevron-icon ${sciaticaQuickOpen ? 'rotated' : ''}`}
                />
              </button>
              {sciaticaQuickOpen && (
                <div className="collapsible-body" style={{ paddingTop: 8 }}>
                  {DAILY_SCIATICA_STRETCHES.map((stretch) =>
                    renderCompactMoveRow(
                      stretch,
                      Boolean(checklist.sciaticaChecked[stretch.id]),
                      () =>
                        updateChecklist((prev) => ({
                          ...prev,
                          sciaticaChecked: {
                            ...prev.sciaticaChecked,
                            [stretch.id]: !prev.sciaticaChecked[stretch.id],
                          },
                        })),
                      'quick',
                      stretch.name,
                      `${stretch.sets} × ${stretch.targetReps}`
                    )
                  )}
                </div>
              )}
            </section>

            {/* Compact Cardio + 10K Steps + Finish */}
            <DailyGoalsCard
              isRestDay={activePlan.isRestDay}
              checklist={checklist}
              history={state.history}
              onUpdateChecklist={updateChecklist}
              onFinishWorkout={handleFinishWorkout}
            />
          </>
        )}

        {/* TAB 2: WARM UP */}
        {activeTab === 'warmup' && (
          <>
            <div className="tab-header-row">
              <h2 className="day-summary-title">Warm Up</h2>
              <span className="micro-chip accent">
                {completedWarmUpItems}/{totalWarmUpItems}
              </span>
            </div>
            {WARM_UP_PHASES.map((phase) => (
              <section key={phase.id} className="phase-group">
                <p className="phase-label">{phase.title}</p>
                <div className="compact-moves-list">
                  {phase.exercises.map((ex) =>
                    renderCompactMoveRow(
                      ex,
                      Boolean(checklist.warmUpChecked[ex.id]),
                      () =>
                        updateChecklist((prev) => ({
                          ...prev,
                          warmUpChecked: {
                            ...prev.warmUpChecked,
                            [ex.id]: !prev.warmUpChecked[ex.id],
                          },
                        })),
                      'tab-wu',
                      ex.name,
                      ex.targetReps
                    )
                  )}
                </div>
              </section>
            ))}
          </>
        )}

        {/* TAB 3: SCIATICA */}
        {activeTab === 'sciatica' && (
          <>
            <div className="tab-header-row">
              <h2 className="day-summary-title">Daily Sciatica</h2>
              <span className="micro-chip accent">
                {completedSciatica}/{DAILY_SCIATICA_STRETCHES.length}
              </span>
            </div>
            <div className="compact-moves-list">
              {DAILY_SCIATICA_STRETCHES.map((stretch) =>
                renderCompactMoveRow(
                  stretch,
                  Boolean(checklist.sciaticaChecked[stretch.id]),
                  () =>
                    updateChecklist((prev) => ({
                      ...prev,
                      sciaticaChecked: {
                        ...prev.sciaticaChecked,
                        [stretch.id]: !prev.sciaticaChecked[stretch.id],
                      },
                    })),
                  'tab-sci',
                  stretch.name,
                  `${stretch.sets} × ${stretch.targetReps}`
                )
              )}
            </div>
          </>
        )}
      </main>

      <RestTimerBar
        triggerKey={restTriggerKey}
        defaultSeconds={state.defaultRestSeconds}
        autoRestTimer={state.autoRestTimer}
        onToggleAutoRest={() =>
          setState((prev) => ({ ...prev, autoRestTimer: !prev.autoRestTimer }))
        }
        onSelectDefaultSeconds={(sec) =>
          setState((prev) => ({ ...prev, defaultRestSeconds: sec }))
        }
      />

      <CustomizeWeekModal
        isOpen={customizerOpen}
        schedule={state.schedule}
        onChangeDay={handleScheduleChange}
        onResetDefault={handleResetSchedule}
        onClose={() => setCustomizerOpen(false)}
      />

      {/* 3-Tab Bottom Navigation (Workout, Warm Up, Sciatica) */}
      <nav className="bottom-nav" aria-label="Primary navigation">
        <button
          type="button"
          className={`nav-tab ${activeTab === 'workout' ? 'active' : ''}`}
          onClick={() => handleSelectTab('workout')}
        >
          <Dumbbell size={20} />
          <span>Workout</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'warmup' ? 'active' : ''}`}
          onClick={() => handleSelectTab('warmup')}
        >
          <Flame size={20} />
          <span>Warm Up</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'sciatica' ? 'active' : ''}`}
          onClick={() => handleSelectTab('sciatica')}
        >
          <HeartPulse size={20} />
          <span>Sciatica</span>
        </button>
      </nav>
    </div>
  );
}
