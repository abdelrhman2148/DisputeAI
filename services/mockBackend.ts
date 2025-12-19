import { Case, CaseStatus, PaymentStatus, ReasonCode } from '../types';

const STORAGE_KEY = 'disputeai_cases';

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getCases = async (): Promise<Case[]> => {
  await delay(300);
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getCaseById = async (id: string): Promise<Case | undefined> => {
  await delay(200);
  const cases = await getCases();
  return cases.find(c => c.id === id);
};

export const createCase = async (newCase: Omit<Case, 'id' | 'createdAt' | 'status' | 'paymentStatus' | 'evidenceList'>): Promise<Case> => {
  await delay(500);
  const cases = await getCases();
  
  const created: Case = {
    ...newCase,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
    status: CaseStatus.DRAFT,
    paymentStatus: PaymentStatus.UNPAID,
    evidenceList: [],
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([created, ...cases]));
  return created;
};

export const updateCase = async (id: string, updates: Partial<Case>): Promise<Case> => {
  await delay(300);
  const cases = await getCases();
  const index = cases.findIndex(c => c.id === id);
  
  if (index === -1) throw new Error("Case not found");

  const updatedCase = { ...cases[index], ...updates };
  cases[index] = updatedCase;
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
  return updatedCase;
};

export const simulatePayment = async (id: string): Promise<Case> => {
  await delay(1500); // Simulate Stripe processing time
  return updateCase(id, { paymentStatus: PaymentStatus.PAID });
};
