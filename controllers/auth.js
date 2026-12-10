const usersModel = require("../models/users");
const registerValidator = require("../validators/register");
const loginValidator = require("../validators/login");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/jwt");

exports.register = async (req, res, next) => {
  try {
    const validationResult = registerValidator(req.body);

    if (validationResult !== true) {
      return res.status(409).json(validationResult);
    }

    const { name, username, email, password } = req.body;

    const identifier = await usersModel.findOne({
      $or: [{ email }, { username }],
    });

    if (identifier) {
      return res.status(409).json({
        message: "کاربری با این ایمیل یا نام کاربری وجود دارد",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const countOfUsers = await usersModel.countDocuments();

    const user = await usersModel.create({
      name,
      username,
      email,
      password: hashedPassword,
      role: countOfUsers ? "USER" : "ADMIN",
    });

    const accessToken = generateToken(user);

    res.cookie("token", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 1000 * 60 * 60 * 24 * 7,
      path: "/",
    });

    res.status(201).json({
      message: "با موفقیت حساب کاربری ایجاد شد",
    });
  } catch (err) {
    res.status(409).json(err);
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const validationResult = loginValidator(req.body);

    if (validationResult !== true) {
      return res.status(409).json(validationResult);
    }

    const { email, password } = req.body;

    const user = await usersModel.findOne({ email }).lean();

    if (!user) {
      return res.status(404).json({
        message: "کاربری یافت نشد",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "رمزعبور اشتباه است",
      });
    }

    const accessToken = generateToken(user);

    res.cookie("token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    res.status(200).json({
      message: "باموفقیت وارد حساب کاربری خود شدید",
    });
  } catch (err) {
    next(err);
  }
};

exports.getMe = async (req, res) => {
  const { user } = req;
  res.status(200).json(user);
};
