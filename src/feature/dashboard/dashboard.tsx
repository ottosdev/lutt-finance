import { ActivityIndicator, FlatList, Modal, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import { toast } from 'sonner-native';
import UIDatePicker, { useDefaultClassNames } from 'react-native-ui-datepicker';

import { useGetTransactions } from '~/core/hooks/transaction/useGetTransaction';
import { removeTransaction } from '~/core/services/transaction-service';
import { FinanceCard } from '~/shared/components/finance-card';

type Range = { startDate: Date | null; endDate: Date | null };

export default function Dashboard() {
  const [filter, setFilter] = useState<Range>({
    startDate: new Date(),
    endDate: new Date(),
  });
  const [pickerOpen, setPickerOpen] = useState(false);
  const [tempRange, setTempRange] = useState<Range>(filter);
  const defaultClassNames = useDefaultClassNames();
  const { transactions, loading } = useGetTransactions(filter);

  function formatBR(d?: Date | null) {
    return d
      ? d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
      : '';
  }

  function handleOpenPicker() {
    setTempRange(filter);
    setPickerOpen(true);
  }

  function handleConfirmPicker() {
    let { startDate, endDate } = tempRange;

    if (startDate && !endDate) endDate = startDate;

    if (startDate && endDate && endDate < startDate) {
      toast.error('A data final não pode ser menor que a data inicial');
      endDate = startDate;
    }

    setFilter({ startDate: startDate ?? null, endDate: endDate ?? startDate ?? null });
    setPickerOpen(false);
  }

  async function handleDelete(id: string) {
    try {
      toast.info('Tem certeza que deseja deletar?', {
        action: {
          label: 'Deletar',
          onClick: async () => {
            await removeTransaction(id);
            toast.success('Transação removida com sucesso!');
          },
        },
      });
    } catch {
      toast.error('Erro ao remover transação');
    }
  }

  return (
    <View className="relative flex-1">
      <View className="flex-row gap-12 px-5 pt-4 justify-center shadow-violet-900 shadow">
        <TouchableOpacity onPress={handleOpenPicker} className='bg-violet-200 rounded-lg p-4 items-center flex-1'>
          <Text style={{ fontSize: 12, opacity: 0.7 }}>Clique para selecionar um período de datas</Text>
          <View className='flex-row gap-3 py-1'>
            <Text style={{ fontSize: 16 }}>Inicio: {formatBR(filter.startDate)}</Text>
            <Text style={{ fontSize: 16 }}>Fim: {formatBR(filter.endDate)}</Text>
          </View>
        </TouchableOpacity>
      </View>

      <Modal
        visible={pickerOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setPickerOpen(false)}>
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.35)' }}>
          <View
            className='bg-white rounded-t-2xl p-6'>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Pressable onPress={() => setPickerOpen(false)}>
                <Text style={{ fontSize: 16 }}>Cancelar</Text>
              </Pressable>
              <Pressable onPress={handleConfirmPicker}>
                <Text style={{ fontSize: 16, fontWeight: '600' }}>OK</Text>
              </Pressable>
            </View>

            <UIDatePicker
              mode="range"
              locale="pt-BR"
              startDate={tempRange.startDate ?? undefined}
              endDate={tempRange.endDate ?? undefined}
              onChange={({ startDate, endDate }) => {
                const start = startDate ? new Date(startDate as any) : null;
                const end = endDate ? new Date(endDate as any) : null;
                setTempRange({ startDate: start, endDate: end });
              }}
              classNames={{
                ...defaultClassNames,
                today: 'border-amber-500', 
                selected: 'bg-violet-300 border-violet-300', 
                selected_label: 'text-white', 
                day: `${defaultClassNames.day} hover:bg-violet-100`, 
                range_fill: 'bg-violet-200', 
              }}
              // opcionais
              weekdaysFormat="short"
            />
          </View>
        </View>
      </Modal>

      {/* Lista */}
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
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          ListEmptyComponent={() => (
            <Text className="text-center text-lg font-thin">Nenhuma transação encontrada</Text>
          )}
        />
      )}
    </View>
  );
}
