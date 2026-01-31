const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.getUserById = async (userId) => {
  return await User.findById(userId).select("-password -refreshTokens");
};

exports.updateUser = async (userId, data) => {
  delete data.password; 
  return await User.findByIdAndUpdate(userId, data, { new: true })
    .select("-password -refreshTokens");
};

exports.changePassword = async (userId, oldPass, newPass) => {
  const user = await User.findById(userId);

  const isMatch = await bcrypt.compare(oldPass, user.password);
  if (!isMatch) throw new Error("Old password is incorrect");

  const hashed = await bcrypt.hash(newPass, 10);
  user.password = hashed;
  await user.save();
};
