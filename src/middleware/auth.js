// middleware/auth.js
const jwt = require('jsonwebtoken');

exports.authMiddleware = async (req, res, next) => {
  try {
    // جلب token من Authorization header أو من cookie
    const authHeader = req.headers.authorization;
    const tokenFromHeader = authHeader && authHeader.split(' ')[1];
    const tokenFromCookie = req.cookies && req.cookies.token;

    const token = tokenFromHeader || tokenFromCookie;

    if (!token) return res.status(401).json({ error: 'No token provided' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ضيف معلومات المستخدم على request
    req.user = { id: decoded.id, role: decoded.role };

    next(); // استمر للـ route بعد التحقق
  } catch (err) {
    // لو Token غير صالح أو في مشكلة
    return res.status(401).json({ error: 'Unauthorized' });
  }
};
