const authService = require('../services/authService');

async function register(req, res) {
  try {
    const user = await authService.registerUser(req.body);
    res.status(201).json({ message: 'User registered successfuly', user: { id: user._id, username: user.username, name: user.name } });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

async function login(req, res) {
  try {
    const { user, accessToken, refreshToken } = await authService.loginUser(req.body);
    res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 * 7 });
    res.json({ accessToken, user: { id: user._id, username: user.username, name: user.name, role: user.role } });
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
}

async function logout(req, res) {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) return res.status(400).json({ message: 'No refresh token found' });
    await authService.logoutUser(refreshToken);
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
//need ta3del for more secure
async function refreshToken(req, res) {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) return res.status(401).json({ message: 'No refresh token found' });

    const { accessToken, user } = await authService.refreshAccessToken(refreshToken);
    res.json({ accessToken, user: { id: user._id, username: user.username, name: user.name, role: user.role } });
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
}

module.exports = { register, login, logout, refreshToken };
