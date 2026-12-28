// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run with: mongosh --file crud.js

db = db.getSiblingDB("studentDB");
print("switched to db " + db.getName());

// Reset the 5 lab records for repeatable execution
const sampleRollNos = ["CSE101", "CSE102", "CSE103", "CSE104", "CSE105"];
db.students.deleteMany({ rollNo: { $in: sampleRollNos } });

// 1. Insert 5 student documents using insertMany()
print("\n=== 1. insertMany() - Insert 5 students ===");
const insertResult = db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 20, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 19, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
]);
printjson({
  acknowledged: insertResult.acknowledged,
  insertedCount: Object.keys(insertResult.insertedIds).length
});

// 2. Display all student records
print("\n=== 2. find() - All students ===");
printjson(db.students.find({ rollNo: { $in: sampleRollNos } }, { _id: 0 }).toArray());

// 3. Find students older than 20 using $gt
print("\n=== 3. find({ age: { $gt: 20 } }) - Students older than 20 ===");
printjson(db.students.find({ rollNo: { $in: sampleRollNos }, age: { $gt: 20 } }, { _id: 0 }).toArray());

// 4. Update one student's age using $set
print("\n=== 4. updateOne() - Update Diya (CSE102) age to 22 using $set ===");
const updateResult = db.students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
);
printjson(updateResult);

print("Updated document:");
printjson(db.students.findOne({ rollNo: "CSE102" }, { _id: 0 }));

// 5. Delete one student using deleteOne()
print("\n=== 5. deleteOne() - Delete Rohan (CSE105) ===");
const deleteResult = db.students.deleteOne({ rollNo: "CSE105" });
printjson(deleteResult);

// 6. Verify remaining records
print("\n=== 6. find() - Remaining students after delete ===");
const remaining = db.students.find({ rollNo: { $in: sampleRollNos } }, { _id: 0 }).toArray();
printjson(remaining);
print("Final count of sample records: " + remaining.length);
