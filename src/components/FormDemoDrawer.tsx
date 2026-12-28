import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Eye,
  Gauge,
  Move3d,
  Pause,
  Play,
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
  const [tipsOpen, setTipsOpen] = useState(false);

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
        background: 0x0d1320,
      });
      playerRef.current = player;

      const opacity = meta.muscles.map((m) => m.share);
      player
        .load(meta.id, 'male', opacity)
        .then((ok) => {
          if (cancelled) return;
          if (!ok) setLoadError('3D clip unavailable');
          setLoading(false);
        })
        .catch((err) => {
          if (cancelled) return;
          setLoadError(err instanceof Error ? err.message : '3D unavailable');
          setLoading(false);
        });
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'WebGL unavailable');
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

  useEffect(() => {
    if (playerRef.current) playerRef.current.speed = slowMo ? 0.5 : 1;
  }, [slowMo]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    if (playing) player.play();
    else player.pause();
  }, [playing]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player || showMistake) return;
    player.select(musclesOn ? 0 : -1);
  }, [musclesOn, showMistake]);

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
              aria-label={`3D demo: ${exerciseName}`}
            />

            {/* Top Segmented Form Switch (Good vs Mistake) */}
            <div className="viewer-top-bar">
              {mistakes.length > 0 ? (
                <div className="viewer-segmented" role="group" aria-label="Form mode">
                  <button
                    type="button"
                    className={`seg-btn ${!showMistake ? 'active-good' : ''}`}
                    onClick={() => setShowMistake(false)}
                  >
                    <CheckCircle2 size={13} />
                    <span>Good</span>
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${showMistake ? 'active-bad' : ''}`}
                    onClick={() => setShowMistake(true)}
                    data-testid="demo-mistake-toggle"
                  >
                    <AlertTriangle size={13} />
                    <span>Mistake</span>
                  </button>
                </div>
              ) : (
                <span className="viewer-pill good">
                  <CheckCircle2 size={12} />
                  <span>Good Form</span>
                </span>
              )}

              <span className="viewer-orbit-pill">
                <Move3d size={12} />
                <span>360°</span>
              </span>
            </div>

            {showMistake && activeMistake && (
              <div className="viewer-mistake-caption" data-testid="demo-mode-badge">
                {activeMistake.label}
              </div>
            )}
            {!showMistake && (
              <span className="sr-only" data-testid="demo-mode-badge">
                Good Form
              </span>
            )}

            {/* Floating Bottom Controls */}
            <div className="viewer-floating-controls">
              <button
                type="button"
                className={`viewer-ctrl-btn ${!playing ? 'active' : ''}`}
                onClick={() => setPlaying((p) => !p)}
                data-testid="demo-play-toggle"
                aria-label={playing ? 'Pause 3D' : 'Play 3D'}
              >
                {playing ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                type="button"
                className={`viewer-ctrl-btn ${slowMo ? 'active' : ''}`}
                onClick={() => setSlowMo((s) => !s)}
                data-testid="demo-speed-toggle"
              >
                <Gauge size={13} />
                <span>{slowMo ? '0.5x' : '1x'}</span>
              </button>
              <button
                type="button"
                className={`viewer-ctrl-btn ${musclesOn && !showMistake ? 'active' : ''}`}
                onClick={() => {
                  if (showMistake) setShowMistake(false);
                  setMusclesOn((m) => !m);
                }}
                data-testid="demo-muscles-toggle"
              >
                <Eye size={13} />
                <span>Muscles</span>
              </button>
            </div>

            {loading && <div className="viewer-overlay-state">Loading 3D…</div>}
            {loadError && !loading && (
              <div className="viewer-overlay-state error">{loadError}</div>
            )}
          </div>

          {showMistake && mistakes.length > 1 && (
            <div className="mistake-chips-row">
              {mistakes.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  className={`mini-chip ${idx === mistakeIndex ? 'active' : ''}`}
                  onClick={() => setMistakeIndex(idx)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}

          {/* Compact muscle tags + optional collapsible Tips */}
          <div className="viewer-footer-row">
            <div className="muscle-chips-row">
              {meta.muscles.slice(0, 3).map((m) => (
                <span key={m.name} className="muscle-tag">
                  {m.name}
                </span>
              ))}
            </div>
            <button
              type="button"
              className={`tips-toggle-btn ${tipsOpen ? 'open' : ''}`}
              aria-expanded={tipsOpen}
              onClick={() => setTipsOpen((v) => !v)}
              data-testid="demo-tips-toggle"
            >
              <span>Tips</span>
              <ChevronDown size={15} className={`chevron-icon ${tipsOpen ? 'rotated' : ''}`} />
            </button>
          </div>

          {tipsOpen && (
            <ul className="compact-cues-list">
              {spineCue && <li className="cue-highlight">{spineCue}</li>}
              {formCues.map((cue, i) => (
                <li key={i}>{cue}</li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <div className="cues-only-box" data-testid="form-cues-fallback">
          {spineCue && <div className="cue-highlight-pill">{spineCue}</div>}
          <ul className="compact-cues-list">
            {formCues.map((cue, i) => (
              <li key={i}>{cue}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
