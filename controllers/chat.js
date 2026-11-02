const conversationModel = require("../models/conversations");
const messagesModel = require("../models/messages");
const { AINativeClient } = require("@ainative/sdk");

async function sendMessageToAi(message, model) {
  const client = new AINativeClient({
    apiKey: process.env.AINATIVE_API_KEY,
    baseUrl: "https://api.ainative.studio",
  });

  const response = await client.post("chat/completions", {
    model,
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

exports.newConversation = async (req, res) => {};

exports.getAllConversations = async (req, res) => {};

exports.getOneConversation = async (req, res) => {};

exports.updateConversation = async (req, res) => {};

exports.removeConversation = async (req, res) => {};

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
    });

    const answer = await sendMessageToAi(content, model);

    const aiAnswer = await messagesModel.create({
      conversationId: conversation._id,
      content: answer,
      role: "ASSISTANT",
    });

    res.status(201).json({ message: "پیام با موفقیت ارسال شد", answer });
  } catch (err) {
    return res.status(409).json(err);
  }
};

//* Get Available Models

// async function getAvailableModels() {
//   const response = await fetch(
//     "https://api.ainative.studio/api/v1/models/available",
//     {
//       headers: {
//         "X-API-Key": "sk_yyNGObkxK3akbDD577SZNFtY6bqyU75d53U-5ka8cmU",
//       },
//     },
//   );

//   const data = await response.json();

//   console.dir(data, { depth: null });
// }

// getAvailableModels();
