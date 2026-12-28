# Experiment 8: MongoDB CRUD Operations Using `mongosh`

- **Course Outcome:** CO4 (KL: K3)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Perform Create, Read, Update, and Delete (CRUD) operations on `studentDB.students` using `mongosh`: insert five student records with `insertMany()`, find students older than 20 using `$gt`, update a student's age using `$set`, and delete one student with `deleteOne()`.

## Files
- `crud.js` — Complete `mongosh` script executing and verifying all required CRUD operations.

## Steps to Run
```bash
cd Experiment-08-Mongosh-CRUD
mongosh --file crud.js
```

## Result
Five student documents were inserted, `find({ age: { $gt: 20 } })` returned the three students older than 20 (Diya, Kabir, and Rohan), `updateOne()` updated Diya's age from 21 to 22 using `$set`, and `deleteOne()` removed Rohan, leaving 4 documents in the collection.

Output screenshot: [`../output/Experiment-08.png`](../output/Experiment-08.png)
