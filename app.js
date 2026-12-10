const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");
const authRouter = require("./routes/auth");
const chatRouter = require("./routes/chat");
const viewRouter = require("./views/view");
const userRouter = require("./routes/user");
const path = require("path");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(
  cors({
    origin: "https://nvpr6lb2-5173.euw.devtunnels.ms",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.options(
  /.*/,
  cors({
    origin: "https://nvpr6lb2-5173.euw.devtunnels.ms",
    credentials: true,
  }),
);

app.use(
  cors({
    origin: "https://nvpr6lb2-5173.euw.devtunnels.ms",
    credentials: true,
  }),
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use(helmet({ contentSecurityPolicy: false }));

// Global Error Handler
app.use(errorHandler);

// Routes
app.use("/api/auth", authRouter);
app.use("/api/chat", chatRouter);
app.use("/api/users", userRouter);
app.use("/", viewRouter);

module.exports = app;
