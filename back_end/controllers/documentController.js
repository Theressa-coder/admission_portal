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
    INSERT INTO documents (user_id, document_type, file_path, verification_status)
    VALUES (?, ?, ?, 'PENDING_VERIFICATION')
  `;

  db.query(sql, [userId, documentType, filePath], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }

    res.json({
      message: "Document uploaded successfully",
      status: "Pending Verification"
    });
  });
};

// Auto-approve DigiLocker fetched document
exports.uploadDigilockerDocument = (req, res) => {
  const { user_id, document_type } = req.body;
  
  const sql = `
    INSERT INTO documents (user_id, document_type, file_path, verification_status)
    VALUES (?, ?, 'Fetched via DigiLocker', 'AUTO_APPROVED')
  `;

  db.query(sql, [user_id, document_type], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Document auto-approved successfully", status: "AUTO_APPROVED" });
  });
};
