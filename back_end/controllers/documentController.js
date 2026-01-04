const db = require("../db");

// Upload document
exports.uploadDocument = (req, res) => {
  const userId = req.body.user_id;
  const documentType = req.body.document_type;

  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const fileName = req.file.filename;
  const filePath = req.file.path;

  const sql = `
    INSERT INTO documents (user_id, document_type, file_name, file_path)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [userId, documentType, fileName, filePath], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }

    res.json({
      message: "Document uploaded successfully",
      status: "Pending Verification"
    });
  });
};
