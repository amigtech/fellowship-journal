export interface Room {
  id: string;
  roomNumber: string;
  numberOfBedSpaces: number;
  pricePerSession: number;
}

export interface Tenant {
  id: string;
  name: string;
  phoneNumber: string;
  school: string;
  nextOfKinContact: string;
}

export interface Allocation {
  id: string;
  tenantId: string;
  roomId: string;
  bedSpaceNumber: number;
  startDate: string;
  endDate: string;
}

export interface RentPayment {
  id: string;
  tenantId: string;
  amount: number;
  paymentDate: string;
}

export const sampleRoom: Room = {
  id: "ROOM001",
  roomNumber: "Room 1",
  numberOfBedSpaces: 2,
  pricePerSession: 120000,
};

export const sampleTenant: Tenant = {
  id: "TENANT001",
  name: "Ahmad Musa",
  phoneNumber: "08012345678",
  school: "Sule Lamido University",
  nextOfKinContact: "08098765432",
};

export const sampleAllocation: Allocation = {
  id: "ALLOC001",
  tenantId: "TENANT001",
  roomId: "ROOM001",
  bedSpaceNumber: 1,
  startDate: "2026-12-01",
  endDate: "2027-11-30",
};

export const sampleRentPayment: RentPayment = {
  id: "PAY001",
  tenantId: "TENANT001",
  amount: 60000,
  paymentDate: "2026-12-05",
};
