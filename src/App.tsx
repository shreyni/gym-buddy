import { useEffect, useState } from 'react';
import { Dumbbell, Flame, HeartPulse, Music } from 'lucide-react';
import {
  getTodayWeekdayKey,
  loadGymBuddyState,
  saveGymBuddyState,
  type GymBuddyState,
  type WeekdayKey,
  type WorkoutDayId,
} from './utils/storage';

type TabId = 'workout' | 'warmup' | 'sciatica' | 'music';

const WEEKDAY_LABELS: Record<WeekdayKey, string> = {
  mon: 'Mon',
  tue: 'Tue',
  wed: 'Wed',
  thu: 'Thu',
  fri: 'Fri',
  sat: 'Sat',
  sun: 'Sun',
};

const WORKOUT_BADGE_LABELS: Record<WorkoutDayId, string> = {
  upper1: 'Upper 1',
  lower1: 'Lower 1',
  upper2: 'Upper 2',
  lower2: 'Lower 2',
  rest: 'Rest Day',
};

export default function App() {
  const [state] = useState<GymBuddyState>(() => loadGymBuddyState());
  const [activeTab, setActiveTab] = useState<TabId>('workout');
  const [selectedDay] = useState<WeekdayKey>(() => getTodayWeekdayKey());

  useEffect(() => {
    saveGymBuddyState(state);
  }, [state]);

  const activeWorkoutId = state.schedule[selectedDay];
  const isRestDay = activeWorkoutId === 'rest';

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
        <div className={`day-badge ${isRestDay ? 'rest' : ''}`} data-testid="active-day-badge">
          <span>{WEEKDAY_LABELS[selectedDay]}</span>
          <span>·</span>
          <span>{WORKOUT_BADGE_LABELS[activeWorkoutId]}</span>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'workout' && (
          <section className="surface-card">
            <p className="section-label">Active Program</p>
            <h2 className="section-title">
              {WEEKDAY_LABELS[selectedDay]} — {WORKOUT_BADGE_LABELS[activeWorkoutId]}
            </h2>
            <p className="section-desc">
              Mobile-first workout workspace ready. Workout data, weekly schedule, set logger,
              timers, and 3D form demos will plug directly into this shell.
            </p>
          </section>
        )}

        {activeTab === 'warmup' && (
          <section className="surface-card">
            <p className="section-label">Pre-Session Prep</p>
            <h2 className="section-title">3-Phase Warm Up</h2>
            <p className="section-desc">
              Pulse raises, dynamic mobility, and activation drills to prime joints and spine before
              lifting.
            </p>
          </section>
        )}

        {activeTab === 'sciatica' && (
          <section className="surface-card">
            <p className="section-label">Daily Recovery</p>
            <h2 className="section-title">Daily Sciatica Stretches</h2>
            <p className="section-desc">
              7 spine-friendly mobility and nerve-relief movements scheduled every day, including
              rest days.
            </p>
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
