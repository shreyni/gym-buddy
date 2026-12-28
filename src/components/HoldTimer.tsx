import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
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
    // Vibration API unavailable or blocked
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
        if (spec.mode === 'stopwatch') {
          return prev + 1;
        }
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
      className={`hold-timer-bar ${running ? 'running' : ''} ${finished ? 'timer-flash' : ''}`}
      data-testid={`hold-timer-${testIdPrefix}`}
    >
      <div className="hold-timer-left">
        <Timer size={16} className="hold-timer-icon" />
        <div>
          <div className="hold-timer-label">
            {finished ? 'Hold Complete!' : spec.label}
          </div>
          <div className="hold-timer-clock" data-testid={`hold-timer-clock-${testIdPrefix}`}>
            {formatClock(seconds)}
          </div>
        </div>
      </div>

      <div className="hold-timer-actions">
        <button
          type="button"
          className={`btn btn-compact ${running ? 'btn-secondary' : 'btn-primary'}`}
          onClick={handleToggle}
          data-testid={`hold-timer-toggle-${testIdPrefix}`}
          aria-label={running ? `Pause ${spec.label}` : `Start ${spec.label}`}
        >
          {running ? <Pause size={15} /> : <Play size={15} />}
          <span>{running ? 'Pause' : finished ? 'Again' : 'Start'}</span>
        </button>
        <button
          type="button"
          className="icon-btn"
          style={{ width: 40, height: 40 }}
          onClick={handleReset}
          data-testid={`hold-timer-reset-${testIdPrefix}`}
          aria-label={`Reset ${spec.label}`}
        >
          <RotateCcw size={15} />
        </button>
      </div>
    </div>
  );
}
