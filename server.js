import express from "express";
import mongoose from "mongoose";
import bodyParser from "express";
import bcrypt from "bcryptjs";
import { User } from "./Models/User.js";
import { config } from "dotenv";

import userRouter from "./Routes/user.js";
import contactRouter from "./Routes/contact.js";
const app = express();
app.use(bodyParser.json());
const port = process.env.PORT || 3000;
config({path:".env"});

mongoose
  .connect(
    process.env.MONGO_URI,
    { dbName: "Nodejs_Mastery_Course" },
  )
  .then(() => {
    console.log("mongodb connected");
  })
  .catch((err) => {
    console.log(err, "error");
  });

// user routes
// api register
// @api method:post
// @api endpoint -:/api/user/register

app.use("/api/user/", userRouter);

app.use("/api/contact/", contactRouter);

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
