require('dotenv').config();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// generate and return refresh token string and sign it with a secret, valid for 15 days

function generateAccessToken(user) {
    return jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
}
// generate and return refresh token string and sign it with a secret, valid for 7 days
function generateRefreshToken(user) {
    return jwt.sign({ sub: user._id }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
}

async function registerUser({ name, username, email, password, mobileNumber }) {
    
    if (await User.findOne({ email })) throw new Error('Email already used');
    if (await User.findOne({ username })) throw new Error('Username already taken');

    const user = new User({ name, username, email, password, mobileNumber, role: 'user' });
    await user.save();
    return user;
}

async function loginUser({ email, password }) {
    const user = await User.findOne({ email });
    if (!user) throw new Error('email not found');

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) throw new Error('password is incorrect');

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshTokens.push({ token: refreshToken, createdAt: new Date() });
    await user.save();

    return { user, accessToken, refreshToken };
}

async function logoutUser(refreshToken) {
    const user = await User.findOne({ 'refreshTokens.token': refreshToken });
    if (user) {
        // return new array of objects without the logged out refresh token object
        user.refreshTokens = user.refreshTokens.filter(rt => rt.token !== refreshToken);
        await user.save();
    }
}
// advanced task: tyr to add Refresh Token Rotation
async function refreshAccessToken(refreshToken) {
    //first: verify the refresh token exists in db and return the user document that have it
    const user = await User.findOne({ 'refreshTokens.token': refreshToken });
    if (!user) throw new Error('Invalid refresh token');
    //second: verify the refresh token is valid and not expired
    jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    const newAccessToken = generateAccessToken(user);
    return { accessToken: newAccessToken, user };
}

module.exports = { registerUser, loginUser, logoutUser, refreshAccessToken };
