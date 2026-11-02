const conversationModel = require("../models/conversations");
const messagesModel = require("../models/messages");
const { AINativeClient } = require("@ainative/sdk");

async function sendMessageToAi(message, model) {
  const client = new AINativeClient({
    apiKey: process.env.AINATIVE_API_KEY,
    baseUrl: "https://api.ainative.studio",
  });

  const response = await client.post("chat/completions", {
    model: model,
    messages: [
      {
        role: "user",
        content: message,
      },
    ],
  });

  const answer = response.data.choices[0].message.content;

  return answer;
}

exports.getAllConversations = async (req, res) => {
  try {
    const { user } = req;

    const conversations = await conversationModel.find({ user: user.id });

    res.status(200).json(conversations);
  } catch (err) {
    return res.status(409).json(err);
  }
};

exports.getOneConversation = async (req, res) => {
  try {
    const { id } = req.params;

    const conversation = await conversationModel
      .findById(id)
      .populate("messages");

    return res.status(200).json({ conversation });
  } catch (err) {
    return res.status(409).json(err);
  }
};

exports.updateConversation = async (req, res) => {
  try {
    const { title } = req.body;
    const { id } = req.params;

    const conversation = await conversationModel.findByIdAndUpdate(id, {
      title,
    });

    res.status(200).json({ message: "عنوان مکالمه باموفقیت ویرایش شد" });
  } catch (err) {
    return res.status(409).json(err);
  }
};

exports.removeConversation = async (req, res) => {
  try {
    const { id } = req.params;

    const conversation = await conversationModel.findByIdAndDelete(id);

    const message = await messagesModel.deleteMany({
      conversationId: id,
    });

    res.status(200).json({ message: "مکالمه باموفقیت حدف شد" });
  } catch (err) {
    return res.status(409).json(err);
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const { content, model, conversationId, role } = req.body;
    const { user } = req;
    let conversation;

    if (!conversationId) {
      const title = content.trim().slice(0, 40);
      conversation = await conversationModel.create({
        user: user._id,
        title,
        model,
      });
    } else {
      conversation = await conversationModel.findById(conversationId);

      if (!conversation) {
        return res.status(404).json({ message: "مکالمه ای یافت نشد" });
      }
    }

    const message = await messagesModel.create({
      conversationId: conversation._id,
      content,
      role,
      isAnswer: 0,
    });

    // const answer = await sendMessageToAi(content, model);

    const aiAnswer = await messagesModel.create({
      conversationId: conversation._id,
      content: "من هوش مصنوعی هستم",
      role: "ASSISTANT",
      isAnswer: 1,
      mainMessage: message._id,
    });

    res.status(201).json({ message: "پیام با موفقیت ارسال شد" });
  } catch (err) {
    return res.status(409).json(err);
  }
};

exports.updateMessage = async (req, res) => {
  try {
    const { content } = req.body;
    const { id } = req.params;

    const message = await messagesModel
      .findByIdAndUpdate(id, { content })
      .populate("conversationId")
      .lean();

    // const answer = await sendMessageToAi(content, message.conversationId.model);

    const aiAnswer = await messagesModel.findOneAndUpdate(
      { mainMessage: message._id },
      { content: "سلام، چطور میتوانم به شما کمک کنم؟" }, // answer
    );

    res.status(200).json({ message: "پیام با موفقیت ویرایش شد" });
  } catch (err) {
    return res.status(409).json(err);
  }
};

//* Get Available Models

// async function getAvailablmessageeModels() {
//   const response = await fetch(
//     "https://api.ainative.studio/api/v1/models/available",
//     {
//       headers: {
//         "X-API-Key": process.env.AINATIVE_API_KEY,
//       },
//     },
//   );

//   const data = await response.json();

//   console.dir(data, { depth: null });
// }
