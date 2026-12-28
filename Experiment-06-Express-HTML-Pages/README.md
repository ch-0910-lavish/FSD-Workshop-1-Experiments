# Experiment 6: Express Server Serving Separate HTML Pages

- **Course Outcome:** CO3 (KL: K3)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Create an Express.js server that serves separate HTML pages for `/`, `/about`, and `/contact` by reading files from the `public/` directory using the Node.js `fs` module, and returns a `404` page for unknown routes.

## Files
- `server.js` — Express routes using `readFile()` from `fs/promises`, `path`, and `fileURLToPath`, plus a 404 fallback handler.
- `public/index.html` — Home page (`/`)
- `public/about.html` — About page (`/about`)
- `public/contact.html` — Contact page (`/contact`)
- `package.json` — ES module configuration and `express` dependency.

## Steps to Run
```bash
cd Experiment-06-Express-HTML-Pages
npm install
node server.js
```
Visit:
- `http://localhost:3000/`
- `http://localhost:3000/about`
- `http://localhost:3000/contact`
- `http://localhost:3000/services` (returns `404 Page not found`)

## Result
All three HTML routes served their respective pages with HTTP `200 OK` and `text/html` headers, while unknown routes returned HTTP `404 Not Found`.

Output screenshots:
- [`../output/Experiment-06.png`](../output/Experiment-06.png) (Terminal status check)
- [`../output/Experiment-06-Home.png`](../output/Experiment-06-Home.png)
- [`../output/Experiment-06-About.png`](../output/Experiment-06-About.png)
- [`../output/Experiment-06-Contact.png`](../output/Experiment-06-Contact.png)
- [`../output/Experiment-06-404.png`](../output/Experiment-06-404.png)
