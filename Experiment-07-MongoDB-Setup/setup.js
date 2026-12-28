// Experiment 7: MongoDB Database and Collection Setup (mongosh script)
// Run with: mongosh --file setup.js

db = db.getSiblingDB("studentDB");
print("switched to db " + db.getName());

// Create students collection (safe if it already exists)
const existing = db.getCollectionNames();
if (!existing.includes("students")) {
  const res = db.createCollection("students");
  printjson(res);
} else {
  print("Collection 'students' already exists.");
}

// Clear only for a clean repeatable lab run if sample CSE001 exists
db.students.deleteOne({ rollNo: "CSE001" });

// Insert a sample document so studentDB persists and appears in show dbs
const insertRes = db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
});
printjson(insertRes);

// Inspect collections and databases
print("\nCollections in studentDB:");
printjson(db.getCollectionNames());

print("\nDatabases:");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

print("\nDocuments in studentDB.students:");
printjson(db.students.find().toArray());
