const usersModel = require("../models/users");

exports.isAdmin = async (req, res, next) => {
  try {
    const { user } = req;

    if (user.role !== "ADMIN") {
      return res.status(403).json({
        message: "شما دسترسی ندارید",
      });
    }

    next();
  } catch (err) {
    next(err);
  }
};
