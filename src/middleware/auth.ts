import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const jwt_secret = process.env.JWT_SECRET as string; 

// =========================
// Login Middleware
// =========================
export const login = () => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({ msg: "Please provide a username" });
    }

    try {
      const token = jwt.sign({ username }, jwt_secret, { expiresIn: "1h" });

      return res.status(200).json({
        msg: "Login successful",
        token,
      });
    } catch (err) {
      next(err);
    }
  };
};

// =========================
// Decode Middleware
// =========================
export const decode = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, jwt_secret);
    req.body.user = decoded; 
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid or expired token" });
  }
};
