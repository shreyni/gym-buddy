import { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Dumbbell,
  Flame,
  Footprints,
  HeartPulse,
  Music,
  Sparkles,
} from 'lucide-react';
import { CustomizeWeekModal } from './components/CustomizeWeekModal';
import { WeeklyBar } from './components/WeeklyBar';
import {
  DAILY_SCIATICA_STRETCHES,
  DEAD_HANGS_EXERCISE,
  WARM_UP_PHASES,
  WEEKDAYS,
  WORKOUT_DAYS,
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
  type WeekdayKey,
  type WorkoutDayId,
} from './utils/storage';

type TabId = 'workout' | 'warmup' | 'sciatica' | 'music';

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

  useEffect(() => {
    saveGymBuddyState(state);
  }, [state]);

  const activeWorkoutId = state.schedule[selectedDay];
  const activePlan = WORKOUT_DAYS[activeWorkoutId];
  const dayInfo = WEEKDAYS.find((d) => d.key === selectedDay) ?? WEEKDAYS[0];

  // Key daily checklist by date + selectedDay so switching days stays clean
  const checklistKey = `${dateKey}_${selectedDay}`;
  const checklist: DailyChecklistState =
    state.dailyChecklists[checklistKey] ?? createDefaultDailyChecklist();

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

      <main className="main-content">
        {activeTab === 'workout' && (
          <>
            <WeeklyBar
              schedule={state.schedule}
              selectedDay={selectedDay}
              todayKey={todayKey}
              onSelectDay={setSelectedDay}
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
                  <span className="pill-badge info">{activePlan.exercises.length} moves</span>
                )}
              </div>
              <p className="section-desc">{activePlan.subtitle}</p>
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
                        <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>Warm Up (3 Phases)</div>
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
                        <div key={phase.id} style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                          <p className="section-label" style={{ margin: 0 }}>
                            {phase.title}
                          </p>
                          {phase.exercises.map((ex) => {
                            const done = Boolean(checklist.warmUpChecked[ex.id]);
                            return (
                              <button
                                key={ex.id}
                                type="button"
                                className={`check-row ${done ? 'checked' : ''}`}
                                onClick={() =>
                                  updateChecklist((prev) => ({
                                    ...prev,
                                    warmUpChecked: {
                                      ...prev.warmUpChecked,
                                      [ex.id]: !done,
                                    },
                                  }))
                                }
                              >
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                  <span className="check-circle">
                                    <Check size={14} strokeWidth={3} />
                                  </span>
                                  <span style={{ fontWeight: 600 }}>{ex.name}</span>
                                </div>
                                <span className="pill-badge">{ex.targetReps}</span>
                              </button>
                            );
                          })}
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
              activePlan.exercises.map((ex, idx) => (
                <section key={ex.id} className="surface-card">
                  <div className="surface-card-header">
                    <h3 className="section-title" style={{ fontSize: '1rem' }}>
                      {idx + 1}. {ex.name}
                    </h3>
                    <span className="pill-badge info">
                      {ex.sets} × {ex.targetReps}
                    </span>
                  </div>
                  {ex.swappedFrom && (
                    <p className="section-desc">
                      Swapped from {ex.swappedFrom}
                      {ex.alternative ? ` · Alt: ${ex.alternative.name}` : ''}
                    </p>
                  )}
                  {ex.spineCue && <p className="section-desc">Spine cue: {ex.spineCue}</p>}
                </section>
              ))}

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
                  {DAILY_SCIATICA_STRETCHES.map((stretch, idx) => {
                    const done = Boolean(checklist.sciaticaChecked[stretch.id]);
                    return (
                      <button
                        key={stretch.id}
                        type="button"
                        className={`check-row ${done ? 'checked' : ''}`}
                        onClick={() =>
                          updateChecklist((prev) => ({
                            ...prev,
                            sciaticaChecked: {
                              ...prev.sciaticaChecked,
                              [stretch.id]: !done,
                            },
                          }))
                        }
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span className="check-circle">
                            <Check size={14} strokeWidth={3} />
                          </span>
                          <span style={{ fontWeight: 600 }}>
                            {idx + 1}. {stretch.name}
                          </span>
                        </div>
                        <span className="pill-badge">
                          {stretch.sets} × {stretch.targetReps}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Every Day (including Rest Days): 10K Steps Tracker */}
            <section className="steps-card" data-testid="daily-steps-card">
              <div className="surface-card-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="collapsible-icon hangs">
                    <Footprints size={18} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>10K Steps Goal</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Daily movement target (every day)
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className={`btn btn-compact ${
                    checklist.stepsDone ? 'btn-success' : 'btn-secondary'
                  }`}
                  onClick={() =>
                    updateChecklist((prev) => ({ ...prev, stepsDone: !prev.stepsDone }))
                  }
                >
                  <Check size={15} />
                  <span>{checklist.stepsDone ? 'Done' : 'Mark 10K'}</span>
                </button>
              </div>
              <div className="surface-card-header">
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Logged steps today
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={500}
                  aria-label="Logged steps today"
                  className="inline-number-input"
                  value={checklist.stepsCount}
                  onChange={(e) =>
                    updateChecklist((prev) => ({
                      ...prev,
                      stepsCount: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                />
              </div>
            </section>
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
                  {phase.exercises.map((ex) => {
                    const done = Boolean(checklist.warmUpChecked[ex.id]);
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        className={`check-row ${done ? 'checked' : ''}`}
                        onClick={() =>
                          updateChecklist((prev) => ({
                            ...prev,
                            warmUpChecked: {
                              ...prev.warmUpChecked,
                              [ex.id]: !done,
                            },
                          }))
                        }
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span className="check-circle">
                            <Check size={14} strokeWidth={3} />
                          </span>
                          <span style={{ fontWeight: 600 }}>{ex.name}</span>
                        </div>
                        <span className="pill-badge">{ex.targetReps}</span>
                      </button>
                    );
                  })}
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
              {DAILY_SCIATICA_STRETCHES.map((stretch, idx) => {
                const done = Boolean(checklist.sciaticaChecked[stretch.id]);
                return (
                  <button
                    key={stretch.id}
                    type="button"
                    className={`check-row ${done ? 'checked' : ''}`}
                    onClick={() =>
                      updateChecklist((prev) => ({
                        ...prev,
                        sciaticaChecked: {
                          ...prev.sciaticaChecked,
                          [stretch.id]: !done,
                        },
                      }))
                    }
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="check-circle">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span style={{ fontWeight: 600 }}>
                        {idx + 1}. {stretch.name}
                      </span>
                    </div>
                    <span className="pill-badge">
                      {stretch.sets} × {stretch.targetReps}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'music' && (
          <section className="surface-card">
            <p className="section-label">Audio-Safe Mode</p>
            <h2 className="section-title">YouTube Music Companion</h2>
            <p className="section-desc">
              Opt-in playlist player with zero auto-play so your background YouTube Music app never
              gets interrupted.
            </p>
          </section>
        )}
      </main>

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
          onClick={() => setActiveTab('workout')}
        >
          <Dumbbell size={20} />
          <span>Workout</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'warmup' ? 'active' : ''}`}
          onClick={() => setActiveTab('warmup')}
        >
          <Flame size={20} />
          <span>Warm Up</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'sciatica' ? 'active' : ''}`}
          onClick={() => setActiveTab('sciatica')}
        >
          <HeartPulse size={20} />
          <span>Sciatica</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'music' ? 'active' : ''}`}
          onClick={() => setActiveTab('music')}
        >
          <Music size={20} />
          <span>Music</span>
        </button>
      </nav>
    </div>
  );
}
