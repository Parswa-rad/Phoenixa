const jwt = require("jsonwebtoken");
const usersModel = require("../models/users");

exports.auth = async (req, res, next) => {
  const token = req.cookies.token;

  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

  const user = await usersModel.findById(decoded.id);

  if (!user) {
    return res.status(404).json({
      message: "کاربری یافت نشد",
    });
  }

  req.user = user;

  next();
};
