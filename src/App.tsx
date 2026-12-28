import { useEffect, useState } from 'react';
import {
  Box,
  Check,
  ChevronDown,
  ChevronUp,
  Dumbbell,
  Flame,
  HeartPulse,
  Music,
  Sparkles,
  Timer,
} from 'lucide-react';
import { CustomizeWeekModal } from './components/CustomizeWeekModal';
import { DailyGoalsCard } from './components/DailyGoalsCard';
import { ExerciseCard } from './components/ExerciseCard';
import { FormDemoDrawer } from './components/FormDemoDrawer';
import { HoldTimer } from './components/HoldTimer';
import { RestTimerBar } from './components/RestTimerBar';
import { WeeklyBar } from './components/WeeklyBar';
import { YouTubeMusicPlayer } from './components/YouTubeMusicPlayer';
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

type TabId = 'workout' | 'warmup' | 'sciatica' | 'music';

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

  const [warmUpOpen, setWarmUpOpen] = useState(false);
  const [deadHangsOpen, setDeadHangsOpen] = useState(true);
  const [sciaticaQuickOpen, setSciaticaQuickOpen] = useState(false);

  // Single active 3D Form Demo / Form Cues drawer key (ensures max 1 WebGL canvas mounted)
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

  let totalDailyUnits = 0;
  let completedDailyUnits = 0;
  if (activePlan.isRestDay) {
    totalDailyUnits = DAILY_SCIATICA_STRETCHES.length + 1;
    completedDailyUnits = completedSciatica + (checklist.stepsDone ? 1 : 0);
  } else {
    totalDailyUnits = totalWorkingSets + 2 + 2;
    completedDailyUnits =
      completedWorkingSets +
      completedDeadHangs +
      (checklist.cardioDone ? 1 : 0) +
      (checklist.stepsDone ? 1 : 0);
  }
  const completedPercent =
    totalDailyUnits > 0 ? Math.round((completedDailyUnits / totalDailyUnits) * 100) : 0;

  const completedSummaryText = activePlan.isRestDay
    ? `${completedSciatica}/${DAILY_SCIATICA_STRETCHES.length} sciatica stretches · ${
        checklist.stepsDone ? '10K steps done' : '10K steps pending'
      }`
    : `${completedWorkingSets}/${totalWorkingSets} sets · ${completedDeadHangs}/2 hangs · ${
        checklist.cardioDone ? 'Cardio ✓' : 'Cardio'
      } · ${checklist.stepsDone ? 'Steps ✓' : 'Steps'}`;

  const renderChecklistExercise = (
    ex: ExerciseItem,
    checked: boolean,
    onToggleChecked: () => void,
    demoKeyPrefix: string,
    labelText: string,
    badgeText: string
  ) => {
    const demoKey = `${demoKeyPrefix}:${ex.id}`;
    const isDemoOpen = openDemoKey === demoKey;
    return (
      <div key={demoKey} className="timed-item-block">
        <div style={{ display: 'flex', gap: 6, alignItems: 'stretch' }}>
          <button
            type="button"
            className={`check-row ${checked ? 'checked' : ''}`}
            style={{ flex: 1 }}
            onClick={onToggleChecked}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="check-circle">
                <Check size={14} strokeWidth={3} />
              </span>
              <span style={{ fontWeight: 600 }}>{labelText}</span>
            </div>
            <span className="pill-badge">{badgeText}</span>
          </button>
          <button
            type="button"
            className={`btn btn-compact ${isDemoOpen ? 'btn-primary' : 'btn-secondary'}`}
            style={{ minHeight: 48, padding: '0 10px', flexShrink: 0 }}
            onClick={() => toggleDemo(demoKey)}
            aria-label={`${isDemoOpen ? 'Hide' : 'Show'} form guide for ${ex.name}`}
            data-testid={`demo-toggle-${demoKeyPrefix}-${ex.id}`}
          >
            <Box size={15} />
            <span>{ex.talktofitId ? '3D' : 'Cues'}</span>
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
      <header className="top-bar">
        <div className="brand-group">
          <div className="brand-icon" aria-hidden="true">
            <Dumbbell size={20} strokeWidth={2.2} />
          </div>
          <div>
            <h1 className="brand-title">Gym Buddy</h1>
            <p className="brand-subtitle">Back-friendly 4-day split</p>
          </div>
        </div>
        <div
          className={`day-badge ${activePlan.isRestDay ? 'rest' : ''}`}
          data-testid="active-day-badge"
        >
          <span>{dayInfo.short}</span>
          <span>·</span>
          <span>{activePlan.shortTitle}</span>
        </div>
      </header>

      <main
        className="main-content"
        style={activeTab === 'music' ? { display: 'none' } : undefined}
      >
        {activeTab === 'workout' && (
          <>
            <WeeklyBar
              schedule={state.schedule}
              selectedDay={selectedDay}
              todayKey={todayKey}
              onSelectDay={handleSelectDay}
              onOpenCustomizer={() => setCustomizerOpen(true)}
            />

            <section className="surface-card">
              <div className="surface-card-header">
                <div>
                  <p className="section-label">
                    {dayInfo.full}
                    {selectedDay === todayKey ? ' · Today' : ''}
                  </p>
                  <h2 className="section-title" data-testid="active-workout-title">
                    {activePlan.title}
                  </h2>
                </div>
                {!activePlan.isRestDay && (
                  <span className="pill-badge info">
                    {completedWorkingSets}/{totalWorkingSets} sets
                  </span>
                )}
              </div>
              <p className="section-desc">{activePlan.subtitle}</p>

              {!activePlan.isRestDay && (
                <div className="auto-rest-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Timer size={15} style={{ color: 'var(--accent-primary)' }} />
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Auto Rest Timer ({state.defaultRestSeconds}s)
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <button
                      type="button"
                      className={`btn btn-compact ${
                        state.autoRestTimer ? 'btn-primary' : 'btn-secondary'
                      }`}
                      data-testid="auto-rest-toggle"
                      onClick={() =>
                        setState((prev) => ({ ...prev, autoRestTimer: !prev.autoRestTimer }))
                      }
                    >
                      {state.autoRestTimer ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-compact"
                      data-testid="manual-rest-btn"
                      onClick={() => setRestTriggerKey((k) => k + 1)}
                    >
                      Rest Now
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Quick-access Warm Up & Dead Hangs on Gym Days */}
            {!activePlan.isRestDay && (
              <>
                <section className="collapsible-card" data-testid="quick-warmup-card">
                  <button
                    type="button"
                    className="collapsible-trigger"
                    onClick={() => setWarmUpOpen((v) => !v)}
                    aria-expanded={warmUpOpen}
                  >
                    <div className="collapsible-title-wrap">
                      <div className="collapsible-icon warmup">
                        <Flame size={18} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                          Warm Up (3 Phases)
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          {completedWarmUpItems}/{totalWarmUpItems} done · Quick pre-session prep
                        </div>
                      </div>
                    </div>
                    {warmUpOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {warmUpOpen && (
                    <div className="collapsible-body">
                      {WARM_UP_PHASES.map((phase) => (
                        <div
                          key={phase.id}
                          style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}
                        >
                          <p className="section-label" style={{ margin: 0 }}>
                            {phase.title}
                          </p>
                          {phase.exercises.map((ex) =>
                            renderChecklistExercise(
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
                              'quick',
                              ex.name,
                              ex.targetReps
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="collapsible-card" data-testid="quick-deadhangs-card">
                  <button
                    type="button"
                    className="collapsible-trigger"
                    onClick={() => setDeadHangsOpen((v) => !v)}
                    aria-expanded={deadHangsOpen}
                  >
                    <div className="collapsible-title-wrap">
                      <div className="collapsible-icon hangs">
                        <Sparkles size={18} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                          {DEAD_HANGS_EXERCISE.name} (2 sets)
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          {completedDeadHangs}/2 sets · After warm-up or end of session
                        </div>
                      </div>
                    </div>
                    {deadHangsOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {deadHangsOpen && (
                    <div className="collapsible-body">
                      <p className="section-desc" style={{ marginTop: 10 }}>
                        {DEAD_HANGS_EXERCISE.targetReps} — {DEAD_HANGS_EXERCISE.spineCue}
                      </p>
                      <button
                        type="button"
                        className={`btn btn-compact ${
                          openDemoKey === 'dead-hangs' ? 'btn-primary' : 'btn-secondary'
                        }`}
                        style={{ width: '100%' }}
                        onClick={() => toggleDemo('dead-hangs')}
                        data-testid="demo-toggle-daily-dead-hangs"
                      >
                        <Box size={15} />
                        <span>
                          {openDemoKey === 'dead-hangs' ? 'Hide 3D Form Demo' : '3D Form Demo'}
                        </span>
                      </button>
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
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span className="check-circle">
                                  <Check size={14} strokeWidth={3} />
                                </span>
                                <span style={{ fontWeight: 700 }}>Set {idx + 1}</span>
                              </div>
                              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                                5–10s+
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>
              </>
            )}

            {/* Main Workout Exercises (Gym Days) */}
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

            {/* Every Day (including Rest Days): Daily Sciatica Stretches */}
            <section className="collapsible-card" data-testid="daily-sciatica-card">
              <button
                type="button"
                className="collapsible-trigger"
                onClick={() => setSciaticaQuickOpen((v) => !v)}
                aria-expanded={sciaticaQuickOpen || activePlan.isRestDay}
              >
                <div className="collapsible-title-wrap">
                  <div className="collapsible-icon sciatica">
                    <HeartPulse size={18} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                      Daily Sciatica Stretches
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      {completedSciatica}/{DAILY_SCIATICA_STRETCHES.length} done · Every day
                      including Rest days
                    </div>
                  </div>
                </div>
                {sciaticaQuickOpen || activePlan.isRestDay ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>
              {(sciaticaQuickOpen || activePlan.isRestDay) && (
                <div className="collapsible-body" style={{ paddingTop: 10 }}>
                  {DAILY_SCIATICA_STRETCHES.map((stretch, idx) =>
                    renderChecklistExercise(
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
                      `${idx + 1}. ${stretch.name}`,
                      `${stretch.sets} × ${stretch.targetReps}`
                    )
                  )}
                </div>
              )}
            </section>

            {/* Daily Completion Progress, 20m Cardio, 10K Steps, Finish Workout & History */}
            <DailyGoalsCard
              isRestDay={activePlan.isRestDay}
              checklist={checklist}
              completedPercent={completedPercent}
              completedSummaryText={completedSummaryText}
              history={state.history}
              onUpdateChecklist={updateChecklist}
              onFinishWorkout={handleFinishWorkout}
            />
          </>
        )}

        {activeTab === 'warmup' && (
          <>
            {WARM_UP_PHASES.map((phase) => (
              <section key={phase.id} className="surface-card">
                <p className="section-label">Warm Up</p>
                <h2 className="section-title">{phase.title}</h2>
                <p className="section-desc">{phase.subtitle}</p>
                <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
                  {phase.exercises.map((ex) =>
                    renderChecklistExercise(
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

        {activeTab === 'sciatica' && (
          <section className="surface-card">
            <p className="section-label">Daily Recovery</p>
            <h2 className="section-title">Daily Sciatica Stretches</h2>
            <p className="section-desc">
              Every day, including rest days ({completedSciatica}/{DAILY_SCIATICA_STRETCHES.length}{' '}
              completed).
            </p>
            <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
              {DAILY_SCIATICA_STRETCHES.map((stretch, idx) =>
                renderChecklistExercise(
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
                  `${idx + 1}. ${stretch.name}`,
                  `${stretch.sets} × ${stretch.targetReps}`
                )
              )}
            </div>
          </section>
        )}

        {activeTab === 'music' && null}
      </main>

      {/* Root-level persistent opt-in YouTube Music IFrame player */}
      <YouTubeMusicPlayer
        playlists={state.playlists}
        isMusicTabActive={activeTab === 'music'}
        onSavePlaylist={(playlist) =>
          setState((prev) => ({
            ...prev,
            playlists: [playlist, ...prev.playlists],
          }))
        }
        onDeletePlaylist={(id) =>
          setState((prev) => ({
            ...prev,
            playlists: prev.playlists.filter((p) => p.id !== id),
          }))
        }
      />

      <RestTimerBar
        triggerKey={restTriggerKey}
        defaultSeconds={state.defaultRestSeconds}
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
        <button
          type="button"
          className={`nav-tab ${activeTab === 'music' ? 'active' : ''}`}
          onClick={() => handleSelectTab('music')}
        >
          <Music size={20} />
          <span>Music</span>
        </button>
      </nav>
    </div>
  );
}
