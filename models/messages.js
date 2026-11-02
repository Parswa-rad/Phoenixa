const { default: mongoose } = require("mongoose");

const schema = mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
    },
    role: {
      type: String,
      enum: ["USER", "ASSISTANT"],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    isAnswer: {
      type: Number, // 0 -> false || 1 -> true
      required: true,
    },
    mainMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Messages",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Messages", schema);
