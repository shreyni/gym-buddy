import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Gauge,
  Move3d,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { TALKTOFIT_CATALOG, type TalktoFitMistake } from '../data/talktofitCatalog';
import { ExercisePlayer } from '../talktofit';

interface FormDemoDrawerProps {
  exerciseName: string;
  talktofitId?: string;
  formCues: string[];
  spineCue?: string;
}

export function FormDemoDrawer({
  exerciseName,
  talktofitId,
  formCues,
  spineCue,
}: FormDemoDrawerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerRef = useRef<ExercisePlayer | null>(null);

  const meta = talktofitId ? TALKTOFIT_CATALOG[talktofitId] : undefined;
  const mistakes: TalktoFitMistake[] = meta?.mistakes ?? [];

  const [loading, setLoading] = useState(Boolean(meta));
  const [loadError, setLoadError] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const [slowMo, setSlowMo] = useState(false);
  const [musclesOn, setMusclesOn] = useState(true);
  const [showMistake, setShowMistake] = useState(false);
  const [mistakeIndex, setMistakeIndex] = useState(0);

  // Mount single ExercisePlayer WebGL instance when drawer mounts and dispose cleanly on unmount
  useEffect(() => {
    if (!meta || !canvasRef.current) return;
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    setPlaying(true);
    setSlowMo(false);
    setMusclesOn(true);
    setShowMistake(false);
    setMistakeIndex(0);

    let player: ExercisePlayer | null = null;
    try {
      player = new ExercisePlayer(canvasRef.current, {
        data: `${import.meta.env.BASE_URL}talktofit`,
        accent: 0x38bdf8,
        background: 0x0b0f17,
      });
      playerRef.current = player;

      const opacity = meta.muscles.map((m) => m.share);
      player
        .load(meta.id, 'male', opacity)
        .then((ok) => {
          if (cancelled) return;
          if (!ok) {
            setLoadError('Could not load 3D clip.');
          }
          setLoading(false);
        })
        .catch((err) => {
          if (cancelled) return;
          setLoadError(err instanceof Error ? err.message : '3D viewer unavailable.');
          setLoading(false);
        });
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'WebGL context unavailable.');
      setLoading(false);
    }

    return () => {
      cancelled = true;
      playerRef.current = null;
      if (player) {
        try {
          player.dispose();
        } catch {
          // Safe cleanup
        }
      }
    };
  }, [meta]);

  // Sync speed toggle (1x / 0.5x)
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    player.speed = slowMo ? 0.5 : 1;
  }, [slowMo]);

  // Sync play/pause
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    if (playing) player.play();
    else player.pause();
  }, [playing]);

  // Sync active muscle highlight toggle
  useEffect(() => {
    const player = playerRef.current;
    if (!player || showMistake) return;
    player.select(musclesOn ? 0 : -1);
  }, [musclesOn, showMistake]);

  // Sync Good Form vs Common Mistake comparison
  useEffect(() => {
    const player = playerRef.current;
    if (!player || loading) return;
    if (showMistake && mistakes[mistakeIndex]) {
      const m = mistakes[mistakeIndex];
      player.compare({ id: m.id, region: m.region }, true);
    } else {
      player.compare(null, false);
      player.select(musclesOn ? 0 : -1);
    }
  }, [showMistake, mistakeIndex, loading, mistakes, musclesOn]);

  const activeMistake = mistakes[mistakeIndex];

  return (
    <div className="form-demo-drawer" data-testid="form-demo-drawer">
      {meta ? (
        <>
          <div className="viewer-stage">
            <canvas
              ref={canvasRef}
              className="viewer-canvas"
              data-testid="talktofit-canvas"
              aria-label={`3D form demonstration for ${exerciseName}`}
            />
            <div className="viewer-orbit-hint">
              <Move3d size={13} />
              <span>Drag to orbit · Silent 3D</span>
            </div>
            {showMistake && activeMistake ? (
              <div className="viewer-mode-badge mistake" data-testid="demo-mode-badge">
                <AlertTriangle size={13} />
                <span>Common Mistake: {activeMistake.label}</span>
              </div>
            ) : (
              <div className="viewer-mode-badge good" data-testid="demo-mode-badge">
                <CheckCircle2 size={13} />
                <span>Good Form</span>
              </div>
            )}
            {loading && (
              <div className="viewer-overlay-state">Loading 3D form demo…</div>
            )}
            {loadError && !loading && (
              <div className="viewer-overlay-state error">{loadError}</div>
            )}
          </div>

          <div className="viewer-controls-grid">
            <button
              type="button"
              className={`btn btn-compact ${playing ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => setPlaying((p) => !p)}
              data-testid="demo-play-toggle"
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              className={`btn btn-compact ${slowMo ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSlowMo((s) => !s)}
              data-testid="demo-speed-toggle"
            >
              <Gauge size={14} />
              <span>{slowMo ? '0.5x Slow' : '1x Speed'}</span>
            </button>

            <button
              type="button"
              className={`btn btn-compact ${musclesOn && !showMistake ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => {
                if (showMistake) setShowMistake(false);
                setMusclesOn((m) => !m);
              }}
              data-testid="demo-muscles-toggle"
            >
              <Eye size={14} />
              <span>Muscles: {musclesOn ? 'ON' : 'OFF'}</span>
            </button>

            {mistakes.length > 0 && (
              <button
                type="button"
                className={`btn btn-compact ${showMistake ? 'btn-danger-soft' : 'btn-secondary'}`}
                onClick={() => setShowMistake((m) => !m)}
                data-testid="demo-mistake-toggle"
              >
                <AlertTriangle size={14} />
                <span>{showMistake ? 'Show Good' : 'vs Mistake'}</span>
              </button>
            )}
          </div>

          {showMistake && mistakes.length > 1 && (
            <div className="mistake-chips-row">
              {mistakes.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  className={`preset-chip ${idx === mistakeIndex ? 'active' : ''}`}
                  onClick={() => setMistakeIndex(idx)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}

          {meta.muscles.length > 0 && (
            <div className="muscle-chips-row">
              {meta.muscles.map((m) => (
                <span key={m.name} className="pill-badge info">
                  {m.name} ({Math.round(m.share * 100)}%)
                </span>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="cues-only-banner" data-testid="form-cues-fallback">
          <Sparkles size={15} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
          <span>Step-by-step Form Cues for {exerciseName}</span>
        </div>
      )}

      {spineCue && (
        <div className="drawer-spine-note">
          <strong>Spine safety:</strong> {spineCue}
        </div>
      )}

      <ol className="form-cues-list">
        {formCues.map((cue, i) => (
          <li key={i}>{cue}</li>
        ))}
      </ol>
    </div>
  );
}
