import { Contact } from "../Models/Contact.js";

// get all contacts
export const getAllContact = async (req, res) => {
  try {
    const userContact = await Contact.find();

    if (!userContact || userContact.length === 0) {
      return res.json({ message: "No contact found", success: false });
    }

    res.json({
      message: "All contacts fetched",
      success: true,
      userContact,
    });
  } catch (error) {
    console.error("ERROR:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// getContactById
export const getContactById = async (req, res) => {
  const id = req.params.id;
  const userContact = await Contact.findById(id);
  if (!userContact) {
    res.json({ message: "no contact find", success: false });
  }
  if (userContact) {
    res.json({ message: "contactfound", userContact, success: true });
  }
};

// create new contact
export const newContact = async (req, res) => {
  const { name, email, phone, type } = req.body;
  if (name == "" || email == "" || phone == "" || type == "") {
    return res.json({ message: "All fields are required", sucess: false });
  }
  let saveContact = await Contact.create({
    name,
    email,
    phone,
    type,
    user: req.user,
  });
  res.json({
    message: "contact saved successfully",
    saveContact,
    success: true,
  });
};

// update contact
export const updateContactById = async (req, res) => {
  const id = req.params.id;
  const { name, email, phone, type } = req.body;
  let updatedContact = await Contact.findByIdAndUpdate(
    id,
    {
      name,
      email,
      phone,
      type,
    },
    { new: true },
  );

  if (!updatedContact) {
    return res.json({ message: "Contact not found", success: false });
  }
  res.json({
    message: "Contact updated successfully",
    updatedContact,
    success: true,
  });
};

// delete contact by id
export const deleteContactById = async (req, res) => {
  const id = req.params.id;
  let deletedContact = await Contact.findByIdAndDelete(id);
  if (!deletedContact) {
    return res.json({ message: "Contact not found", success: false });
  }
  res.json({ message: "Contact deleted successfully", success: true });
};

// get contact by userId

export const getContactByUserId = async (req, res) => {
  const id = req.params.id;
  const userContact = await Contact.find({ user: id });
  if (!userContact) {
    res.json({ message: "no contact find", success: false });
  }
  if (userContact) {
    res.json({
      message: " user specific contact fetched",
      userContact,
      success: true,
    });
  }
};
