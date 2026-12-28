const http = require("http");

const PORT = process.env.PORT || 3000;

let students = [
  { id: 1, name: "Aarav", age: 20 }
];

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload, null, 2));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      if (!body.trim()) {
        return reject(new Error("Request body is empty"));
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;
  const method = req.method;

  // GET /students
  if (method === "GET" && pathname === "/students") {
    return sendJSON(res, 200, students);
  }

  // POST /students
  if (method === "POST" && pathname === "/students") {
    try {
      const data = await parseBody(req);
      if (!data.name || typeof data.name !== "string" || typeof data.age !== "number") {
        return sendJSON(res, 400, { error: "Valid name (string) and age (number) are required" });
      }
      const newStudent = {
        id: Date.now(),
        name: data.name.trim(),
        age: data.age
      };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // Match /students/:id for PUT and DELETE
  const match = pathname.match(/^\/students\/(\d+)$/);
  if (match) {
    const id = Number(match[1]);
    const index = students.findIndex((s) => s.id === id);

    if (method === "PUT") {
      if (index === -1) {
        return sendJSON(res, 404, { error: "Student not found" });
      }
      try {
        const data = await parseBody(req);
        if (data.name !== undefined && (typeof data.name !== "string" || !data.name.trim())) {
          return sendJSON(res, 400, { error: "name must be a non-empty string" });
        }
        if (data.age !== undefined && typeof data.age !== "number") {
          return sendJSON(res, 400, { error: "age must be a number" });
        }
        students[index] = {
          ...students[index],
          name: data.name !== undefined ? data.name.trim() : students[index].name,
          age: data.age !== undefined ? data.age : students[index].age
        };
        return sendJSON(res, 200, students[index]);
      } catch (err) {
        return sendJSON(res, 400, { error: err.message });
      }
    }

    if (method === "DELETE") {
      if (index === -1) {
        return sendJSON(res, 404, { error: "Student not found" });
      }
      students.splice(index, 1);
      return sendJSON(res, 200, { message: "Student deleted" });
    }
  }

  // Fallback 404
  return sendJSON(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
