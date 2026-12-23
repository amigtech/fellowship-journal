import { Router } from "express";
import {
  createContact,
  deleteContact,
  getContact,
  getContacts,
  patchContact,
} from "../controllers/contact.controller.js";

// Create a router to organize all contact-related endpoints.
const router = Router();

// GET /contacts - retrieve all contacts.
router.get("/", getContacts);
// POST /contacts - create a new contact.
router.post("/", createContact);
// GET /contacts/:id - retrieve one contact by its ID.
router.get("/:id", getContact);
// PATCH /contacts/:id - update selected contact details.
router.patch("/:id", patchContact);
// DELETE /contacts/:id - remove a contact by its ID.
router.delete("/:id", deleteContact);

export default router;
