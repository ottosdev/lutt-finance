import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Input } from '~/shared/components/input';
import { AntDesign, FontAwesome } from '@expo/vector-icons';
import { Controller, useForm } from 'react-hook-form';
import { useState } from 'react';
import { CustomButton } from '~/shared/components/button';
import { CustomDropDown } from '~/shared/components/dropdown';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { maskMoney } from '~/shared/util/money-formatter';
import { TabActions, useNavigation } from '@react-navigation/native';
import { toast } from 'sonner-native';
import { NewTransaction } from '~/core/services/transaction-service';
import { useAddTransaction } from '~/core/hooks/transaction/useAddTransaction';

type TransactionForm = {
  name: string;
  amount: string;
  category: string;
  type: 'income' | 'outcome';
  date: Date;
};

export default function NewFinance() {
  const insets = useSafeAreaInsets();
  const [transactionType, setTransactionType] = useState<'income' | 'outcome'>('income');
  const [isFocus, setIsFocus] = useState(false);
  const navigate = useNavigation();
  const { addTransaction, loading } = useAddTransaction();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TransactionForm>();

  const onSubmit = async (form: TransactionForm) => {
    const amount = Number(form.amount.replace(/\D/g, '')) / 100;
    const ok = await addTransaction({
      name: form.name,
      amount,
      category: form.category,
      type: transactionType,
      date: new Date(),
    });

    if (ok) {
      reset();
      navigate.dispatch(TabActions.jumpTo('Home'));
    }
  };

  function handleTransactionType(type: 'income' | 'outcome') {
    setTransactionType(type);
  }

  const data = [
    { label: 'Alimentação', value: 'Alimentação' },
    { label: 'Transporte', value: 'Transporte' },
    { label: 'Saúde', value: 'Saúde' },
    { label: 'Lazer', value: 'Lazer' },
    { label: 'Educação', value: 'Educação' },
    { label: 'Outros', value: 'Outros' },
  ];

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={insets.top + 20}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View>
          <Text className="text-2xl font-medium">Nova Transação</Text>

          <View className="mt-4 gap-4">
            <View className="flex-row justify-between gap-2">
              <TouchableOpacity
                className={`${transactionType === 'income' ? 'bg-violet-500' : 'bg-gray-400'} h-14 flex-1 items-center justify-center rounded-lg p-2`}
                onPress={() => handleTransactionType('income')}>
                <Text className="items-center justify-center text-lg text-white">Entrada</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleTransactionType('outcome')}
                className={`${transactionType === 'outcome' ? 'bg-violet-500' : 'bg-gray-400'} h-14 flex-1 items-center justify-center rounded-lg p-2`}>
                <Text className="items-center justify-center text-lg text-white">Saída</Text>
              </TouchableOpacity>
            </View>

            <Controller
              control={control}
              rules={{
                required: true,
              }}
              render={({ field: { onChange, value } }) => (
                <Input
                  prefixIcon={<AntDesign name="user" size={24} />}
                  label="Nome"
                  onChangeText={onChange}
                  value={value}
                  placeholder="Digite o nome"
                  error={errors.name ? 'Nome é obrigatório' : undefined}
                />
              )}
              name="name"
            />

            <Controller
              control={control}
              rules={{
                required: true,
              }}
              render={({ field: { onChange, value } }) => (
                <Input
                  prefixIcon={<FontAwesome name="money" size={24} />}
                  label="Valor"
                  keyboardType="numeric"
                  onChangeText={(text) => {
                    const masked = maskMoney(text);
                    onChange(masked);
                  }}
                  value={value}
                  placeholder="Digite o valor"
                  error={errors.amount ? 'Valor é obrigatório' : undefined}
                />
              )}
              name="amount"
            />

            <Controller
              control={control}
              rules={{
                required: true,
              }}
              render={({ field: { onChange, value } }) => (
                <CustomDropDown
                  label="Categoria"
                  data={data}
                  value={value}
                  setValue={onChange}
                  isFocus={isFocus}
                  setIsFocus={setIsFocus}
                  error={errors.category ? 'Categoria é obrigatória' : undefined}
                />
              )}
              name="category"
            />

            <CustomButton
              loading={loading}
              onPress={handleSubmit(onSubmit)}
              title="Enviar"
              icon={<FontAwesome name="check" size={20} color="white" />}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
