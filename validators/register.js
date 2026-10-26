const Validator = require("fastest-validator");

const v = new Validator();

const schema = {
  name: {
    type: "string",
    min: 2,
    max: 16,
    required: true,
  },
  username: {
    type: "string",
    min: 6,
    max: 22,
    required: true,
  },
  email: {
    type: "email",
    required: true,
  },
  password: {
    type: "string",
    min: 8,
    max: 22,
    required: true,
  },
  $$strict: true,
};

module.exports = v.compile(schema);
