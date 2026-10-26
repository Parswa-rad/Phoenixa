const usersModel = require("../models/users");
const registerValidator = require("../validators/register");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/jwt");

exports.register = async (req, res) => {
  const validationResult = registerValidator(req.body);

  if (validationResult !== true) {
    return res.status(409).json(validationResult);
  }

  const { name, username, email, password } = req.body;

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
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 7,
  });

  res.status(201).json({
    message: "با موفقیت حساب کاربری ایجاد شد",
  });
};

exports.login = async (req, res) => {
  res.json("Hello World");
};

exports.getMe = async (req, res) => {};
