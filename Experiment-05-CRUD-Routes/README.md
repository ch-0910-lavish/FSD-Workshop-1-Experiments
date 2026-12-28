# Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js

- **Course Outcome:** CO3 (KL: K3)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Implement in-memory CRUD routing (`GET`, `POST`, `PUT`, and `DELETE`) for `/students` using the built-in Node.js `http` module, including JSON request body parsing, validation, and proper HTTP status codes.

## Endpoints
| Method | Route | Description | Status Code |
| :--- | :--- | :--- | :---: |
| `GET` | `/students` | Return all student records | `200 OK` |
| `POST` | `/students` | Add a new student from JSON body | `201 Created` / `400` |
| `PUT` | `/students/:id` | Update matching student record | `200 OK` / `400` / `404` |
| `DELETE` | `/students/:id` | Delete matching student record | `200 OK` / `404` |

*(Note: In-memory records reset when the server stops.)*

## Steps to Run
```bash
cd Experiment-05-CRUD-Routes
node server.js
```
Test all four routes using Postman or `curl` against `http://localhost:3000/students`.

## Result
All four HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) were tested successfully with proper JSON payloads and HTTP status codes (`200`, `201`, `400` for invalid JSON/input, and `404` for unknown IDs/routes).

Output screenshots:
- [`../output/Experiment-05-GET.png`](../output/Experiment-05-GET.png)
- [`../output/Experiment-05-POST.png`](../output/Experiment-05-POST.png)
- [`../output/Experiment-05-PUT.png`](../output/Experiment-05-PUT.png)
- [`../output/Experiment-05-DELETE.png`](../output/Experiment-05-DELETE.png)
