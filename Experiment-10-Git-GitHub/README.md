# Experiment 10: Version Control and GitHub Submission

- **Course Outcome:** CO5 (KL: K6)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Push the Express and MongoDB project (and all workshop experiments) to GitHub with a proper `README.md`, a `.gitignore` file, clean folder structure, experiment-by-experiment commit history, and zero exposed secrets (`.env` / `node_modules` excluded).

## Repository Details
- **Remote URL:** `https://github.com/ch-0910-lavish/FSD-Workshop-1-Experiments.git`
- **Default Branch:** `main`
- **Root Documentation:** [`../README.md`](../README.md)
- **Ignore Rules:** [`../.gitignore`](../.gitignore)

## Clean Folder Structure (MongoDB + Express REST API — Experiment 9)
```text
Experiment-09-REST-API/
|-- models/
|   `-- Student.js
|-- .env.example
|-- package.json
|-- package-lock.json
|-- server.js
`-- README.md
```

## Git Commands Used
```bash
git init
git add .gitignore README.md
git commit -m "Initial commit: add README with student details, index, and .gitignore"
git branch -M main
git remote add origin https://github.com/ch-0910-lavish/FSD-Workshop-1-Experiments.git
git push -u origin main

# After each experiment (1 to 12):
git add Experiment-XX-Name output/Experiment-XX.png
git commit -m "Experiment XX: <description>"
git push
```

## Verification Checks
```bash
git remote -v
git status
git log --oneline
git ls-files | grep -E "(\.env$|node_modules)"   # returns empty (safe!)
```

## Result
The repository was initialized, tracked sequentially experiment-by-experiment, verified to have a clean working tree, descriptive commit messages, and zero tracked `.env` files or `node_modules/` directories. All changes are pushed to GitHub on `origin/main`.

Output screenshot: [`../output/Experiment-10.png`](../output/Experiment-10.png)
