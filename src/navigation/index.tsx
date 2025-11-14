import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { View } from 'react-native';
import { Text } from 'react-native-paper';

import { AuthContext } from '@context/AuthContext';
import { LoginScreen } from '@screens/LoginScreen';
import { OrdersListScreen } from '@screens/OrdersListScreen';
import { OrderDetailScreen } from '@screens/OrderDetailScreen';
import { NewOrderScreen } from '@screens/NewOrderScreen';
import { SettingsScreen } from '@screens/SettingsScreen';
import { HomeScreen } from '@screens/HomeScreen';
import { PartsRequestScreen } from '@screens/PartsRequestScreen';
import { PartsSearchScreen } from '@screens/PartsSearchScreen';
import { TimeEntryScreen } from '@screens/TimeEntryScreen';
import { TimeEntrySearchScreen } from '@screens/TimeEntrySearchScreen';
import { Part, PartRequestItem } from '@data/parts';
import { ServiceType, TimeEntryItem } from '@data/serviceTypes';

export type OrdersStackParamList = {
  OrdersList: undefined;
  OrderDetail: { orderId: string };
  PartsRequest: { orderId: string; selectedPart?: Part; existingItems?: PartRequestItem[] };
  PartsSearch: { orderId: string; currentItems?: PartRequestItem[] };
  TimeEntry: {
    orderId: string;
    selectedServiceType?: ServiceType;
    existingEntries?: TimeEntryItem[];
    parentKey?: string;
  };
  TimeEntrySearch: { orderId: string; currentEntries?: TimeEntryItem[]; parentKey: string };
};

type DrawerParamList = {
  Home: undefined;
  OrdersStack: undefined;
  NewOrder: undefined;
  Settings: undefined;
};

const OrdersStack = createNativeStackNavigator<OrdersStackParamList>();
const AuthStack = createNativeStackNavigator();
const Drawer = createDrawerNavigator<DrawerParamList>();

const DrawerContent: React.FC<DrawerContentComponentProps> = props => {
  const { signOut, user } = useContext(AuthContext);

  return (
    <DrawerContentScrollView {...props}>
      <View style={{ padding: 16 }}>
        <Text variant="titleMedium">{user?.name}</Text>
        <Text variant="bodySmall" style={{ marginBottom: 16 }}>
          {user?.email}
        </Text>
      </View>
      <DrawerItem label="Início" onPress={() => props.navigation.navigate('Home')} />
      <DrawerItem label="Ordens de Serviço" onPress={() => props.navigation.navigate('OrdersStack')} />
      <DrawerItem label="Nova Ordem" onPress={() => props.navigation.navigate('NewOrder')} />
      <DrawerItem label="Configurações" onPress={() => props.navigation.navigate('Settings')} />
      <DrawerItem label="Sair" onPress={signOut} />
    </DrawerContentScrollView>
  );
};

const OrdersStackNavigator = () => (
  <OrdersStack.Navigator>
    <OrdersStack.Screen name="OrdersList" component={OrdersListScreen} options={{ title: 'Ordens de Serviço' }} />
    <OrdersStack.Screen name="OrderDetail" component={OrderDetailScreen} options={{ title: 'Detalhes da Ordem' }} />
    <OrdersStack.Screen name="PartsRequest" component={PartsRequestScreen} options={{ title: 'Requisição de Peças' }} />
    <OrdersStack.Screen name="PartsSearch" component={PartsSearchScreen} options={{ title: 'Pesquisar Peças' }} />
    <OrdersStack.Screen name="TimeEntry" component={TimeEntryScreen} options={{ title: 'Apontar Horas' }} />
    <OrdersStack.Screen
      name="TimeEntrySearch"
      component={TimeEntrySearchScreen}
      options={{ title: 'Tipos de Serviço' }}
    />
  </OrdersStack.Navigator>
);

const AuthenticatedNavigator: React.FC = () => {
  return (
    <Drawer.Navigator drawerContent={props => <DrawerContent {...props} />}>
      <Drawer.Screen name="Home" component={HomeScreen} options={{ title: 'Início' }} />
      <Drawer.Screen
        name="OrdersStack"
        component={OrdersStackNavigator}
        options={{ headerShown: false, title: 'Ordens de Serviço' }}
      />
      <Drawer.Screen name="NewOrder" component={NewOrderScreen} options={{ title: 'Nova Ordem' }} />
      <Drawer.Screen name="Settings" component={SettingsScreen} options={{ title: 'Configurações' }} />
    </Drawer.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  const { user } = useContext(AuthContext);

  return (
    <NavigationContainer>
      {user ? (
        <AuthenticatedNavigator />
      ) : (
        <AuthStack.Navigator>
          <AuthStack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        </AuthStack.Navigator>
      )}
    </NavigationContainer>
  );
};

