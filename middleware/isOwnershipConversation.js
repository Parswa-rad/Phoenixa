const conversationModel = require("../models/conversations");

module.exports = async (req, res, next) => {
  try {
    const { user } = req;
    const { id } = req.params;

    // if (!id) {
    //   const conversations = await conversationModel.find({ user: user._id });

    //   if (!conversations) {
    //     return res.status(404).json({
    //       message: "مکالمه یافت نشد",
    //     });
    //   }

    //   next();
    // }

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
