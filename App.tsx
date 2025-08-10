import './global.css';
import { NavigationStack } from '~/core/routes/tab-routes';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationStack />
    </GestureHandlerRootView>
  );
}
