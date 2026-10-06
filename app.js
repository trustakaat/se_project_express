const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/wtwr_db");

const express = require("express");

const { PORT = 3001 } = process.env;

const mainRouter = require("./routes/index");

const app = express();

app.use(express.json());

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});

app.use((req, res, next) => {
  req.user = { _id: "6ac3ffcad50bc01694aa0326" };
  next();
});

app.use("/", mainRouter);
