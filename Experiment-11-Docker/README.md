# Experiment 11: Dockerizing a Node.js and MongoDB Application *(Value Added)*

- **Course Outcome:** CO5 (KL: K6)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Write a `Dockerfile` and `.dockerignore` for a Node.js + Express + MongoDB API, build a Docker image, run the container locally with runtime environment variables (`MONGODB_URI`, `PORT`), and connect it to MongoDB.

## Files
- `Dockerfile` — Multi-step image using `node:20-alpine`, `npm ci --omit=dev`, `EXPOSE 3000`, `CMD ["npm", "start"]`.
- `.dockerignore` — Excludes `node_modules`, `.env`, `.git`, logs, and local metadata.
- `docker-compose.yml` — Runs both `student-api` and `mongo:7` containers together with a named persistent volume.
- `server.js` & `models/Student.js` — Express + Mongoose Student API.
- `.env.example` — Environment variable template (no real credentials).
- `package.json` & `package-lock.json` — Dependencies and `start` script required for `npm ci`.

## Docker Commands
### Option A: Single Container (`Dockerfile`)
```bash
cd Experiment-11-Docker
docker build -t fsd-student-api .
docker run -d --name student-api -p 3000:3000 \
  -e PORT=3000 \
  -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" \
  fsd-student-api
docker ps
docker logs student-api
curl http://localhost:3000/
# Clean up
docker stop student-api && docker rm student-api
```

### Option B: Docker Compose (Node.js + MongoDB)
```bash
docker compose up --build -d
docker compose ps
curl http://localhost:3000/health
docker compose down
```

## Verification Note
Docker CLI / Docker Desktop is **not installed** on the machine used to generate this submission, so `docker build` / `docker run` could not be executed locally. The `Dockerfile`, `.dockerignore`, and `docker-compose.yml` are complete and ready to build on any machine with Docker installed. The Node.js + Express + MongoDB application itself was executed and verified locally against MongoDB Server `v9.0.2`.

Output screenshot: [`../output/Experiment-11.png`](../output/Experiment-11.png)
