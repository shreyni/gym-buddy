import { useState } from 'react';
import {
  Activity,
  Check,
  CheckCircle2,
  ChevronDown,
  Footprints,
  History,
} from 'lucide-react';
import type { DailyChecklistState, WorkoutHistoryEntry } from '../utils/storage';

interface DailyGoalsCardProps {
  isRestDay: boolean;
  checklist: DailyChecklistState;
  history: WorkoutHistoryEntry[];
  onUpdateChecklist: (updater: (prev: DailyChecklistState) => DailyChecklistState) => void;
  onFinishWorkout: () => void;
}

export function DailyGoalsCard({
  isRestDay,
  checklist,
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
    setJustSavedMsg('Saved to history');
    window.setTimeout(() => setJustSavedMsg(null), 3500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Compact 2-tile row for Cardio + Steps */}
      <div className={`goals-tile-grid ${isRestDay ? 'single' : ''}`}>
        {!isRestDay && (
          <section
            className={`goal-tile ${checklist.cardioDone ? 'done' : ''}`}
            data-testid="daily-cardio-card"
          >
            <div className="goal-tile-top">
              <span className="goal-tile-label">
                <Activity size={14} />
                <span>Cardio</span>
              </span>
              <button
                type="button"
                className={`mini-check-btn ${checklist.cardioDone ? 'checked' : ''}`}
                data-testid="cardio-toggle-btn"
                aria-label="Toggle cardio done"
                onClick={() =>
                  onUpdateChecklist((prev) => ({ ...prev, cardioDone: !prev.cardioDone }))
                }
              >
                <Check size={16} strokeWidth={2.8} />
              </button>
            </div>
            <label className="goal-tile-input-row">
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={180}
                aria-label="Cardio minutes"
                data-testid="cardio-minutes-input"
                className="goal-tile-input"
                value={checklist.cardioMinutes}
                onChange={(e) =>
                  onUpdateChecklist((prev) => ({
                    ...prev,
                    cardioMinutes: Math.max(0, Number(e.target.value) || 0),
                  }))
                }
              />
              <span className="goal-tile-unit">min</span>
            </label>
          </section>
        )}

        <section
          className={`goal-tile ${checklist.stepsDone ? 'done' : ''}`}
          data-testid="daily-steps-card"
        >
          <div className="goal-tile-top">
            <span className="goal-tile-label">
              <Footprints size={14} />
              <span>10K Steps</span>
            </span>
            <button
              type="button"
              className={`mini-check-btn ${checklist.stepsDone ? 'checked' : ''}`}
              data-testid="steps-toggle-btn"
              aria-label="Toggle 10K steps done"
              onClick={() =>
                onUpdateChecklist((prev) => ({ ...prev, stepsDone: !prev.stepsDone }))
              }
            >
              <Check size={16} strokeWidth={2.8} />
            </button>
          </div>
          <label className="goal-tile-input-row">
            <input
              type="number"
              inputMode="numeric"
              min={0}
              step={500}
              aria-label="Logged steps today"
              data-testid="steps-count-input"
              className="goal-tile-input"
              value={checklist.stepsCount}
              onChange={(e) =>
                onUpdateChecklist((prev) => ({
                  ...prev,
                  stepsCount: Math.max(0, Number(e.target.value) || 0),
                }))
              }
            />
            <span className="goal-tile-unit">steps</span>
          </label>
        </section>
      </div>

      {/* Finish Workout */}
      {!isRestDay && (
        <div data-testid="finish-workout-section">
          {justSavedMsg && (
            <div className="toast-inline-success" role="status" data-testid="workout-saved-toast">
              <CheckCircle2 size={15} />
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
              <span>Finish Workout</span>
            </button>
          ) : (
            <div className="confirm-finish-box">
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Save log & reset sets?</div>
              <div className="modal-actions" style={{ marginTop: 10 }}>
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
                  Save
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Compact History */}
      {history.length > 0 && (
        <section className="collapsible-card" data-testid="workout-history-card">
          <button
            type="button"
            className="collapsible-trigger compact"
            onClick={() => setHistoryOpen((v) => !v)}
            aria-expanded={historyOpen}
          >
            <div className="collapsible-title-wrap">
              <History size={16} style={{ color: 'var(--accent-primary)' }} />
              <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                History ({history.length})
              </span>
            </div>
            <ChevronDown size={18} className={`chevron-icon ${historyOpen ? 'rotated' : ''}`} />
          </button>
          {historyOpen && (
            <div className="collapsible-body" style={{ paddingTop: 8 }}>
              {history.slice(0, 8).map((entry) => (
                <div key={entry.id} className="history-item">
                  <div className="surface-card-header">
                    <strong style={{ fontSize: '0.86rem' }}>{entry.workoutTitle}</strong>
                    <span className="micro-chip done">
                      {entry.completedSets}/{entry.totalSets} sets
                    </span>
                  </div>
                  <div className="history-meta">
                    <span>{new Date(entry.timestamp).toLocaleDateString()}</span>
                    <span>
                      {entry.cardioMinutes}m · {entry.stepsCount.toLocaleString()} steps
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
