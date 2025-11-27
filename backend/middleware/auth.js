import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization; // "Bearer token"

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, login again",
      });
    }

    const token = authHeader.split(" ")[1]; // get only the token

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id; // attach user ID to the request
    console.log(req.userId);

    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default authUser;
