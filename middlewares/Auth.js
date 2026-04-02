import jwt from "jsonwebtoken";
import { User } from "../Models/User.js";
export const isAuthenticated = async (req, res, next) => {
  const token = req.header("Authorization");
  if (!token) {
    return res.json({ message: "Login first", success: false });
  }
  const decoded = jwt.verify(token, process.env.JWT);
  const id=decoded.userId;
  let user=await User.findById(id);
  if(!user){
    return res.json({message:"invalid token",success:false});
  }
  req.user=user;
  next();
};
