const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");
const path = require("path");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ✅ SERVE FRONTEND
app.use(express.static(path.join(__dirname, "../FRONT_END")));

// ✅ SERVE UPLOADS
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
const userRoutes = require("./routes/userRoutes");
const documentRoutes = require("./routes/documentRoutes");
const mockRoutes = require("./routes/mockRoutes");
const adminRoutes = require("./routes/adminRoutes");
const superAdminRoutes = require("./routes/superAdminRoutes");

app.use("/api/users", userRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/mock", mockRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/superadmin", superAdminRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.listen(3000, () => console.log("Server running on port 3000"));