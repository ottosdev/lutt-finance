import { Text, View } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { formatMoney } from '../util/money-formatter';

type MoneyCardProps = {
  type: 'income' | 'outcome' | 'total';
  amount: number;
  width?: number; 
};

export function MoneyCard({ type, width, amount }: MoneyCardProps) {
  const configCard = {
    income: {
      title: 'Entrada',
      css: 'border-l-[8px] border-green-500 bg-white',
      icon: <AntDesign name="arrowup" size={24} color="green" />,
    },
    outcome: {
      title: 'Saída',
      css: 'border-l-[8px] border-red-500 bg-white',
      icon: <AntDesign name="arrowdown" size={24} color="red" />,
    },
    total: {
      title: 'Total',
      css: 'border-l-[8px] border-gray-500 bg-white',
      icon: <AntDesign name="minus" size={24} color="gray" />,
    },
  };

  return (
    <View
      className={`flex flex-row items-center justify-between rounded-lg bg-white px-4 py-8 shadow  ${configCard[type].css}`}
        style={{ width: width }}
      >
      <Text className="text-lg font-semibold">{configCard[type].title}</Text>
      <View className="flex flex-row items-end justify-end gap-2 ">
        <Text className="text-lg font-semibold">{formatMoney(amount)}</Text>
        {configCard[type].icon}
      </View>
    </View>
  );
}
