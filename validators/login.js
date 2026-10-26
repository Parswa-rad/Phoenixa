const Validator = require("fastest-validator");

const v = new Validator();

const schema = {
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
