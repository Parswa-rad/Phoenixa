const express = require("express");
const controller = require("../controllers/user");
const { auth } = require("../middleware/auth");
const { isAdmin } = require("../middleware/isAdmin");
const { isValidID } = require("../middleware/isValidID");

const router = express.Router();

router
  .route("/:id")
  .get(auth, isValidID, controller.getOne)
  .patch(auth, isValidID, controller.update)
  .delete(auth, isAdmin, isValidID, controller.delete);

router.get("/", controller.getAll);

module.exports = router;
