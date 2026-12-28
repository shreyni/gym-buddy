import { ArrowLeftRight, Box, Check, ShieldAlert, X } from 'lucide-react';
import type { ExerciseItem } from '../data/workouts';
import type { SetLogEntry } from '../utils/storage';
import { FormDemoDrawer } from './FormDemoDrawer';
import { HoldTimer } from './HoldTimer';

interface ExerciseCardProps {
  index: number;
  exercise: ExerciseItem;
  sets: SetLogEntry[];
  lastWeights?: string[];
  isUsingAlternative: boolean;
  isDemoOpen: boolean;
  onToggleDemo: () => void;
  onToggleAlternative: () => void;
  onToggleSet: (setIndex: number) => void;
  onUpdateSetField: (setIndex: number, field: 'weight' | 'reps', value: string) => void;
}

export function ExerciseCard({
  index,
  exercise,
  sets,
  lastWeights,
  isUsingAlternative,
  isDemoOpen,
  onToggleDemo,
  onToggleAlternative,
  onToggleSet,
  onUpdateSetField,
}: ExerciseCardProps) {
  const activeName =
    isUsingAlternative && exercise.alternative ? exercise.alternative.name : exercise.name;
  const activeSpineCue =
    isUsingAlternative && exercise.alternative?.spineCue
      ? exercise.alternative.spineCue
      : exercise.spineCue;
  const activeTalktofitId =
    isUsingAlternative && exercise.alternative
      ? exercise.alternative.talktofitId
      : exercise.talktofitId;
  const activeFormCues =
    isUsingAlternative && exercise.alternative
      ? exercise.alternative.formCues
      : exercise.formCues;

  const completedCount = sets.filter((s) => s.completed).length;
  const allDone = completedCount === exercise.sets && exercise.sets > 0;

  return (
    <article
      className={`exercise-card ${allDone ? 'all-done' : ''}`}
      data-testid={`exercise-card-${exercise.id}`}
    >
      {/* Clean 1-row Header: Name + 3D Button */}
      <div className="exercise-card-top">
        <div className="exercise-title-col">
          <div className="exercise-name-line">
            <span className="exercise-num">{index + 1}</span>
            <h3 className="exercise-name" data-testid={`exercise-name-${exercise.id}`}>
              {activeName}
            </h3>
          </div>
          <div className="exercise-sub-chips">
            <span className={`micro-chip ${allDone ? 'done' : ''}`}>
              {completedCount}/{exercise.sets} · {exercise.targetReps}
            </span>
            {exercise.alternative && (
              <button
                type="button"
                className="micro-chip swap-chip"
                onClick={onToggleAlternative}
                data-testid={`swap-toggle-${exercise.id}`}
                title="Switch alternative exercise"
              >
                <ArrowLeftRight size={11} />
                <span>{isUsingAlternative ? 'Primary' : 'Swap'}</span>
              </button>
            )}
          </div>
        </div>

        <button
          type="button"
          className={`demo-3d-btn ${isDemoOpen ? 'open' : ''}`}
          onClick={onToggleDemo}
          aria-expanded={isDemoOpen}
          data-testid={`demo-toggle-${exercise.id}`}
          aria-label={isDemoOpen ? `Close 3D demo for ${activeName}` : `Open 3D demo for ${activeName}`}
        >
          {isDemoOpen ? <X size={16} /> : <Box size={16} />}
          <span>{isDemoOpen ? 'Close' : activeTalktofitId ? '3D' : 'Tips'}</span>
        </button>
      </div>

      {/* Ultra-compact Spine Cue (only when present, single line) */}
      {activeSpineCue && !isDemoOpen && (
        <div className="spine-cue-inline">
          <ShieldAlert size={13} />
          <span>{activeSpineCue}</span>
        </div>
      )}

      {/* Expandable 3D Stage */}
      {isDemoOpen && (
        <FormDemoDrawer
          exerciseName={activeName}
          talktofitId={activeTalktofitId}
          formCues={activeFormCues}
          spineCue={activeSpineCue}
        />
      )}

      {/* Inline Hold Timer if timed */}
      {exercise.timer && <HoldTimer spec={exercise.timer} testIdPrefix={exercise.id} />}

      {/* Minimalist Set Rows */}
      <div className="sets-list">
        {sets.map((setEntry, setIdx) => {
          const prevWeight = lastWeights?.[setIdx] || lastWeights?.[0] || '';
          return (
            <div
              key={setIdx}
              className={`set-row ${exercise.tracksWeight ? 'has-weight' : ''} ${
                setEntry.completed ? 'completed' : ''
              }`}
            >
              <span className="set-idx">{setIdx + 1}</span>

              {exercise.tracksWeight && (
                <label className="set-field">
                  <input
                    type="text"
                    inputMode="decimal"
                    className="set-input"
                    aria-label={`${activeName} set ${setIdx + 1} weight in lbs`}
                    data-testid={`set-weight-${exercise.id}-${setIdx}`}
                    placeholder={prevWeight || '—'}
                    value={setEntry.weight}
                    onChange={(e) => onUpdateSetField(setIdx, 'weight', e.target.value)}
                  />
                  <span className="set-unit">lb</span>
                </label>
              )}

              <label className="set-field">
                <input
                  type="text"
                  inputMode="text"
                  className="set-input"
                  aria-label={`${activeName} set ${setIdx + 1} reps`}
                  data-testid={`set-reps-${exercise.id}-${setIdx}`}
                  placeholder={exercise.defaultRepsValue}
                  value={setEntry.reps}
                  onChange={(e) => onUpdateSetField(setIdx, 'reps', e.target.value)}
                />
                <span className="set-unit">{exercise.timer ? '' : 'rep'}</span>
              </label>

              <button
                type="button"
                className={`set-check-btn ${setEntry.completed ? 'checked' : ''}`}
                aria-label={`Set ${setIdx + 1} ${setEntry.completed ? 'done' : 'mark done'}`}
                aria-pressed={setEntry.completed}
                data-testid={`set-check-${exercise.id}-${setIdx}`}
                onClick={() => onToggleSet(setIdx)}
              >
                <Check size={19} strokeWidth={2.8} />
              </button>
            </div>
          );
        })}
      </div>
    </article>
  );
}
