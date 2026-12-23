export interface Contact {
  id: number;
  name: string;
  phone: string;
  email?: string;
}

export interface ContactInput {
  name: string;
  phone: string;
  email?: string;
}

export type ContactChanges = Partial<ContactInput>;
