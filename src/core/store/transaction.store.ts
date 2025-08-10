// store/transaction-store.ts
import { create } from 'zustand';

type TransactionHeader = {
  income: number;
  outcome: number;
  total: number;
};

type TransactionStore = {
  transactionHeader: TransactionHeader;
  setTransactionHeader: (header: TransactionHeader) => void;
};

export const useTransactionStore = create<TransactionStore>((set) => ({
  transactionHeader: {
    income: 0,
    outcome: 0,
    total: 0,
  },
  setTransactionHeader: (header) => set({ transactionHeader: header }),
}));