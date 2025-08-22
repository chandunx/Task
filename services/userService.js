const UserModel = require("../models/UserModel");
const { hashPassword } = require("../utils/bcryptUtils");

async function createUser(userData) {
  const existingUser = await UserModel.findOne({ email: userData.email });
  if (existingUser) {
    throw new Error("Email already registered");
  }

  // Hash password saving
  userData.password = await hashPassword(userData.password);

  const user = await UserModel.create(userData);
  return user;
}

async function getAllUsers() {
  return await UserModel.find();
}

async function getUserById(userId) {
  return await UserModel.findById(userId);
}

async function updateUser(userId, updateData) {
  if (updateData.password) {
    updateData.password = await hashPassword(updateData.password);
  }
  return await UserModel.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  });
}

async function deleteUser(userId) {
  return await UserModel.findByIdAndDelete(userId);
}

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
