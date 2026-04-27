const express = require("express");
const multer = require("multer");
const fs = require("fs");
const app = express();

app.use(express.static("public"));
app.use(express.json());

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Upload
app.post("/upload", upload.single("file"), (req, res) => {
  res.json({ file: req.file.filename });
});

// Files list
app.get("/files", (req, res) => {
  fs.readdir("uploads", (err, files) => {
    res.json(files);
  });
});

// Delete
app.delete("/delete/:name", (req, res) => {
  fs.unlink(`uploads/${req.params.name}`, () => {
    res.json({ success: true });
  });
});

app.listen(3000, () => console.log("Server chal raha hai"));