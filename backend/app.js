require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");

const connectDB = require("./conn/conn");
connectDB();

const auth = require("./routes/auth");
const list = require("./routes/list");

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello");
});

app.use("/api/v1", auth);
app.use("/api/v2", list);

app.listen(process.env.PORT, () => {
  console.log("Server started on port", process.env.PORT);
});