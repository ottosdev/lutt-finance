import { useEffect, useState } from "react";
import { getTransactions, subscribeToTransactions, Transaction } from "../../services/transaction-service";
import { useTransactionStore } from "~/core/store/transaction.store";

export type DateFilter = {
  startDate: Date;
  endDate: Date;
}

export function useGetTransactions(filter: any) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const { transactionHeader, setTransactionHeader } = useTransactionStore();


  function calculateTransactionHeader(transactions: Transaction[]) {
    const amounts = transactions.reduce(
      (acc, tx) => {
        if (tx.type === "income") {
          acc.income += tx.amount;
        } else {
          acc.outcome += tx.amount;
        }
        acc.total = acc.income - acc.outcome;
        return acc;
      },
      { income: 0, outcome: 0, total: 0 }
    );

    setTransactionHeader(amounts);
  }

  useEffect(() => {
    const fetchTransactions = async () => {
      const data = await getTransactions(filter);

      if (data) {
        setTransactions(data);
        calculateTransactionHeader(data);
      }
      setLoading(false);
    };

    fetchTransactions();
    const unsubscribe = subscribeToTransactions(filter,transaction => {
      calculateTransactionHeader(transaction);
      setTransactions(transaction);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [filter?.startDate?.getTime(), filter?.endDate?.getTime()]);

  return { transactions, loading };
}
