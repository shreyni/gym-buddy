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
        <div className="modal-header" style={{ marginBottom: 12 }}>
          <h2 id="customize-week-title" className="section-title">
            Weekly Split
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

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
            style={{ opacity: isDefault ? 0.45 : 1 }}
          >
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
