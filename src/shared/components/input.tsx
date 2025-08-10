import { Text, TextInput, View, TextInputProps } from 'react-native';
interface Props extends TextInputProps {
  placeholder: string;
  label: string;
  suffixIcon?: React.ReactNode;
  prefixIcon?: React.ReactNode;
  error?: string;
}

export function Input(props: Props) {
  const { placeholder, label, suffixIcon, prefixIcon, error, ...rest } = props;
  return (
    <View className={`gap-2 `}>
      <Text className="text-lg font-medium">{label}</Text>
      <View
        className={`h-14 flex-row items-center gap-2 rounded-lg bg-gray-100 px-4 ${error ? 'border-[1px] border-red-500' : ''}`}>
        {prefixIcon}
        <TextInput placeholder={placeholder} className="flex-1" {...rest} />
        {suffixIcon}
      </View>
      {props.error && <Text className="text-xs text-red-500">{props.error}</Text>}
    </View>
  );
}
