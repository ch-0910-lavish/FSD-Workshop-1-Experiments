# Experiment 2: File Handling Using the Node.js `fs` Module

- **Course Outcome:** CO2 (KL: K3)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Perform create, read, update (append), and delete (CRUD) operations on files and directories asynchronously using the Node.js promise-based `fs/promises` module with proper `try/catch` error handling.

## Files
- `file-crud.js` — Asynchronous CRUD operations on `notes.txt` (`writeFile`, `readFile`, `appendFile`, `unlink`) and directory CRUD (`mkdir`, `readdir`, `rm`).
- `package.json` — Project metadata and start script.

## Steps to Run
```bash
cd Experiment-02-File-Handling
node file-crud.js
```

## Result
The program created `notes.txt`, displayed its initial content, appended a new line, displayed the updated content, deleted the file, and verified its removal. It also demonstrated creating, listing, and removing a temporary directory (`sample-dir`).

Output screenshot: [`../output/Experiment-02.png`](../output/Experiment-02.png)
