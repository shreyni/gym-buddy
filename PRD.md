# Gym Buddy — Ralph Loop PRD

## Project Overview
Build **Gym Buddy**, a mobile-first, dark-mode gym workout web app (Vite + TypeScript) tailored for one-handed use at an apartment gym. It implements a 4-day back-friendly split mapped across a Monday–Sunday weekly schedule, uses **only** `cihataykas/talktofit-3d-exercises` for all exercise visuals (no YouTube form demo links), and stays 100% compatible with listening to YouTube / YouTube Music while working out.

## Global Constraints
- Complete **exactly ONE task per iteration**.
- After finishing a task, verify the build (`npm run build` / typecheck) and test in browser before committing.
- Never delete entries from `progress.txt`; only append timestamped updates.
- **Exercise visuals:** Pull exclusively from `https://github.com/cihataykas/talktofit-3d-exercises`. Do **not** include any YouTube exercise demo links.
- **Keep the bundle lightweight:** Do **not** copy all 680 TalktoFit exercises (~300 MB). Only copy the specific motion, rig, skin, and equipment assets required for the exercises listed below, plus `data/equipment/gym3d-LICENSE.txt`.
- **Audio rule:** The 3D player is silent WebGL. Never auto-play audio, and ensure timers/UI never hijack background YouTube/YouTube Music playback.

---

## Task 1: Project Scaffold & Design System
Initialize the project in this workspace (`Vite + React + TypeScript` or `Vite + Vanilla TS`, matching the clean dark-mode, high-contrast mobile aesthetic of `apartment_gym_tracker.html`).

**Acceptance Criteria:**
- App builds and runs cleanly via `npm run dev` and `npm run build`.
- Mobile-first dark theme (`#0B0F17` / `#141B26` surfaces, high-contrast typography, min 48px touch targets).
- Basic app shell with sticky top bar (app title + active day badge) and bottom navigation or clean tab switcher (`Workout`, `Warm Up`, `Sciatica`, `Music`).
- `localStorage` persistence utility created for saving workout state, logged weights, and custom weekly schedule.

---

## Task 2: Structured Workout Data & Equipment Swaps
Create `src/data/workouts.ts` containing the complete workout dataset below, including apartment-gym swaps for Leg Extension and Hamstring Curl.

**Exact Dataset to Include:**
- **Warm Up (3 Phases):**
  - *Phase 1 — Pulse Raises:* March in place (30s)
  - *Phase 2 — Dynamic Mobility:* Neck circles (10 each side), Arm circles (10 each side), Cat cow (6 reps), Front-back leg swings (10 each leg), Ankle circles (6 each side/leg)
  - *Phase 3 — Activation:* World's greatest stretch (3 each side), Scapular push ups (12 reps)
- **Daily 2 Sets (Every Gym Day — after warm-up or end of session):**
  - Dead Hangs (2 sets; start 5–10s and build up; decompresses spine, improves grip & shoulder mobility)
- **Daily Sciatica Stretches (Every Day, including Rest Days):**
  1. Cat Cow Pose (2 × 10)
  2. Cobra Dynamic (2 × 10)
  3. Prone Scorpion, each leg (2 × 10)
  4. Hip Flexor Stretch (2 × 15)
  5. Sitting Glute Stretch (2 × 30s)
  6. Hamstring Stretch (2 × 15s)
  7. Piriformis Stretch (2 × 15s)
- **Day 1 — Upper Body (Goals: 20 mins Cardio, 10K Steps):**
  1. Machine chest press (3 × 12)
  2. Smith machine incline chest press (3 × 12)
  3. Seated cable row (4 × 12)
  4. Wide grip lat pull down (3 × 12)
  5. Seated DB shoulder press (4 × 12)
  6. Bicep cable curls (4 × 15)
  7. Tricep push down (4 × 15)
  8. Planks (3 × 60s)
  9. Deadbugs (3 × 15)
- **Day 2 — Lower Body (Goals: 20 mins Cardio, 10K Steps):**
  1. Swiss Ball squats (3 × 12)
  2. **Seated Banded / Cable Leg Extension** (4 × 15) — *Swapped from Leg Extension; toggleable alt: Step-Ups / Light DB Bulgarian Split Squats. Cue: Keep neutral spine.*
  3. **Swiss Ball Hamstring Curl / Light DB Romanian Deadlift** (4 × 15) — *Swapped from Hamstring Curl; toggleable alt: Banded / Cable Hamstring Curl. Cue: Hinge at hips with neutral spine.*
  4. Glute bridges DB (3 × 12)
  5. Weighted Calf Raises (3 × 12)
  6. Clamshells (4 × 15)
  7. Side Planks dynamic, each side (3 × 15)
  8. Bird Dog, each side (3 × 15)
- **Day 3 — Upper Body 2 (Goals: 20 mins Cardio, 10K Steps):**
  1. Machine chest press (4 × 12)
  2. Pec Dec Flys (3 × 15)
  3. Seated cable row (4 × 12)
  4. Wide grip lat pull down (3 × 12)
  5. Machine Shoulder Press (4 × 12)
  6. Barbell curl (4 × 15)
  7. Tricep rope push down (4 × 15)
  8. Hanging Knee Raises (3 × 15)
  9. Farmers carry (3 × 20m)
- **Day 4 — Lower Body 2 (Goals: 20 mins Cardio, 10K Steps):**
  1. Swiss Ball squats (3 × 12)
  2. **Seated Banded / Cable Leg Extension** (4 × 15) — *Swapped from Leg Extension; toggleable alt: Step-Ups / Light DB Bulgarian Split Squats.*
  3. **Swiss Ball Hamstring Curl / Light DB Romanian Deadlift** (4 × 15) — *Swapped from Hamstring Curl; toggleable alt: Banded / Cable Hamstring Curl.*
  4. Glute bridges DB (3 × 12)
  5. Weighted Calf Raises (3 × 12)
  6. Clamshells (4 × 15)
  7. Hyperextension (3 × 12)
  8. Bird Dog, each side (3 × 15)

**Acceptance Criteria:**
- Clean TypeScript interfaces for exercises, sets, alternatives, `talktofitId`, and short `formCues` (no YouTube URL fields).
- Every exercise from the list above is present with exact sets and reps/duration.

---

## Task 3: Monday–Sunday Schedule & Day Customizer
Build the 7-day weekly bar (Mon–Sun) that auto-selects today's weekday on load.

**Acceptance Criteria:**
- Default split: Mon (Upper 1), Tue (Lower 1), Wed (Rest / Active Recovery), Thu (Upper 2), Fri (Lower 2), Sat (Rest / Active Recovery), Sun (Rest / Active Recovery).
- Include a "Customize Week" modal/drawer letting me reassign any day (Mon–Sun) to Upper 1, Lower 1, Upper 2, Lower 2, or Rest, persisted in `localStorage`.
- On gym days, display quick-access collapsible cards for **Warm Up** and **Dead Hangs (2 sets)** alongside the main workout.
- On every day (including Rest days), show **Daily Sciatica Stretches** and **10K Steps** tracker.

---

## Task 4: Gym-Ready Workout Execution & Set Logging
Build the interactive exercise card list for executing workouts one-handed at the gym.

**Acceptance Criteria:**
- Each exercise card displays name, target sets × reps/time, spine-safety cue (if any), and an alternative exercise switcher for swapped lower-body moves.
- Individual set rows allow tapping to check off sets, entering weight (lbs) and reps, and auto-filling last session's weight from `localStorage`.
- Daily checklist widgets at the bottom for **20 mins Cardio** (toggle + minutes) and **10K Steps** (toggle + step count), plus a daily completion progress bar.
- "Finish Workout" button saves a timestamped log entry to workout history and resets today's checkboxes on confirmation.

---

## Task 5: Built-In Timers (Rest Timer & Hold Timer)
Add non-intrusive, audio-safe timers for timed movements and rest periods.

**Acceptance Criteria:**
- Any timed exercise (e.g., 60s Planks, 30s March/Glute Stretch, 15s Hamstring/Piriformis Stretch, Dead Hangs) shows a one-tap **Hold Timer** (countdown or stopwatch for Dead Hangs) right on the card.
- Checking off a working set optionally triggers a compact floating **Rest Timer** (presets: 45s, 60s, 90s, 120s; +15s / Skip buttons).
- Timers use visual flash and optional Web Vibration API (`navigator.vibrate`)—**never** play audio that could duck or pause external YouTube Music.

---

## Task 6: TalktoFit 3D Exercise Player Integration
Clone or fetch `https://github.com/cihataykas/talktofit-3d-exercises` into a temporary directory, extract the `web/src/player` (`ExercisePlayer`) module and ONLY the needed exercise assets from `data/`, and integrate it into Gym Buddy as the sole exercise visual system.

**Acceptance Criteria:**
- `three` is installed and `ExercisePlayer` renders smoothly inside an expandable **3D Form Demo** drawer on each exercise card (defaulting to the `male` model and dark theme).
- Map every exercise in `src/data/workouts.ts` to its closest matching ID in `catalog.json` and copy only those motion files, rigs, skins, equipment meshes, and `data/equipment/gym3d-LICENSE.txt` into `public/talktofit/`.
- Drawer includes interactive controls: drag-to-orbit camera, `1x / 0.5x` speed toggle, active muscle highlight toggle, and **Good Form vs. Common Mistake** toggle (`player.compare(...)`).
- Only one WebGL canvas is mounted at a time (unmount when drawer closes) to preserve mobile battery and avoid WebGL context limits.
- If a specific warm-up or stretch has no close match in `catalog.json`, display clean step-by-step **Form Cues** in the drawer (never a YouTube link).

---

## Task 7: YouTube Music Compatibility & Persistent Mini-Player
Add a collapsible YouTube Music / Playlist mini-player strictly for listening to workout songs without breaking external playback.

**Acceptance Criteria:**
- Collapsible bar/drawer where I can paste any YouTube song or playlist URL and save favorite workout playlists to `localStorage`.
- Uses the YouTube IFrame Player API mounted at the root layout level so music keeps playing uninterrupted while switching between Mon–Sun days, Warm Up, and Sciatica tabs.
- Completely opt-in (does not load or auto-play unless I press Play), so if I'm using the native YouTube Music app in the background, Gym Buddy never interrupts it.

---

## Task 8: Final Polish, PWA Support & End-to-End Verification
Polish UX and verify everything works smoothly on mobile viewports.

**Acceptance Criteria:**
- Add PWA `manifest.json` and mobile viewport meta tags so I can "Add to Home Screen" on my iPhone.
- Run `npm run build` with zero TypeScript or bundler errors.
- Verify in a mobile-sized browser viewport (390×844): switching days, checking off sets, running a timer, opening a 3D TalktoFit demo, toggling a swapped lower-body exercise, and refreshing to confirm `localStorage` persistence.
- Append `ALL_TASKS_COMPLETE` to `progress.txt`.
