const express = require("express");
const path = require("path");

const router = express.Router();

router.get("/login", (req, res) => {
  res.sendFile(
    path.join(__dirname, "../", "public", "pages", "auth", "login.html"),
  );
});

router.get("/register", (req, res) => {
  res.sendFile(
    path.join(__dirname, "../", "public", "pages", "auth", "register.html"),
  );
});

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../", "public", "index.html"));
});

module.exports = router;
