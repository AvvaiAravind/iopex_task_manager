# Full-Stack Task Manager

A lightweight, functional Full-Stack Task Manager application built as a technical assessment.

## Project Structure (Monorepo)
This project is structured as a monorepo containing both the frontend and backend in their respective directories. You must navigate into these specific directories before executing any commands.
- `/backend`: Node.js & Express REST API using file-based persistence (`tasks.json`).
- `/frontend`: React UI (Vite) for managing tasks.

## Prerequisites
Before you begin, ensure you have the following installed on your machine:
- **Node.js** (v18+ recommended)
- **pnpm** or **npm** (The project uses pnpm workspaces, so `pnpm` is recommended, though standard `npm run` commands work inside each directory).

---

## Getting Started

### 1. Start the Backend Server

The backend runs on port `3000` by default. It uses a local `tasks.json` file for data persistence.

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
pnpm install

# Start the development server
pnpm run dev
```

### 2. Start the Frontend Development Environment

The frontend connects to the backend API.

```bash
# Open a NEW terminal window and navigate to the frontend directory
cd frontend

# Install dependencies
pnpm install

# Start the frontend development server
pnpm run dev
```

Once the frontend server starts, it will provide a local URL (usually `http://localhost:5173`). Open that link in your browser to view the application.

---

## Features
- **Backend API**: 
  - `GET /api/tasks` - Retrieves all tasks.
  - `POST /api/tasks` - Creates a new task and safely persists it locally.
- **Frontend UI**:
  - Automatically fetches tasks on page load.
  - Adds new tasks instantly to the UI without requiring a manual page refresh.

## Note on Environment Variables
> **Note**: For the purposes of this technical assessment, the `.env` files for both the frontend and backend have been intentionally tracked and committed to version control. This ensures a seamless, zero-configuration startup experience for the reviewer without needing to manually copy `.env.example` files.
