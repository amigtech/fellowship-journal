import type { Request, Response } from "express";
import {
  addContact,
  findContact,
  listContacts,
  removeContact,
  updateContact,
} from "../services/contact.service.js";
import type { ContactChanges, ContactInput } from "../types.js";

// Handle requests to retrieve contacts, with an optional search filter.
export function getContacts(req: Request, res: Response): void {
  // Read and clean the search value supplied in the URL query.
  const search =
    typeof req.query.search === "string" && req.query.search.trim() !== ""
      ? req.query.search.trim()
      : undefined;

  res.json(listContacts(search));
}

// Handle a request to retrieve one contact using its ID.
export function getContact(req: Request, res: Response): void {
  // Convert the ID from the URL into a number.
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    res.status(404).json({ error: "Contact not found" });
    return;
  }

  const contact = findContact(id);
  if (!contact) {
    res.status(404).json({ error: "Contact not found" });
    return;
  }

  res.json(contact);
}

// Validate the submitted information before creating a contact.
export function createContact(req: Request, res: Response): void {
  if (typeof req.body !== "object" || req.body === null || Array.isArray(req.body)) {
    res.status(400).json({ error: "Request body must be an object" });
    return;
  }

  // Treat the request body as an object whose values need validation.
  const body = req.body as Record<string, unknown>;
  // Reject fields that are not part of the Contact structure.
  const unknownFields = Object.keys(body).filter(
    (key) => key !== "name" && key !== "phone" && key !== "email",
  );
  if (unknownFields.length > 0) {
    res.status(400).json({ error: `Unknown fields: ${unknownFields.join(", ")}` });
    return;
  }

  const { name, phone, email } = body;
  if (typeof name !== "string" || name.trim() === "") {
    res.status(400).json({ error: "A non-empty name is required" });
    return;
  }
  if (typeof phone !== "string" || phone.trim() === "") {
    res.status(400).json({ error: "A non-empty phone is required" });
    return;
  }
  if (email !== undefined && typeof email !== "string") {
    res.status(400).json({ error: "Email must be a string" });
    return;
  }

  // Prepare clean contact information after validation.
  const input: ContactInput = {
    name: name.trim(),
    phone: phone.trim(),
    ...(email === undefined ? {} : { email: (email as string).trim() }),
  };
  res.status(201).json(addContact(input));
}

// Handle requests to update only the contact fields provided.
export function patchContact(req: Request, res: Response): void {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    res.status(404).json({ error: "Contact not found" });
    return;
  }

  if (typeof req.body !== "object" || req.body === null || Array.isArray(req.body)) {
    res.status(400).json({ error: "Request body must be an object" });
    return;
  }

  const body = req.body as Record<string, unknown>;
  const unknownFields = Object.keys(body).filter(
    (key) => key !== "name" && key !== "phone" && key !== "email",
  );
  if (unknownFields.length > 0) {
    res.status(400).json({ error: `Unknown fields: ${unknownFields.join(", ")}` });
    return;
  }
  if (Object.keys(body).length === 0) {
    res.status(400).json({ error: "At least one contact field is required" });
    return;
  }

  if (body.name !== undefined &&
      (typeof body.name !== "string" || body.name.trim() === "")) {
    res.status(400).json({ error: "Name must be a non-empty string" });
    return;
  }
  if (body.phone !== undefined &&
      (typeof body.phone !== "string" || body.phone.trim() === "")) {
    res.status(400).json({ error: "Phone must be a non-empty string" });
    return;
  }
  if (body.email !== undefined && typeof body.email !== "string") {
    res.status(400).json({ error: "Email must be a string" });
    return;
  }

  // Build an object containing only the fields the user wants to change.
  const changes: ContactChanges = {
    ...(body.name === undefined ? {} : { name: (body.name as string).trim() }),
    ...(body.phone === undefined ? {} : { phone: (body.phone as string).trim() }),
    ...(body.email === undefined ? {} : { email: (body.email as string).trim() }),
  };
  const contact = updateContact(id, changes);
  if (!contact) {
    res.status(404).json({ error: "Contact not found" });
    return;
  }

  res.json(contact);
}

// Handle requests to delete an existing contact.
export function deleteContact(req: Request, res: Response): void {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || !removeContact(id)) {
    res.status(404).json({ error: "Contact not found" });
    return;
  }

  // Return status 204 to indicate successful deletion with no response body.
  res.status(204).end();
}
