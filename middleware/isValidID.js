const { isValidObjectId } = require("mongoose");

exports.isValidID = async (req, res, next) => {
  try {
    const { id } = req.params;

    const isValidId = isValidObjectId(id);

    if (!isValidId) {
      return res.status(401).json({
        message: "آیدی نامعتبر است",
      });
    }

    next();
  } catch (err) {
    return res.status(500).json(err);
    next(err);
  }
};
