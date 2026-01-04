const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",          
  database: "Digilocker"
});

db.connect(err => {
  if (err) {
    console.error("DigiLocker DB connection failed:", err);
  } else {
    console.log("DigiLocker DB connected");
  }
});

module.exports = db;
