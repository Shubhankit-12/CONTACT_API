import bcrypt from "bcryptjs";
import { User } from "../Models/User.js";
import jwt from "jsonwebtoken";
export const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (name == "" || email == "" || password == "") {
    return res.json({ message: "all fields are required" });
  }
  let user = await User.findOne({ email });
  if (user) return res.json({ message: "user already exist", success: false });
  const hashPassword = await bcrypt.hash(password, 10);
  user = await User.create({ name, email, password: hashPassword });
  console.log(req.body);
  res.json({ message: "user created successfully", success: true, user });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  if (email == "" || password == "") {
    return res.json({ message: "all fields are required" });
  }
  const user = await User.findOne({ email });
  if (!user) return res.json({ message: "User not exist", success: false });
  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.json({ message: "invalid password", success: false });
  }
  const token = jwt.sign({ userId: user._id }, process.env.JWT, { expiresIn: "1d" });
  res.json({ message: `welcome ${user.name} `, token, success: true });
};
