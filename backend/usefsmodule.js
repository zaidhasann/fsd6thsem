const fs = require("fs").promises;
const path = require("path");

const filepath = path.join(__dirname, "student.json");

// WRITE FILE (Async)
async function dataWrite(data) {
    try {
        await fs.writeFile(filepath, JSON.stringify(data, null, 2));
        return "Student data written successfully";
    } catch (error) {
        return "Error writing file: " + error.message;
    }
}

// READ FILE (Async)
async function dataRead() {
    try {
        const data = await fs.readFile(filepath, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        if (error.code === "ENOENT") {
            return "File does not exist";
        }
        return "Error reading file: " + error.message;
    }
}

// DELETE FILE (Async)
async function dataDelete() {
    try {
        await fs.unlink(filepath);
        return "Student file deleted successfully";
    } catch (error) {
        if (error.code === "ENOENT") {
            return "File does not exist";
        }
        return "Error deleting file: " + error.message;
    }
}

module.exports = { dataWrite, dataRead, dataDelete };