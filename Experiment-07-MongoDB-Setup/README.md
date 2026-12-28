# Experiment 7: MongoDB Database and Collection Setup

- **Course Outcome:** CO4 (KL: K3)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Install and access MongoDB locally (or via MongoDB Atlas), create a database named `studentDB`, create a collection named `students`, insert a sample document, and inspect the database and collection using `mongosh`.

## Files
- `setup.js` — `mongosh` script that switches to `studentDB`, creates the `students` collection, inserts a sample student document, and displays databases, collections, and documents.

## Steps to Run (Local MongoDB)
1. Ensure the MongoDB service is running locally (`mongodb://127.0.0.1:27017`).
2. Run:
   ```bash
   cd Experiment-07-MongoDB-Setup
   mongosh --file setup.js
   ```
   Or interactively inside `mongosh`:
   ```javascript
   use studentDB
   db.createCollection("students")
   db.students.insertOne({ rollNo: "CSE001", name: "Aarav Sharma", age: 20, branch: "CSE" })
   db.students.find()
   ```

## MongoDB Atlas Alternative
1. Create a free cluster in MongoDB Atlas.
2. Create a database user with a strong password and configure IP access list.
3. Copy the connection string and connect via `mongosh "<connection-string>"`.

## Result
Successfully connected to local MongoDB Server (`v9.0.2`) using `mongosh`, switched to `studentDB`, created the `students` collection, inserted the sample document for `CSE001` (Aarav Sharma), and verified persistence via `listDatabases` and `find()`.

Output screenshot: [`../output/Experiment-07.png`](../output/Experiment-07.png)
