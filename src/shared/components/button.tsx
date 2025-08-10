import { ReactNode } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
type ButtonProps = {
  onPress: () => void;
  title: string;
  loading?: boolean;
  icon?: ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  disabled?: boolean;
};
export function CustomButton({ onPress, title, loading, icon, variant = 'primary', disabled }: ButtonProps) {
  const variantClasses = {
    primary: 'bg-violet-500',
    secondary: 'bg-gray-500',
    success: 'bg-green-500',
    danger: 'bg-red-500',
  };

  return (
    <TouchableOpacity disabled={disabled} onPress={onPress} className={`flex-row items-center justify-center gap-2 rounded-lg p-2 h-14 ${variantClasses[variant]}`}>
        {
            loading ? (
                <ActivityIndicator color="white" />
            ) : (
                <>
                    {icon}
                    <Text className="text-center text-lg font-semibold text-white">{title}</Text>
                </>
            )
        }
    </TouchableOpacity>
  );
}
