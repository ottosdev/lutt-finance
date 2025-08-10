import { Text, View, TouchableOpacity } from 'react-native';
import { formatMoney } from '../util/money-formatter';
import {AntDesign} from '@expo/vector-icons'
import { Transaction } from '~/core/services/transaction-service';

type FinanceCardProps = {
  data: Transaction;
  onDelete: (id: string) => void;
};

export function FinanceCard({ data, onDelete }: FinanceCardProps) {
  const { name, amount, category, type } = data;
  const isOutcome = type === 'outcome';
  return (
    <View className=" gap-3 rounded-lg bg-white p-4 shadow-sm">
      <View className='flex-row justify-between items-center'>
        <Text className="text-md font-medium">{name}</Text>
        <TouchableOpacity onPress={() => {onDelete(data.id!)}}>
          <AntDesign name="delete" size={20} className="text-pink-500" />
        </TouchableOpacity>
      </View>
      <View className="flex flex-row items-center justify-between">
        <Text className="text-sm text-gray-500">{category}</Text>
        <Text className={`text-lg text-gray-500 ${isOutcome ? 'text-red-500' : 'text-green-500'}`}>
          {formatMoney(Number(amount))}
        </Text>
      </View>
    </View>
  );
}
