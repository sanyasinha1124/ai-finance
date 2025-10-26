// const express = require("express");
// const cors = require("cors");
// const bodyParser = require("body-parser");
// const jwt = require("jsonwebtoken");

// const app = express();
// const PORT = 5000;
// const SECRET = "your-secret-key"; // Replace with env var in production

// app.use(cors());
// app.use(bodyParser.json());

// let transactions = [];

// // Middleware to verify token
// function verifyToken(req, res, next) {
//   const authHeader = req.headers["authorization"];
//   if (!authHeader) return res.status(401).json({ error: "No token provided" });

//   const token = authHeader.split(" ")[1];
//   jwt.verify(token, SECRET, (err, decoded) => {
//     if (err) return res.status(403).json({ error: "Invalid token" });
//     req.user = decoded;
//     next();
//   });
// }

// // GET all transactions
// app.get("/transactions", verifyToken, (req, res) => {
//   res.json(transactions);
// });

// // POST save a transaction
// app.post("/save", verifyToken, (req, res) => {
//   const { vendor_name, amount, date, category, notes } = req.body;

//   if (!vendor_name || !amount || !date || !category) {
//     return res.status(400).json({ error: "Missing required fields" });
//   }

//   const newTransaction = {
//     id: transactions.length + 1,
//     vendor_name,
//     amount,
//     date,
//     category,
//     notes,
//   };

//   transactions.push(newTransaction);
//   res.status(200).json({ message: "Transaction saved", transaction: newTransaction });
// });

// // Dummy login route to generate token (for testing)
// app.post("/login", (req, res) => {
//   const user = { id: 1, name: "TestUser" };
//   const token = jwt.sign(user, SECRET, { expiresIn: "1h" });
//   res.json({ token });
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const multer = require("multer");
const Tesseract = require("tesseract.js");
const fs = require("fs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

const upload = multer({ dest: "uploads/" });

let transactions = [];

// GET all transactions
app.get("/transactions", (req, res) => {
  res.json(transactions);
});

// POST save a transaction
app.post("/save", (req, res) => {
  const { vendor_name, amount, date, category, notes } = req.body;

  if (!vendor_name || !amount || !date || !category) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const newTransaction = {
    id: transactions.length + 1,
    vendor_name,
    amount,
    date,
    category,
    notes,
  };

  transactions.push(newTransaction);
  res.status(200).json({ message: "Transaction saved", transaction: newTransaction });
});

// POST upload and OCR
app.post("/upload", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  try {
    const result = await Tesseract.recognize(req.file.path, "eng");
    const text = result.data.text;

    // Basic parsing logic (customize as needed)
    const parsed = {
      vendor_name: extractVendor(text),
      amount: extractAmount(text),
      date: extractDate(text),
      type: "spending", // default category
    };

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    res.json({ text, parsed });
  } catch (err) {
    console.error("OCR error:", err);
    res.status(500).json({ error: "Failed to extract text" });
  }
});

// Simple text parsing helpers
function extractVendor(text) {
  const match = text.match(/Vendor:\s*(.*)/i);
  return match ? match[1].trim() : "";
}

function extractAmount(text) {
  const match = text.match(/Amount:\s*\$?([\d.]+)/i);
  return match ? match[1] : "";
}

function extractDate(text) {
  const match = text.match(/\b(\d{4}-\d{2}-\d{2})\b/); // YYYY-MM-DD
  return match ? match[1] : "";
}

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
