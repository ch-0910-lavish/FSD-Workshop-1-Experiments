const fs = require("fs/promises");
const path = require("path");

const fileName = path.join(__dirname, "notes.txt");
const dirPath = path.join(__dirname, "sample-dir");
const dirFilePath = path.join(dirPath, "info.txt");

async function runFileAndDirCRUD() {
  try {
    // --- File CRUD Operations ---
    // Create
    await fs.writeFile(fileName, "FSD Workshop-I\n", "utf8");
    console.log("File created.");

    // Read (Original)
    const original = await fs.readFile(fileName, "utf8");
    console.log("Original content:");
    console.log(original.trim());

    // Update (Append)
    await fs.appendFile(fileName, "Learning Node.js file system module.\n", "utf8");
    const updated = await fs.readFile(fileName, "utf8");
    console.log("\nUpdated content:");
    console.log(updated.trim());

    // Delete
    await fs.unlink(fileName);
    console.log("\nFile deleted.");

    // Verify file removal
    try {
      await fs.access(fileName);
      console.log("Verification: notes.txt still exists.");
    } catch {
      console.log("Verification: notes.txt is no longer present after the program completes.");
    }

    // --- Directory CRUD Operations ---
    console.log("\n--- Directory Operations ---");
    await fs.mkdir(dirPath, { recursive: true });
    console.log("Directory created: sample-dir");

    await fs.writeFile(dirFilePath, "Directory CRUD test file\n", "utf8");
    const entries = await fs.readdir(dirPath);
    console.log("Directory contents:", entries);

    await fs.rm(dirPath, { recursive: true, force: true });
    console.log("Directory deleted: sample-dir");
  } catch (err) {
    console.error("File system operation failed:", err.message);
    process.exitCode = 1;
  }
}

runFileAndDirCRUD();
