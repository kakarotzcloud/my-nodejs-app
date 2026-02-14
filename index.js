const express = require("express");
const app = express();

// Serve static HTML files
app.use(express.static("public"));

app.get("/api/status", (req, res) => {
  res.json({
    status: "OK",
    message: "Node.js server is running"
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

