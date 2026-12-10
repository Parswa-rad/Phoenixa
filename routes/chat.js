const express = require("express");
const { auth } = require("../middleware/auth");
const isOwnershipConversation = require("../middleware/isOwnershipConversation");
const { isValidID } = require("../middleware/isValidID");
const controller = require("../controllers/chat");

const router = express.Router();

router.route("/conversations").get(auth, controller.getAllConversations);

router
  .route("/conversation/:id")
  .get(auth, isValidID, isOwnershipConversation, controller.getOneConversation)
  .patch(
    auth,
    isValidID,
    isOwnershipConversation,
    controller.updateConversation,
  )
  .delete(
    auth,
    isValidID,
    isOwnershipConversation,
    controller.removeConversation,
  );

router.route("/messages").post(auth, controller.sendMessage);

router.route("/message/:id").patch(auth, isValidID, controller.updateMessage);

router.route("/models").get(controller.getModels);

module.exports = router;
