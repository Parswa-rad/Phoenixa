const usersModel = require("../models/users");
const bcrypt = require("bcrypt");
const profileValidator = require("../validators/profile");

exports.getOne = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (
      req.user._id.toString() !== id.toString() &&
      req.user.role !== "ADMIN"
    ) {
      return res.status(403).json({
        message: "آیدی کاربر نامعتبر میباشد",
      });
    }

    const user = await usersModel.findById(id).select("-password").lean();

    if (!user) {
      return res.status(404).json({
        message: "کاربر یافت نشد",
      });
    }

    res.status(200).json(user);
  } catch (err) {
    return res.stasus(500).json(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const validationResult = profileValidator(req.body);

    if (validationResult !== true) {
      return res.status(409).json(validationResult);
    }

    const { id } = req.params;

    if (
      req.user._id.toString() !== id.toString() &&
      req.user.role !== "ADMIN"
    ) {
      return res.status(403).json({
        message: "آیدی کاربر نامعتبر میباشد",
      });
    }

    const { name, username, password, newPassword } = req.body;

    const usernameExiting = await usersModel.findOne({ username }).lean();

    const user = await usersModel.findById(id).lean();

    if (usernameExiting._id.toString() !== user._id.toString()) {
      return res.status(409).json({
        message: "کاربری با این نام کاربری وجود دارد",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "رمز عبور اشتباه است",
      });
    }

    const mainPassword = await bcrypt.hash(newPassword, 10);

    const mainUser = await usersModel
      .findByIdAndUpdate(id, {
        name,
        password: mainPassword,
        username,
      })
      .lean()
      .select("-password");

    if (!mainUser) {
      return res.status(404).json({
        message: "کاربر یافت نشد",
      });
    }

    res.status(200).json({
      message: "اطلاعات باموفقیت ویرایش شد",
    });
  } catch (err) {
    return res.status(500).json({ err });
  }
};

exports.delete = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (
      req.user._id.toString() !== id.toString() &&
      req.user.role !== "ADMIN"
    ) {
      return res.status(403).json({
        message: "آیدی اشتباه است",
      });
    }

    const user = await usersModel.findByIdAndDelete(id).lean();

    if (!user) {
      return res.status(404).json({
        message: "کاربر یافت نشد",
      });
    }

    res.status(200).json({
      message: "کاربر باموفقیت حذف شد",
    });
  } catch (err) {
    return res.stasus(500).json(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const users = await usersModel.find({}).select("-password");

    if (!users.length) {
      return res.status(404).json({
        message: "کاربری وجود ندارد",
      });
    }

    res.status(200).json(users);
  } catch (err) {
    return res.stasus(500).json(err);
  }
};
