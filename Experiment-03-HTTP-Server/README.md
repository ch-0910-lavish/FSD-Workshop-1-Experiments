# Experiment 3: Creating a Basic HTTP Server Using Node.js

- **Course Outcome:** CO3 (KL: K3)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Create a basic HTTP server using Node.js built-in `http.createServer()`, respond with `"Hello World"`, and return appropriate status code (`200 OK`) and response headers.

## Files
- `server.js` — HTTP server listening on port `3000` with `Content-Type` and custom `X-Workshop` headers.
- `package.json` — Project metadata and start script.

## Steps to Run
```bash
cd Experiment-03-HTTP-Server
node server.js
```
Open `http://localhost:3000` in a browser or send a request using Postman / `curl -i http://localhost:3000`.

## Result
The HTTP server started on `http://localhost:3000`, returned status `200 OK` with headers `Content-Type: text/plain; charset=utf-8` and `X-Workshop: FSD-Workshop-I`, and responded with body `Hello World`.

Output screenshot: [`../output/Experiment-03.png`](../output/Experiment-03.png)
