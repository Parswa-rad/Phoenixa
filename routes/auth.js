const express = require("express");
const controller = require("../controllers/auth");

const router = express.Router();

router.post("/register", controller.register);

router.route("/login").post(controller.login);

router.route("/me").get(controller.getMe);

module.exports = router;
