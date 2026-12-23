// Describe the structure of a contact stored by the application.
export interface Contact {
  id: number;
  name: string;
  phone: string;
  email?: string;
}

// Describe the information required when creating a contact.
export interface ContactInput {
  name: string;
  phone: string;
  email?: string;
}

// Partial makes every ContactInput field optional for updates.
export type ContactChanges = Partial<ContactInput>;
