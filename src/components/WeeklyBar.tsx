import { SlidersHorizontal } from 'lucide-react';
import { WEEKDAYS, WORKOUT_DAYS } from '../data/workouts';
import type { WeekdayKey, WeeklySchedule } from '../utils/storage';

interface WeeklyBarProps {
  schedule: WeeklySchedule;
  selectedDay: WeekdayKey;
  todayKey: WeekdayKey;
  onSelectDay: (day: WeekdayKey) => void;
  onOpenCustomizer: () => void;
}

const SHORT_SPLIT_TAG: Record<string, string> = {
  upper1: 'U1',
  lower1: 'L1',
  upper2: 'U2',
  lower2: 'L2',
  rest: 'Rest',
};

export function WeeklyBar({
  schedule,
  selectedDay,
  todayKey,
  onSelectDay,
  onOpenCustomizer,
}: WeeklyBarProps) {
  return (
    <section className="week-bar-card" aria-label="Weekly schedule">
      <div className="week-bar-header">
        <div>
          <p className="section-label" style={{ marginBottom: 2 }}>
            Weekly Split
          </p>
          <span className="week-bar-subtitle">Tap a day to view or log</span>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-compact"
          onClick={onOpenCustomizer}
          data-testid="customize-week-btn"
        >
          <SlidersHorizontal size={15} />
          <span>Customize Week</span>
        </button>
      </div>

      <div className="week-days-grid" role="tablist" aria-label="Days of the week">
        {WEEKDAYS.map((day) => {
          const workoutId = schedule[day.key];
          const isSelected = day.key === selectedDay;
          const isToday = day.key === todayKey;
          const isRest = WORKOUT_DAYS[workoutId].isRestDay;
          return (
            <button
              key={day.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`day-pill-${day.key}`}
              className={`day-pill ${isSelected ? 'selected' : ''} ${isRest ? 'is-rest' : ''}`}
              onClick={() => onSelectDay(day.key)}
            >
              <span className="day-pill-name">
                {day.short}
                {isToday && <span className="today-dot" aria-label="Today" />}
              </span>
              <span className="day-pill-tag">{SHORT_SPLIT_TAG[workoutId]}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
