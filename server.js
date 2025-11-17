const express = require("express");
const path = require("path");
const routes = require("./src/routes");

require("dotenv").config();

const app = express();
const port = process.env.PORT || 8080;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Routes
app.use("/api", routes);

// Home route
app.get("/", (req, res) => {
  console.log("api was accessed!!!");
  res.sendFile(path.join(__dirname, "public/index.html"));
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port number: ${port}`);
});
