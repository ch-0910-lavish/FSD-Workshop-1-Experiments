# Experiment 9: Developing a REST API Using Express and MongoDB

- **Course Outcome:** CO5 (KL: K6)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Build a persistent RESTful API using Express.js and MongoDB (via Mongoose) supporting `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`, configured through environment variables (`dotenv`) with proper validation and error handling.

## Project Structure
```text
Experiment-09-REST-API/
|-- models/
|   `-- Student.js
|-- .env.example
|-- package.json
|-- server.js
`-- README.md
```

## API Endpoints
| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/health` | Health check | `200 OK` |
| `POST` | `/students` | Create a new student | `201 Created` |
| `GET` | `/students` | Retrieve all students | `200 OK` |
| `PUT` | `/students/:id` | Update a student by `_id` | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by `_id` | `200 OK` |

## Setup & Steps to Run
1. Copy `.env.example` to `.env` (never commit `.env`):
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure MongoDB is running and start the API:
   ```bash
   node server.js
   ```
4. Test all four endpoints with Postman or `curl`.

## Result
The Express server connected to MongoDB (`studentDB`) using Mongoose and successfully handled all CRUD operations with validation, ObjectId checks, duplicate key protection, and proper HTTP status codes (`201`, `200`, `400`, `404`).

Output screenshots: [`../output/Experiment-09.png`](../output/Experiment-09.png)
