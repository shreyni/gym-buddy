import { RotateCcw, X } from 'lucide-react';
import { WEEKDAYS, WORKOUT_ASSIGNMENT_OPTIONS } from '../data/workouts';
import {
  DEFAULT_WEEKLY_SCHEDULE,
  type WeekdayKey,
  type WeeklySchedule,
  type WorkoutDayId,
} from '../utils/storage';

interface CustomizeWeekModalProps {
  isOpen: boolean;
  schedule: WeeklySchedule;
  onChangeDay: (day: WeekdayKey, workoutId: WorkoutDayId) => void;
  onResetDefault: () => void;
  onClose: () => void;
}

export function CustomizeWeekModal({
  isOpen,
  schedule,
  onChangeDay,
  onResetDefault,
  onClose,
}: CustomizeWeekModalProps) {
  if (!isOpen) return null;

  const isDefault = WEEKDAYS.every(
    (d) => schedule[d.key] === DEFAULT_WEEKLY_SCHEDULE[d.key]
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-week-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-header">
          <div>
            <p className="section-label" style={{ marginBottom: 2 }}>
              Schedule Customizer
            </p>
            <h2 id="customize-week-title" className="section-title">
              Customize Week
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close customize week drawer"
          >
            <X size={20} />
          </button>
        </div>

        <p className="section-desc" style={{ marginBottom: 14 }}>
          Reassign any weekday to Upper 1, Lower 1, Upper 2, Lower 2, or Rest. Changes save
          automatically.
        </p>

        <div className="customizer-list">
          {WEEKDAYS.map((day) => (
            <label key={day.key} className="customizer-row">
              <span className="customizer-day-label">{day.full}</span>
              <select
                className="customizer-select"
                aria-label={`Workout for ${day.full}`}
                data-testid={`schedule-select-${day.key}`}
                value={schedule[day.key]}
                onChange={(e) => onChangeDay(day.key, e.target.value as WorkoutDayId)}
              >
                {WORKOUT_ASSIGNMENT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onResetDefault}
            disabled={isDefault}
            style={{ opacity: isDefault ? 0.5 : 1 }}
          >
            <RotateCcw size={16} />
            <span>Reset Default</span>
          </button>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
