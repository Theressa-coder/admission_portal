// db_digilocker.js
const mysql = require("mysql2");

const digilockerDB = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "Digilocker"
});

digilockerDB.connect(err => {
  if (err) throw err;
  console.log("✔ Digilocker DB Connected");
});

module.exports = digilockerDB;
