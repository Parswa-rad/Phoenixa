const conversationModel = require("../models/conversations");
const { isValidObjectId } = require("mongoose");

module.exports = async (req, res, next) => {
  try {
    const { user } = req;
    const { id } = req.params;

    const isValidID = isValidObjectId(id);

    if (!isValidID) {
      return res.status(409).json({
        message: "آیدی نامعتبر است",
      });
    }

    const conversations = await conversationModel.findOne({
      _id: id,
      user: user._id,
    });

    if (!conversations) {
      return res.status(404).json({
        message: "مکالمه یافت نشد",
      });
    }

    next();
  } catch (err) {
    next(err);
  }
};
