# Experiment 12: Student Management System Using MERN, Docker and Render *(Value Added)*

- **Course Outcome:** CO5 (KL: K6)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Build a full-stack Student Management System using React (Vite), Express.js, and MongoDB (Mongoose), containerize both backend and frontend using Docker, and prepare deployment configuration for Render.

## Project Structure
```text
Experiment-12-MERN-Student-System/
|-- backend/
|   |-- models/Student.js
|   |-- .dockerignore
|   |-- .env.example
|   |-- Dockerfile
|   |-- package.json
|   |-- package-lock.json
|   `-- server.js
|-- frontend/
|   |-- src/
|   |   |-- services/studentService.js
|   |   |-- App.css
|   |   |-- App.jsx
|   |   `-- main.jsx
|   |-- .dockerignore
|   |-- .env.example
|   |-- Dockerfile
|   |-- index.html
|   |-- package.json
|   |-- package-lock.json
|   `-- vite.config.js
|-- docker-compose.yml
|-- render.yaml
`-- README.md
```

## API Endpoints
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/health` | Health check (`{ "status": "ok" }`) | `200 OK` |
| `GET` | `/api/students` | Retrieve all students | `200 OK` |
| `POST` | `/api/students` | Add a new student | `201 Created` |
| `PUT` | `/api/students/:id` | Update a student | `200 OK` |
| `DELETE` | `/api/students/:id` | Delete a student | `200 OK` |

## Run Locally
### 1. Backend
```bash
cd Experiment-12-MERN-Student-System/backend
cp .env.example .env
npm install
npm start
```
*(Backend runs on `http://localhost:5000`)*

### 2. Frontend
```bash
cd Experiment-12-MERN-Student-System/frontend
cp .env.example .env
npm install
npm run dev
```
*(Frontend runs on `http://localhost:5173`)*

## Run with Docker Compose
```bash
cd Experiment-12-MERN-Student-System
docker compose up --build -d
```

## Deploy on Render
A `render.yaml` Blueprint is included:
1. Create a free MongoDB Atlas cluster and copy its `MONGODB_URI`.
2. In Render, create a **Web Service** for `backend/` (or import the Blueprint):
   - Set `MONGODB_URI`, `CLIENT_ORIGIN` (frontend Render URL), and `PORT`.
3. Create a **Static Site** for `frontend/`:
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
   - Set `VITE_API_BASE_URL` to your deployed backend URL (never place secrets in `VITE_*` variables).
4. Redeploy the frontend after setting `VITE_API_BASE_URL`.

## Verification Note
The backend, MongoDB persistence, REST API endpoints (`/health`, `POST`, `GET`, `DELETE`), and React + Vite frontend UI were run and verified locally against MongoDB Server `v9.0.2`. Because Docker Desktop and a live Render deployment account are not configured on this machine, `Dockerfile`, `docker-compose.yml`, and `render.yaml` are provided ready-to-deploy.

Output screenshots:
- [`../output/Experiment-12.png`](../output/Experiment-12.png) (API & health check verification)
- [`../output/Experiment-12-UI.png`](../output/Experiment-12-UI.png) (Live React Student Management System UI)
