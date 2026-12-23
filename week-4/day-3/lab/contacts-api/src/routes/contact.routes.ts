import { Router } from "express";
import {
  createContact,
  deleteContact,
  getContact,
  getContacts,
  patchContact,
} from "../controllers/contact.controller.js";

const router = Router();

router.get("/", getContacts);
router.post("/", createContact);
router.get("/:id", getContact);
router.patch("/:id", patchContact);
router.delete("/:id", deleteContact);

export default router;
