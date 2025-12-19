export enum CaseStatus {
  DRAFT = 'DRAFT',
  GENERATING = 'GENERATING',
  READY = 'READY',
  SUBMITTED = 'SUBMITTED'
}

export enum PaymentStatus {
  UNPAID = 'UNPAID',
  PAID = 'PAID'
}

export enum ReasonCode {
  FRAUD_10_4 = '10.4 - Other Fraud (Visa)',
  NOT_RECEIVED_13_1 = '13.1 - Merchandise Not Received (Visa)',
  NOT_AS_DESCRIBED_13_3 = '13.3 - Not as Described (Visa)',
  CANCELLED_RECURRING = 'Cancelled Recurring Transaction',
  GENERAL_DISPUTE = 'General Dispute'
}

export interface Case {
  id: string;
  orderId: string;
  customerName: string;
  amount: number;
  date: string; // ISO string
  reasonCode: ReasonCode;
  processor: 'Stripe' | 'Shopify' | 'PayPal';
  status: CaseStatus;
  paymentStatus: PaymentStatus;
  generatedDefense?: string;
  createdAt: string;
  evidenceList: string[];
}

export interface User {
  id: string;
  email: string;
  plan: 'FREE' | 'PRO';
}
