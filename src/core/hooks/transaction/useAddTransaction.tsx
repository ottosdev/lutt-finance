import { useState } from 'react';
import { toast } from 'sonner-native';
import { createTransaction, NewTransaction } from '~/core/services/transaction-service';

export function useAddTransaction() {
  const [loading, setLoading] = useState(false);

  const addTransaction = async (transaction: NewTransaction) => {
    setLoading(true);

    try {
      await createTransaction(transaction);
      toast.success('Transação adicionada com sucesso!');
      return true
    } catch (err) {
      toast.error('Erro ao adicionar transação');
      return false
    } finally {
      setLoading(false);
    }
  };

  return { loading, addTransaction };
}
