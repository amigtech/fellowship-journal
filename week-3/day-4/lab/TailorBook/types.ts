export interface Customer {
  id: string;
  name: string;
  phoneNumber: string;
}

export interface Measurement {
  id: string;
  customerId: string;
  measurementName: string;
  measurementValue: number;
  dateTaken: string;
}

export type OrderStatus =
  "received" | "cutting" | "sewing" | "ready" | "collected";

export interface Order {
  id: string;
  customerId: string;
  styleDescription: string;
  price: number;
  dueDate: string;
  status: OrderStatus;
}

export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  paymentDate: string;
}

export const sampleCustomer: Customer = {
  id: "CUST001",
  name: "Aisha Bello",
  phoneNumber: "08012345678",
};

export const sampleMeasurement: Measurement = {
  id: "MEAS001",
  customerId: "CUST001",
  measurementName: "Waist",
  measurementValue: 30,
  dateTaken: "2026-12-17",
};

export const sampleOrder: Order = {
  id: "ORDER001",
  customerId: "CUST001",
  styleDescription: "Long gown",
  price: 25000,
  dueDate: "2026-12-25",
  status: "sewing",
};

export const samplePayment: Payment = {
  id: "PAY001",
  orderId: "ORDER001",
  amount: 10000,
  paymentDate: "2026-12-17",
};
