const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
const userRoutes = require("./routes/userRoutes");
const documentRoutes = require("./routes/documentRoutes");
const mockRoutes = require("./routes/mockRoutes");

app.use("/api/users", userRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/mock", mockRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Automatic Document Verification Backend Running");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
