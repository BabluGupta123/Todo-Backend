const express = require("express");
const dotenv = require("dotenv");
const dbConnect = require("./config/database");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());

// Routes
const todoRoutes = require("./routes/todo");
app.use("/api/v1", todoRoutes);

// Connect DB and then start server
dbConnect()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server is listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to database:", err.message);
  });

//default route
app.get("/", (req, res) => {
  res.send(`<h1>This is Home page</h1>`);
});
