import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "public");

async function sendHtmlPage(fileName, res) {
  try {
    const filePath = path.join(publicDir, fileName);
    const content = await readFile(filePath, "utf8");
    res.status(200).set("Content-Type", "text/html; charset=utf-8").send(content);
  } catch (err) {
    console.error(`Error reading ${fileName}:`, err.message);
    res.status(500).set("Content-Type", "text/plain; charset=utf-8").send("Internal Server Error");
  }
}

app.get("/", (req, res) => sendHtmlPage("index.html", res));
app.get("/about", (req, res) => sendHtmlPage("about.html", res));
app.get("/contact", (req, res) => sendHtmlPage("contact.html", res));

// Unknown route handler (404)
app.use((req, res) => {
  res
    .status(404)
    .set("Content-Type", "text/html; charset=utf-8")
    .send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>404 - Page Not Found</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; background: #f4f6f9; color: #1f2937; display: grid; place-items: center; min-height: 100vh; }
    .card { background: #fff; padding: 2.5rem 3rem; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.08); text-align: center; max-width: 460px; }
    h1 { color: #dc2626; margin: 0 0 0.5rem; font-size: 2rem; }
    p { color: #4b5563; margin-bottom: 1.5rem; }
    a { color: #2563eb; text-decoration: none; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <h1>404 - Page not found</h1>
    <p>The route <code>${req.originalUrl}</code> does not exist on this Express server.</p>
    <a href="/">Go back to Home</a>
  </div>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`Express server running. Open http://localhost:${PORT}`);
});
