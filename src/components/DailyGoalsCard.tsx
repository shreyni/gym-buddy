import { useState } from 'react';
import {
  Activity,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Footprints,
  History,
} from 'lucide-react';
import type { DailyChecklistState, WorkoutHistoryEntry } from '../utils/storage';

interface DailyGoalsCardProps {
  isRestDay: boolean;
  checklist: DailyChecklistState;
  completedPercent: number;
  completedSummaryText: string;
  history: WorkoutHistoryEntry[];
  onUpdateChecklist: (updater: (prev: DailyChecklistState) => DailyChecklistState) => void;
  onFinishWorkout: () => void;
}

export function DailyGoalsCard({
  isRestDay,
  checklist,
  completedPercent,
  completedSummaryText,
  history,
  onUpdateChecklist,
  onFinishWorkout,
}: DailyGoalsCardProps) {
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [justSavedMsg, setJustSavedMsg] = useState<string | null>(null);

  const handleConfirmFinish = () => {
    onFinishWorkout();
    setConfirmFinish(false);
    setJustSavedMsg('Workout saved to history & checkboxes reset.');
    window.setTimeout(() => setJustSavedMsg(null), 4000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Daily Completion Progress Bar */}
      <section className="surface-card" data-testid="daily-progress-card">
        <div className="surface-card-header">
          <div>
            <p className="section-label" style={{ marginBottom: 2 }}>
              Daily Completion
            </p>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              {completedSummaryText}
            </div>
          </div>
          <span
            className={`pill-badge ${completedPercent >= 100 ? 'success' : 'info'}`}
            data-testid="daily-progress-percent"
          >
            {completedPercent}%
          </span>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={completedPercent} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${Math.min(100, completedPercent)}%` }} />
        </div>
      </section>

      {/* 20 mins Cardio (Gym Days) */}
      {!isRestDay && (
        <section className="steps-card" data-testid="daily-cardio-card">
          <div className="surface-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="collapsible-icon warmup">
                <Activity size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>20 mins Cardio</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Incline walk, bike, or elliptical
                </div>
              </div>
            </div>
            <button
              type="button"
              data-testid="cardio-toggle-btn"
              className={`btn btn-compact ${
                checklist.cardioDone ? 'btn-success' : 'btn-secondary'
              }`}
              onClick={() =>
                onUpdateChecklist((prev) => ({ ...prev, cardioDone: !prev.cardioDone }))
              }
            >
              <Check size={15} />
              <span>{checklist.cardioDone ? 'Done' : 'Mark 20m'}</span>
            </button>
          </div>
          <div className="surface-card-header">
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Cardio minutes
            </span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              max={180}
              aria-label="Cardio minutes"
              data-testid="cardio-minutes-input"
              className="inline-number-input"
              value={checklist.cardioMinutes}
              onChange={(e) =>
                onUpdateChecklist((prev) => ({
                  ...prev,
                  cardioMinutes: Math.max(0, Number(e.target.value) || 0),
                }))
              }
            />
          </div>
        </section>
      )}

      {/* 10K Steps (Every Day including Rest Days) */}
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
            data-testid="steps-toggle-btn"
            className={`btn btn-compact ${
              checklist.stepsDone ? 'btn-success' : 'btn-secondary'
            }`}
            onClick={() =>
              onUpdateChecklist((prev) => ({ ...prev, stepsDone: !prev.stepsDone }))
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
            data-testid="steps-count-input"
            className="inline-number-input"
            value={checklist.stepsCount}
            onChange={(e) =>
              onUpdateChecklist((prev) => ({
                ...prev,
                stepsCount: Math.max(0, Number(e.target.value) || 0),
              }))
            }
          />
        </div>
      </section>

      {/* Finish Workout CTA */}
      {!isRestDay && (
        <section className="surface-card" data-testid="finish-workout-section">
          {justSavedMsg && (
            <div className="toast-inline-success" role="status" data-testid="workout-saved-toast">
              <CheckCircle2 size={16} />
              <span>{justSavedMsg}</span>
            </div>
          )}

          {!confirmFinish ? (
            <button
              type="button"
              className="btn btn-success"
              style={{ width: '100%' }}
              data-testid="finish-workout-btn"
              onClick={() => setConfirmFinish(true)}
            >
              <CheckCircle2 size={18} />
              <span>Finish Workout & Save Log</span>
            </button>
          ) : (
            <div className="confirm-finish-box">
              <p style={{ margin: 0, fontWeight: 700, fontSize: '0.95rem' }}>
                Finish and log this session?
              </p>
              <p className="section-desc" style={{ marginTop: 4 }}>
                Saves a timestamped entry to Workout History, remembers your weights for next time,
                and resets today&apos;s checkboxes.
              </p>
              <div className="modal-actions" style={{ marginTop: 12 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setConfirmFinish(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-success"
                  data-testid="confirm-finish-workout-btn"
                  onClick={handleConfirmFinish}
                >
                  Confirm & Save
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Recent Workout History */}
      {history.length > 0 && (
        <section className="collapsible-card" data-testid="workout-history-card">
          <button
            type="button"
            className="collapsible-trigger"
            onClick={() => setHistoryOpen((v) => !v)}
            aria-expanded={historyOpen}
          >
            <div className="collapsible-title-wrap">
              <div className="collapsible-icon hangs">
                <History size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>Workout History</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {history.length} saved {history.length === 1 ? 'session' : 'sessions'}
                </div>
              </div>
            </div>
            {historyOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          {historyOpen && (
            <div className="collapsible-body" style={{ paddingTop: 10 }}>
              {history.slice(0, 10).map((entry) => (
                <div key={entry.id} className="history-item">
                  <div className="surface-card-header">
                    <strong style={{ fontSize: '0.9rem' }}>{entry.workoutTitle}</strong>
                    <span className="pill-badge success">
                      {entry.completedSets}/{entry.totalSets} sets
                    </span>
                  </div>
                  <div className="history-meta">
                    <span>{new Date(entry.timestamp).toLocaleString()}</span>
                    <span>
                      {entry.cardioMinutes}m cardio · {entry.stepsCount.toLocaleString()} steps
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
