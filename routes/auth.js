const express = require("express");
const controller = require("../controllers/auth");
const { auth } = require("../middleware/auth");

const router = express.Router();

router.post("/register", controller.register);

router.route("/login").post(controller.login);

router.route("/me").get(auth, controller.getMe);

module.exports = router;
