const jwt = require('jsonwebtoken');
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });

  // 1 Yeta2aked men el signature ya3ny el token et3amal bel secret key beta3 el server ma7adash 3addal feeh
  // 2 Yeshof el token lesa sa7 wala la2 (expiration)
  // beycheck exp law el token expired → error law lesa valid → yekamel
  // 3 Yefok aw y decode el payload we yerga3 el data elly et7atet waqt el login
  // zay: user id (sub)role (admin / user) 

  jwt.verify(token, process.env.JWT_ACCESS_SECRET, (err, payload) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = { id: payload.sub, role: payload.role };
    next();
  });
}

module.exports = authenticateToken;
