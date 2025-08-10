import { View, Text, Image, ScrollView, useWindowDimensions } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MoneyCard } from './money-card';
import { useTransactionStore } from '~/core/store/transaction.store';

export function Header() {
  const { top } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { transactionHeader } = useTransactionStore();
  const CARD_W = width - 20 * 2;
  return (
    <View
      style={{ paddingTop: top }}
      className="bg-violet-300 px-5 pb-20"
    >
      <View className="mb-4 flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <Image
            className="h-12 w-12 rounded-lg"
            source={{ uri: 'https://avatars.githubusercontent.com/u/103395926?v=4' }}
          />
          <View>
            <Text className="text-base text-white/80">Olá,</Text>
            <Text className="text-xl font-semibold text-white">Otto de Souza</Text>
          </View>
        </View>

        <AntDesign name="logout" size={22} color="white" />
      </View>

      <View className="absolute -bottom-8 left-5 right-5 z-10 ">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={CARD_W + 20}
          contentContainerStyle={{ paddingRight: 20, gap: 20 }}>
          <MoneyCard type="income" width={CARD_W} amount={transactionHeader.income} />
          <MoneyCard type="outcome" width={CARD_W} amount={transactionHeader.outcome} />
          <MoneyCard type="total" width={CARD_W} amount={transactionHeader.total} />
        </ScrollView>
      </View>
    </View>
  );
}
