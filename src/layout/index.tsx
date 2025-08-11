import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { Header } from '~/shared/components/header';
type LayoutProps = { children: React.ReactNode };
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Toaster } from 'sonner-native';
import { StatusBarUnderlay } from '~/shared/components/status-bar-undeline';
export default function Layout({ children }: LayoutProps) {
  return (
    <SafeAreaView className="flex-1 bg-violet-100" edges={['left', 'right', 'bottom']}>
      <StatusBar translucent style="light" />
 <StatusBarUnderlay color="#7c3aed" />
      <Header />

      <View className="-mt-2 flex-1 rounded-t-2xl bg-violet-100 px-5 pt-16">{children}</View>
      <Toaster duration={3000} position="top-center" richColors />
    </SafeAreaView>
  );
}
