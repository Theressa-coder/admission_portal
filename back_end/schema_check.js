const db = require("./db");

const tables = ["users", "admin", "documents", "aadhaar", "class_10", "class_12"];

async function checkSchema() {
  for (const table of tables) {
    console.log(`\n--- Schema for ${table} ---`);
    try {
      const [rows] = await db.promise().query(`DESCRIBE ${table}`);
      console.log(rows);
    } catch (e) {
      console.log(`Table ${table} might not exist or error:`, e.message);
    }
  }
  process.exit(0);
}

checkSchema();
