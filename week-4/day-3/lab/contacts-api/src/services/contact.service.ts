import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import type { Contact, ContactChanges, ContactInput } from "../types.js";

// Define where contact records will be stored as a JSON file.
const dataFile = resolve(process.cwd(), ".data", "contacts.json");

// Check whether a value has the required structure of a contact.
function isContact(value: unknown): value is Contact {
  if (typeof value !== "object" || value === null) return false;

  const contact = value as Record<string, unknown>;
  return (
    typeof contact.id === "number" &&
    typeof contact.name === "string" &&
    typeof contact.phone === "string" &&
    (contact.email === undefined || typeof contact.email === "string")
  );
}

// Read existing contacts from the JSON file when the application starts.
function loadContacts(): Contact[] {
  try {
    const parsed: unknown = JSON.parse(readFileSync(dataFile, "utf8"));
    return Array.isArray(parsed) ? parsed.filter(isContact) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      console.error("Could not load contacts:", error);
    }
    return [];
  }
}

// Load saved contacts into memory when this service is initialized.
const contacts = loadContacts();
// Find the next available ID so new contacts have unique identifiers.
let nextId = contacts.reduce((highest, contact) => Math.max(highest, contact.id), 0) + 1;

// Create the data folder if necessary and save contacts to the JSON file.
function saveContacts(): void {
  mkdirSync(dirname(dataFile), { recursive: true });
  writeFileSync(dataFile, JSON.stringify(contacts, null, 2), "utf8");
}

// Return all contacts or filter them using a search term.
export function listContacts(search?: string): Contact[] {
  if (!search) return [...contacts];

  const query = search.toLocaleLowerCase();
  return contacts.filter((contact) =>
    [contact.name, contact.phone, contact.email]
      .filter((value): value is string => typeof value === "string")
      .some((value) => value.toLocaleLowerCase().includes(query)),
  );
}

// Find and return one contact using its ID.
export function findContact(id: number): Contact | undefined {
  return contacts.find((contact) => contact.id === id);
}

// Create a new contact, save it and return the new record.
export function addContact(input: ContactInput): Contact {
  const contact: Contact = { id: nextId++, ...input };
  contacts.push(contact);
  saveContacts();
  return contact;
}

// Find a contact and update only the fields supplied.
export function updateContact(id: number, changes: ContactChanges): Contact | undefined {
  const contact = findContact(id);
  if (!contact) return undefined;

  if (changes.name !== undefined) contact.name = changes.name;
  if (changes.phone !== undefined) contact.phone = changes.phone;
  if (changes.email !== undefined) contact.email = changes.email;

  saveContacts();
  return contact;
}

// Find a contact, remove it from the list and save the updated data.
export function removeContact(id: number): boolean {
  const index = contacts.findIndex((contact) => contact.id === id);
  if (index === -1) return false;

  contacts.splice(index, 1);
  saveContacts();
  return true;
}
