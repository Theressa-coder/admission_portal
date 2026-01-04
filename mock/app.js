const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// DigiLocker routes
const digilockerRoutes = require("./routes/digilockerRoutes");
app.use("/api/digilocker", digilockerRoutes);

// Test
app.get("/", (req, res) => {
  res.send("Mock DigiLocker Service Running");
});

// 🔴 PORT 3001
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Mock DigiLocker running on http://localhost:${PORT}`);
});
