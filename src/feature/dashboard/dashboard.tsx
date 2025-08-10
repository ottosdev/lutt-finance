import { ActivityIndicator, FlatList, Platform, Text, View } from 'react-native';
import { toast } from 'sonner-native';
import { useGetTransactions } from '~/core/hooks/transaction/useGetTransaction';
import { removeTransaction } from '~/core/services/transaction-service';
import { FinanceCard } from '~/shared/components/finance-card';
// import DateTimePicker from '@react-native-community/datetimepicker';

type Range = { startDate: DateType | null; endDate: DateType | null };
import DateTimePicker, {
  DateType,
  useDefaultClassNames,
  useDefaultStyles,
} from 'react-native-ui-datepicker';

import { useState } from 'react';
export default function Dashboard() {
  const [filter, setFilter] = useState<Range>({
    startDate: new Date(),
    endDate: new Date(),
  });
  const defaultClassNames = useDefaultClassNames();
  const defaultStyles = useDefaultStyles();
  const { transactions, loading } = useGetTransactions(filter);

  function handleDelete(id: string) {
    try {
      toast.info('Tem certeza que deseja deletar?', {
        action: {
          label: 'Deletar',
          onClick: async () => {
            toast.success('Transação removida com sucesso!');
            await removeTransaction(id);
          },
        },
      });
    } catch (error) {
      toast.error('Erro ao remover transação');
    }
  }

  return (
    <View className="relative flex-1">

      <DateTimePicker
        mode="range"
        locale="pt-BR"
        classNames={{
          ...defaultClassNames,
          today: 'border-violet-400', 
          selected: 'bg-violet-300 border-violet-900', 
          selected_label: 'text-black', 
          day: `${defaultClassNames.day} hover:bg-amber-100`, 
          range_fill: 'bg-violet-200',
        }}
        weekdaysFormat='short'
        startDate={filter.startDate}
        endDate={filter.endDate}
        onChange={({ startDate, endDate }) => {
          const nextStart = startDate ?? filter.startDate;
          const nextEnd = endDate ?? filter.endDate ?? startDate ?? filter.startDate;

          if (nextStart && nextEnd && new Date(nextEnd as Date) < new Date(nextStart as Date)) {
            toast.error('A data final não pode ser menor que a data inicial');
            setFilter({ startDate: nextStart, endDate: nextStart });
            return;
          }


          setFilter({ startDate: nextStart ?? null, endDate: nextEnd ?? null });
        }}
      />

      {loading ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          className="pt-4"
          
          data={transactions}
          contentContainerStyle={{ paddingBottom: 120, paddingTop: 8 }}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id!}
          renderItem={({ item }) => <FinanceCard data={item} onDelete={handleDelete} />}
          ItemSeparatorComponent={() => <View style={{ height: 10}} />}

          ListEmptyComponent={() => (
            <Text className="text-center text-lg font-thin">Nenhuma transação encontrada</Text>
          )}
        />
      )}
    </View>
  );
}
