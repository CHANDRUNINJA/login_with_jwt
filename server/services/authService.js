const userModel = require("../models/userModel");
const { hashPassword, comparePassword } = require("../utils/hashPassword");
const generateToken = require("../utils/generateToken");

exports.signupService = async (name, email, password) => {

  const existingUser = await userModel.findUserByEmail(email);
  if (existingUser) throw new Error("User already exists");

  const hashed = await hashPassword(password);

  return await userModel.createUser(name, email, hashed);
};

exports.loginService = async (email, password) => {

  const user = await userModel.findUserByEmail(email);
  if (!user) throw new Error("User not found");

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error("Invalid password");

  const token = generateToken(user.id);

  return { token };
};
