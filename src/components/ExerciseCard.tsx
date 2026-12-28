import { ArrowLeftRight, Box, Check, ChevronUp, ShieldAlert } from 'lucide-react';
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
      <div className="exercise-card-top">
        <div className="exercise-title-col">
          <div className="exercise-meta-row">
            <span className="exercise-index">#{index + 1}</span>
            <span className={`pill-badge ${allDone ? 'success' : 'info'}`}>
              {exercise.sets} × {exercise.targetReps}
            </span>
            {exercise.swappedFrom && (
              <span className="pill-badge warning">Swapped: {exercise.swappedFrom}</span>
            )}
          </div>
          <h3 className="exercise-name" data-testid={`exercise-name-${exercise.id}`}>
            {activeName}
          </h3>
        </div>
        <span className={`set-progress-chip ${allDone ? 'done' : ''}`}>
          {completedCount}/{exercise.sets}
        </span>
      </div>

      {exercise.alternative && (
        <div className="swap-banner">
          <div className="swap-banner-text">
            {isUsingAlternative ? (
              <span>
                Using alt swap · Primary: <strong>{exercise.name}</strong>
              </span>
            ) : (
              <span>
                Alt available: <strong>{exercise.alternative.name}</strong>
              </span>
            )}
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-compact swap-btn"
            onClick={onToggleAlternative}
            data-testid={`swap-toggle-${exercise.id}`}
          >
            <ArrowLeftRight size={14} />
            <span>{isUsingAlternative ? 'Use Primary' : 'Swap Move'}</span>
          </button>
        </div>
      )}

      {activeSpineCue && (
        <div className="spine-cue-box" role="note">
          <ShieldAlert size={15} className="spine-cue-icon" />
          <span>{activeSpineCue}</span>
        </div>
      )}

      <div className="demo-trigger-row">
        <button
          type="button"
          className={`btn btn-compact ${isDemoOpen ? 'btn-primary' : 'btn-secondary'}`}
          style={{ width: '100%' }}
          onClick={onToggleDemo}
          aria-expanded={isDemoOpen}
          data-testid={`demo-toggle-${exercise.id}`}
        >
          {isDemoOpen ? <ChevronUp size={15} /> : <Box size={15} />}
          <span>
            {isDemoOpen
              ? 'Hide 3D Form Demo'
              : activeTalktofitId
                ? '3D Form Demo'
                : 'Form Cues'}
          </span>
        </button>
      </div>

      {isDemoOpen && (
        <FormDemoDrawer
          exerciseName={activeName}
          talktofitId={activeTalktofitId}
          formCues={activeFormCues}
          spineCue={activeSpineCue}
        />
      )}

      {exercise.timer && <HoldTimer spec={exercise.timer} testIdPrefix={exercise.id} />}

      <div className="sets-table">
        <div className={`sets-header-row ${exercise.tracksWeight ? 'has-weight' : ''}`}>
          <span>Set</span>
          {exercise.tracksWeight && <span>Weight (lbs)</span>}
          <span>{exercise.timer ? 'Time / Reps' : 'Reps'}</span>
          <span style={{ textAlign: 'right' }}>Done</span>
        </div>

        {sets.map((setEntry, setIdx) => {
          const prevWeight = lastWeights?.[setIdx] || lastWeights?.[0] || '';
          return (
            <div
              key={setIdx}
              className={`set-row ${exercise.tracksWeight ? 'has-weight' : ''} ${
                setEntry.completed ? 'completed' : ''
              }`}
            >
              <span className="set-number-badge">{setIdx + 1}</span>

              {exercise.tracksWeight && (
                <div className="set-input-wrap">
                  <input
                    type="text"
                    inputMode="decimal"
                    className="set-input"
                    aria-label={`${activeName} set ${setIdx + 1} weight in lbs`}
                    data-testid={`set-weight-${exercise.id}-${setIdx}`}
                    placeholder={prevWeight ? `${prevWeight}` : 'lbs'}
                    value={setEntry.weight}
                    onChange={(e) => onUpdateSetField(setIdx, 'weight', e.target.value)}
                  />
                </div>
              )}

              <div className="set-input-wrap">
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
              </div>

              <button
                type="button"
                className={`set-check-btn ${setEntry.completed ? 'checked' : ''}`}
                aria-label={`Mark ${activeName} set ${setIdx + 1} ${
                  setEntry.completed ? 'incomplete' : 'complete'
                }`}
                aria-pressed={setEntry.completed}
                data-testid={`set-check-${exercise.id}-${setIdx}`}
                onClick={() => onToggleSet(setIdx)}
              >
                <Check size={20} strokeWidth={2.8} />
              </button>
            </div>
          );
        })}
      </div>
    </article>
  );
}
