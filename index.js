const express = require("express");
const app = express();
require("dotenv").config();

// dotenv initialization
const PORT = process.env.PORT;
const DATABASE_URL = process.env.DATABASE_URL;

// database link
const mongoose = require("mongoose");
mongoose
  .connect(DATABASE_URL)
  .then(() => {
    console.log(`Database successfully connected with URL: ${DATABASE_URL}`);
  })
  .catch((e) => {
    console.log(e);
  });

// data parsers
const bodyParser = require("body-parser");
app.use(bodyParser.json());
app.use(express.json());

// routes
const productRoute = require("./routes/productRoute");
app.use("/api/products", productRoute);

// testing
app.get("/", (req, res) => {
  res.send("Express is running.");
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
