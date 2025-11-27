import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
  try {
    // 1. Get token from headers
    const token = req.headers.token || req.headers.authorization?.split(" ")[1]; // support 'Bearer <token>'
    if (!token) {
      return res.status(401).json({ success: false, message: "Not authorized. Please login." });
    }

    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Check if email matches admin
    if (decoded.email !== process.env.ADMIN_EMAIL) {
      return res.status(403).json({ success: false, message: "Access denied. Admin only." });
    }

    // 4. Proceed to next middleware / route
    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({ success: false, message: "Invalid token. Please login again." });
  }
};

export default adminAuth;
