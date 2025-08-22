const userService = require("../services/userService");

async function createUser(req, res) {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json({ status: "success", user });
  } catch (error) {
    res.status(400).json({ status: "failure", message: error.message });
  }
}

async function getAllUsers(req, res) {
  try {
    const users = await userService.getAllUsers();
    if (users.length === 0) {
      return res.status(404).json({ status: "failure", message: "No users found" });
    }
    res.status(200).json({ status: "success", users });
  } catch (error) {
    res.status(500).json({ status: "failure", message: error.message });
  }
}

async function getUserById(req, res) {
  try {
    const user = await userService.getUserById(req.params.userId);
    if (!user) {
      return res.status(404).json({ status: "failure", message: "User not found" });
    }
    res.status(200).json({ status: "success", user });
  } catch (error) {
    res.status(400).json({ status: "failure", message: "Invalid user ID" });
  }
}

async function updateUser(req, res) {
  try {
    const updatedUser = await userService.updateUser(req.params.userId, req.body);
    if (!updatedUser) {
      return res.status(404).json({ status: "failure", message: "User not found" });
    }
    res.status(200).json({ status: "success", user: updatedUser });
  } catch (error) {
    res.status(400).json({ status: "failure", message: error.message });
  }
}

async function deleteUser(req, res) {
  try {
    const deletedUser = await userService.deleteUser(req.params.userId);
    if (!deletedUser) {
      return res.status(404).json({ status: "failure", message: "User not found" });
    }
    res.status(200).json({ status: "success", message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json({ status: "failure", message: error.message });
  }
}

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
