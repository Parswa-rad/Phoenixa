const express = require("express");
const { auth } = require("../middleware/auth");
const isOwnershipConversation = require("../middleware/isOwnershipConversation");
const controller = require("../controllers/chat");

const router = express.Router();

router.route("/conversations").get(auth, controller.getAllConversations);

router
  .route("/conversation/:id")
  .get(auth, isOwnershipConversation, controller.getOneConversation)
  .patch(auth, isOwnershipConversation, controller.updateConversation)
  .delete(auth, isOwnershipConversation, controller.removeConversation);

router.route("/messages").post(auth, controller.sendMessage);

router.route("/message/:id").patch(auth, controller.updateMessage);

module.exports = router;
