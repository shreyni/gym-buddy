import { useEffect, useState } from 'react';
import { Dumbbell, Flame, HeartPulse, Music } from 'lucide-react';
import {
  DAILY_SCIATICA_STRETCHES,
  DEAD_HANGS_EXERCISE,
  WARM_UP_PHASES,
  WEEKDAYS,
  WORKOUT_DAYS,
} from './data/workouts';
import {
  getTodayWeekdayKey,
  loadGymBuddyState,
  saveGymBuddyState,
  type GymBuddyState,
  type WeekdayKey,
} from './utils/storage';

type TabId = 'workout' | 'warmup' | 'sciatica' | 'music';

export default function App() {
  const [state] = useState<GymBuddyState>(() => loadGymBuddyState());
  const [activeTab, setActiveTab] = useState<TabId>('workout');
  const [selectedDay] = useState<WeekdayKey>(() => getTodayWeekdayKey());

  useEffect(() => {
    saveGymBuddyState(state);
  }, [state]);

  const activeWorkoutId = state.schedule[selectedDay];
  const activePlan = WORKOUT_DAYS[activeWorkoutId];
  const dayInfo = WEEKDAYS.find((d) => d.key === selectedDay) ?? WEEKDAYS[0];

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
            <section className="surface-card">
              <p className="section-label">Active Program</p>
              <h2 className="section-title">{activePlan.title}</h2>
              <p className="section-desc">{activePlan.subtitle}</p>
            </section>
            {!activePlan.isRestDay && (
              <section className="surface-card">
                <p className="section-label">Daily 2 Sets</p>
                <h3 className="section-title">{DEAD_HANGS_EXERCISE.name}</h3>
                <p className="section-desc">
                  {DEAD_HANGS_EXERCISE.sets} sets · {DEAD_HANGS_EXERCISE.targetReps} —{' '}
                  {DEAD_HANGS_EXERCISE.spineCue}
                </p>
              </section>
            )}
            {activePlan.exercises.map((ex) => (
              <section key={ex.id} className="surface-card">
                <div className="surface-card-header">
                  <h3 className="section-title">{ex.name}</h3>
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
                  {phase.exercises.map((ex) => (
                    <div key={ex.id} className="surface-card-header">
                      <span>{ex.name}</span>
                      <span className="pill-badge">{ex.targetReps}</span>
                    </div>
                  ))}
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
              Every day, including rest days ({DAILY_SCIATICA_STRETCHES.length} movements).
            </p>
            <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
              {DAILY_SCIATICA_STRETCHES.map((stretch, idx) => (
                <div key={stretch.id} className="surface-card-header">
                  <span>
                    {idx + 1}. {stretch.name}
                  </span>
                  <span className="pill-badge">
                    {stretch.sets} × {stretch.targetReps}
                  </span>
                </div>
              ))}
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
