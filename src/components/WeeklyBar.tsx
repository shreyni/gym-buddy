import { WEEKDAYS, WORKOUT_DAYS } from '../data/workouts';
import type { WeekdayKey, WeeklySchedule } from '../utils/storage';

interface WeeklyBarProps {
  schedule: WeeklySchedule;
  selectedDay: WeekdayKey;
  todayKey: WeekdayKey;
  onSelectDay: (day: WeekdayKey) => void;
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
}: WeeklyBarProps) {
  return (
    <div className="week-days-grid" role="tablist" aria-label="Weekly schedule">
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
  );
}
