# TaskFlow Anime

TaskFlow Anime is an anime-inspired productivity dashboard that turns tasks into quests. The project combines a React + Vite frontend with a Flask backend, SQLite task persistence, and an XP-based reward system visualized through a 3D Goku model.

## Features

- Quest-style task management with add, complete, and delete actions
- Priority-based XP calculation:
  - `High` = 50 XP
  - `Medium` = 25 XP
  - `Low` = 10 XP
- Real-time task analytics and AI-style feedback messages
- Animated 3D `Goku` stage powered by `@react-three/fiber` and `@react-three/drei`
- XP tracking with SSJ transformation unlocked after 100 XP
- SQLite database persistence via Flask backend

## Project Structure

- `backend/`
  - `app.py` — Flask app entrypoint
  - `database/db.py` — SQLite connection and schema setup
  - `routes/` — API endpoints for tasks, analytics, and AI feedback
  - `services/xp_service.py` — XP calculation logic

- `frontend/`
  - `src/` — React app source code
  - `src/pages/Dashboard.jsx` — main dashboard layout
  - `src/components/` — task log, quest panel, 3D stage, and UI components
  - `src/services/api.js` — API client configured for the backend
  - `public/models/` — 3D asset files for the Goku models

## Requirements

- Node.js 18+ / npm
- Python 3.10+ (or compatible)

## Setup

### Backend

1. Create and activate a Python virtual environment (recommended):
   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   ```
2. Install required packages:
   ```bash
   pip install Flask Flask-Cors
   ```
3. Start the backend server:
   ```bash
   python backend/app.py
   ```

The backend listens on `http://127.0.0.1:5000` by default.

### Frontend

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

Open the app in your browser using the Vite output URL (commonly `http://localhost:5173`).

## Usage

- Add a new quest using the task form.
- Choose a priority level and optional XP value.
- Complete quests to earn XP and unlock the SSJ Goku stage after 100 total XP.
- View analytics and AI feedback through the backend endpoints.

## Notes

- The frontend API client is configured to use `http://127.0.0.1:5000`.
- The SQLite file is created automatically under `backend/database/taskflow.db`.
- The app currently uses local 3D model files in `frontend/public/models/`.

## Optional Improvements

- Add a dedicated `.env` file to configure API URLs.
- Support deadline tracking and failed quest logic on the backend.
- Add authentication or multi-user support.
