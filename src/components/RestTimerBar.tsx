import { useEffect, useState } from 'react';
import { FastForward, Pause, Play, Plus, Timer, X } from 'lucide-react';

const REST_PRESETS = [45, 60, 90, 120] as const;

interface RestTimerBarProps {
  /** Monotonic trigger ID; whenever it increments, starts/restarts countdown with defaultSeconds */
  triggerKey: number;
  defaultSeconds: number;
  autoRestTimer: boolean;
  onToggleAutoRest: () => void;
  onSelectDefaultSeconds: (sec: number) => void;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function triggerSilentVibrate(): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([220, 100, 220]);
    }
  } catch {
    // Ignore when unavailable
  }
}

export function RestTimerBar({
  triggerKey,
  defaultSeconds,
  autoRestTimer,
  onToggleAutoRest,
  onSelectDefaultSeconds,
}: RestTimerBarProps) {
  const [visible, setVisible] = useState(false);
  const [remaining, setRemaining] = useState(defaultSeconds);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (triggerKey === 0) return;
    setVisible(true);
    setRemaining(defaultSeconds);
    setFinished(false);
    setRunning(true);
  }, [triggerKey, defaultSeconds]);

  useEffect(() => {
    if (!running || !visible) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          triggerSilentVibrate();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, visible]);

  if (!visible) return null;

  const handlePreset = (sec: number) => {
    onSelectDefaultSeconds(sec);
    setRemaining(sec);
    setFinished(false);
    setRunning(true);
  };

  const handleAdd15 = () => {
    setRemaining((prev) => prev + 15);
    setFinished(false);
    setRunning(true);
  };

  const handleSkip = () => {
    setRunning(false);
    setFinished(false);
    setVisible(false);
  };

  return (
    <aside
      className={`rest-timer-floating ${finished ? 'timer-flash' : ''}`}
      aria-live="polite"
      data-testid="rest-timer-bar"
    >
      <div className="rest-timer-top">
        <div className="rest-timer-status">
          <Timer size={18} style={{ color: finished ? 'var(--accent-success)' : 'var(--accent-primary)' }} />
          <div>
            <div className="rest-timer-title">
              {finished ? 'Rest Complete — Next Set!' : 'Rest Timer (Silent)'}
            </div>
            <div className="rest-timer-clock" data-testid="rest-timer-clock">
              {formatClock(remaining)}
            </div>
          </div>
        </div>

        <div className="rest-timer-controls">
          <button
            type="button"
            className="btn btn-secondary btn-compact"
            onClick={() => setRunning((r) => !r)}
            aria-label={running ? 'Pause rest timer' : 'Resume rest timer'}
            data-testid="rest-timer-pause"
          >
            {running ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-compact"
            onClick={handleAdd15}
            data-testid="rest-timer-add15"
          >
            <Plus size={14} />
            <span>15s</span>
          </button>
          <button
            type="button"
            className="btn btn-danger-soft btn-compact"
            onClick={handleSkip}
            data-testid="rest-timer-skip"
          >
            {finished ? <X size={14} /> : <FastForward size={14} />}
            <span>{finished ? 'Close' : 'Skip'}</span>
          </button>
        </div>
      </div>

      <div className="rest-presets-row">
        {REST_PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            className={`preset-chip ${defaultSeconds === preset ? 'active' : ''}`}
            data-testid={`rest-preset-${preset}`}
            onClick={() => handlePreset(preset)}
          >
            {preset}s
          </button>
        ))}
        <button
          type="button"
          className={`preset-chip ${autoRestTimer ? 'active' : ''}`}
          data-testid="auto-rest-toggle"
          onClick={onToggleAutoRest}
          title="Auto-start rest timer when checking off sets"
        >
          Auto {autoRestTimer ? 'ON' : 'OFF'}
        </button>
      </div>
    </aside>
  );
}
