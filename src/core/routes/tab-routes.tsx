import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStaticNavigation } from '@react-navigation/native';
import 'react-native-gesture-handler';
import Dashboard from '~/feature/dashboard/dashboard';
import Layout from '~/layout';
import { BlurView } from 'expo-blur';
import { Feather } from '@expo/vector-icons';
import NewFinance from '~/feature/finance/new-finance';
const TabRoutes = createBottomTabNavigator({
  screenOptions: {
    headerShown: false,
    tabBarLabelStyle: { fontSize: 14, fontWeight: '300' },

    tabBarStyle: {
      backgroundColor: 'transparent',
      position: 'absolute',
      borderTopWidth: 0,
      elevation: 2,
      shadowOpacity: 0,
    },

    tabBarBackground: () => (
      <BlurView
        tint="light"
        intensity={50}
        style={{
          backgroundColor: 'white',
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
        }}
      />
    ),
  },
  screenLayout: ({ children }) => <Layout>{children}</Layout>,
  screens: {
    Home: {
      screen: Dashboard,
      options: {
        title: 'Inicio',
        headerShown: false,
        tabBarIcon: () => <Feather name="home" size={16} color="black" />,
      },
    },
    NewFinance: {
      screen: NewFinance,
      options: {
        title: 'Nova Transação',
        headerShown: false,
        tabBarIcon: () => <Feather name="plus" size={16} color="black" />,
      },
    },
  },
});

export const NavigationStack = createStaticNavigation(TabRoutes);
