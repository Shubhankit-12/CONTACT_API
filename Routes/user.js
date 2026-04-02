import express from "express";
import { register, login } from "../Controllers/user.js";
const router = express.Router();
//  user register
// user routes
// api register
// @api method:post
// @api endpoint -:/api/user/register

router.post("/register", register);

//  user login
// user login
// api login
// @api method:post
// @api endpoint -:/api/user/login

router.post("/login", login);
export default router;
