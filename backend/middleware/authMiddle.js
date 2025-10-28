import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const verifyToken = (req,res,next) => {
  try {
    const header = req.headers.authorization;

    console.log("Authorization header: ", header) //debug line

    if (!header) {
      res.status(401).json({ message: "Access Denied, No Token Found" });
      return
    }

    const token = header.split(' ')[1];
    console.log(token);
    const decoded = jwt.verify(token, process.env.JWT_KEY);

    req.userId = decoded.userId;
    req.username = decoded.username;

    next();

  } catch (error) {
    console.error("Token verify error: ", error);
    res.status(403).json({ message: "Invalid or expired token" });
  }
}

export { verifyToken };