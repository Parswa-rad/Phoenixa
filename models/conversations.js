const { default: mongoose } = require("mongoose");

const schema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

schema.virtual("messages", {
  ref: "Messages",
  localField: "_id",
  foreignField: "conversationId",
});

module.exports = mongoose.model("Conversation", schema);
