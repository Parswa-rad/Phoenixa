const Router = require("express");
const controller = require("../controllers/users");

const router = Router();

router.route("/regitser").post(controller.register);

router.route("/login").post(controller.login);

router.route("/me").get(controller.getMe);

module.exports = router;
