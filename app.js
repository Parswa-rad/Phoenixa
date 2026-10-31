const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");
const authRouter = require("./routes/auth");
const chatRouter = require("./routes/chat");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded());
app.use(cookieParser());
// app.use(helmet());
app.use(cors());

// Routes
app.use("/api/auth", authRouter);
app.use("/api/chat", chatRouter);

module.exports = app;
