import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { TimerSpec } from '../data/workouts';

interface HoldTimerProps {
  spec: TimerSpec;
  testIdPrefix: string;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function triggerSilentAlert(): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([180, 90, 180]);
    }
  } catch {
    // Ignore when unavailable
  }
}

export function HoldTimer({ spec, testIdPrefix }: HoldTimerProps) {
  const initialSeconds = spec.mode === 'countdown' ? spec.seconds ?? 30 : 0;
  const [seconds, setSeconds] = useState<number>(initialSeconds);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = window.setInterval(() => {
      setSeconds((prev) => {
        if (spec.mode === 'stopwatch') return prev + 1;
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          triggerSilentAlert();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [running, spec.mode]);

  const handleToggle = () => {
    if (finished) {
      setSeconds(initialSeconds);
      setFinished(false);
      setRunning(true);
      return;
    }
    setRunning((r) => !r);
  };

  const handleReset = () => {
    setRunning(false);
    setFinished(false);
    setSeconds(initialSeconds);
  };

  return (
    <div
      className={`hold-timer-pill ${running ? 'running' : ''} ${finished ? 'timer-flash' : ''}`}
      data-testid={`hold-timer-${testIdPrefix}`}
    >
      <button
        type="button"
        className="hold-timer-main-btn"
        onClick={handleToggle}
        data-testid={`hold-timer-toggle-${testIdPrefix}`}
        aria-label={running ? `Pause ${spec.label}` : `Start ${spec.label}`}
      >
        <span className="hold-timer-play-dot">
          {running ? <Pause size={13} /> : <Play size={13} />}
        </span>
        <span className="hold-timer-clock" data-testid={`hold-timer-clock-${testIdPrefix}`}>
          {formatClock(seconds)}
        </span>
        <span className="hold-timer-tag">
          {finished ? 'Done' : spec.mode === 'stopwatch' ? 'Hang' : 'Hold'}
        </span>
      </button>

      {(running || seconds !== initialSeconds) && (
        <button
          type="button"
          className="hold-timer-reset-btn"
          onClick={handleReset}
          data-testid={`hold-timer-reset-${testIdPrefix}`}
          aria-label={`Reset ${spec.label}`}
        >
          <RotateCcw size={13} />
        </button>
      )}
    </div>
  );
}
