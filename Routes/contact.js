import express from "express";
import {
  newContact,
  getAllContact,
  getContactById,
  updateContactById,
  deleteContactById,
  getContactByUserId,
} from "../Controllers/contact.js";
import { isAuthenticated } from "../middlewares/Auth.js";
const router = express.Router();

//  new contact
// creating contact

// @api method:post
// @api endpoint -:/api/contact/new
router.post("/new", isAuthenticated, newContact);

// get all contacts
// @api method:get
// @api endpoint -:/api/contact/all
router.get("/all", getAllContact);

// fetch by id
router.get("/:id", getContactById);

// update contact by Id
router.put("/:id",isAuthenticated, updateContactById);

// delete contact by id
router.delete("/:id", isAuthenticated, deleteContactById);

// get user specific contact
router.get("/userId/:id", isAuthenticated, getContactByUserId);

export default router;
