const express = require("express");
const app = express();
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRouter");
require("dotenv").config();
connectDB();
app.use(express.json());

app.use("/api/auth", authRoutes);

const Port = process.env.PORT;

app.listen(Port, () => {
  console.log(`Server is running  on port ${Port}`);
});
