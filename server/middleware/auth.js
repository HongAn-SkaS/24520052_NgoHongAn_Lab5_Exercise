const admin = require('firebase-admin');

// Giả lập khởi tạo Firebase Admin (Trong thực tế cần service account key)
// admin.initializeApp({ credential: admin.credential.applicationDefault() });

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  const idToken = authHeader.split('Bearer ')[1];
  try {
    // Validate incoming Firebase ID tokens with server-side middleware
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    req.user = decodedToken;
    next();
  } catch (error) {
    res.status(403).json({ error: 'Unauthorized: Invalid token' });
  }
};

module.exports = verifyToken;