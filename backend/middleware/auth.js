const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Get the secret wristband token from the request header
  const token = req.header('x-auth-token');

  // Check if there is no token present
  if (!token) {
    return res.status(401).json({ msg: 'No token found, authorization denied' });
  }

  // Verify the token wristband
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next(); // Move forward to the next operation safely
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
