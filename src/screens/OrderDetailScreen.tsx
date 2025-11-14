import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Divider, Text } from 'react-native-paper';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { OrdersStackParamList } from '@navigation/index';
import { PartRequestItem } from '@data/parts';
import { MOCK_TIME_ENTRIES, TimeEntryItem } from '@data/serviceTypes';

type Props = NativeStackScreenProps<OrdersStackParamList, 'OrderDetail'>;
type Order = {
  id: string;
  client: string;
  description: string;
  status: string;
  createdAt: string;
  dueDate: string;
  technician: string;
  notes: string;
};

type PartsRequest = {
  id: string;
  createdAt: string;
  requester: string;
  status: 'Aprovada' | 'Pendente' | 'Reprovada';
  items: PartRequestItem[];
  observations?: string;
};

const MOCK_ORDER: Order = {
  id: '1',
  client: 'Empresa A',
  description: 'Manutenção elétrica nas salas 3 e 4',
  status: 'Pendente',
  createdAt: '2025-01-01',
  dueDate: '2025-01-05',
  technician: 'Carlos Silva',
  notes: 'Verificar quadro de disjuntores antes de iniciar.'
};

const MOCK_REQUESTS: PartsRequest[] = [
  {
    id: 'REQ-2301',
    createdAt: '2025-01-03',
    requester: 'Carlos Silva',
    status: 'Aprovada',
    items: [
      { id: '1', code: 'PT-001', name: 'Disjuntor 20A', stock: 18, quantity: 2 },
      { id: '6', code: 'PT-006', name: 'Conector RJ45', stock: 320, quantity: 12 }
    ],
    observations: 'Solicitação aprovada pelo almoxarifado'
  },
  {
    id: 'REQ-2305',
    createdAt: '2025-01-04',
    requester: 'Maria Rocha',
    status: 'Pendente',
    items: [{ id: '4', code: 'PT-004', name: 'Lâmpada LED 12W', stock: 200, quantity: 8 }]
  }
];

type OrderDetailTabsParamList = {
  Info: undefined;
  Requests: undefined;
  TimeEntries: undefined;
};

const Tab = createMaterialTopTabNavigator<OrderDetailTabsParamList>();

const formatTimeEntryDate = (value: string) => {
  if (!value) return '';
  if (value.includes('-')) {
    const [year, month, day] = value.split('-');
    if (year && month && day) {
      return `${day}/${month}/${year}`;
    }
  }
  return value;
};

type OrderInfoTabProps = {
  order: Order;
  orderId: string;
};

const OrderInfoTab: React.FC<OrderInfoTabProps> = ({ order, orderId }) => {
  const navigation = useNavigation<NativeStackNavigationProp<OrdersStackParamList>>();

  return (
    <ScrollView contentContainerStyle={styles.infoContainer}>
      <Card style={styles.card}>
        <Card.Title title={order.client} subtitle={`Ordem #${order.id}`} />
        <Card.Content>
          <Text variant="titleSmall" style={styles.sectionTitle}>
            Descrição
          </Text>
          <Text style={styles.paragraph}>{order.description}</Text>

          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Status</Text>
              <Text>{order.status}</Text>
            </View>
            <View style={styles.column}>
              <Text style={styles.label}>Técnico</Text>
              <Text>{order.technician}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Criado em</Text>
              <Text>{order.createdAt}</Text>
            </View>
            <View style={styles.column}>
              <Text style={styles.label}>Prazo</Text>
              <Text>{order.dueDate}</Text>
            </View>
          </View>

          <Text variant="titleSmall" style={styles.sectionTitle}>
            Observações
          </Text>
          <Text>{order.notes}</Text>
        </Card.Content>
        <Card.Actions>
          <Button onPress={() => console.log('Atualizar status')} compact>
            Atualizar Status
          </Button>
          <Button onPress={() => console.log('Adicionar nota')} compact>
            Adicionar Nota
          </Button>
        </Card.Actions>
      </Card>
    </ScrollView>
  );
};

type PartsRequestsTabProps = {
  orderId: string;
  requests: PartsRequest[];
};

const PartsRequestsTab: React.FC<PartsRequestsTabProps> = ({ orderId, requests }) => {
  const navigation = useNavigation<NativeStackNavigationProp<OrdersStackParamList>>();

  return (
    <ScrollView contentContainerStyle={styles.requestsContainer}>
      <Button mode="contained" onPress={() => navigation.navigate('PartsRequest', { orderId })} style={styles.newRequest}>
        Nova requisição
      </Button>

      {requests.length === 0 ? (
        <Text style={styles.empty}>Nenhuma requisição registrada para esta ordem.</Text>
      ) : (
        requests.map(request => (
          <Card key={request.id} style={styles.requestCard}>
            <Card.Title title={`#${request.id}`} subtitle={`Em ${request.createdAt} • ${request.requester}`} />
            <Card.Content style={styles.requestContent}>
              <Text style={[styles.label, styles.requestStatus]}>Status: {request.status}</Text>
              <Divider style={styles.divider} />
              {request.items.map(item => (
                <View key={item.id} style={styles.requestItemRow}>
                  <Text style={styles.itemCode}>{item.code}</Text>
                  <Text style={styles.itemDesc}>{item.name}</Text>
                  <Text style={styles.itemQty}>Qtd: {item.quantity}</Text>
                </View>
              ))}
              {request.observations ? <Text style={styles.observations}>{request.observations}</Text> : null}
            </Card.Content>
          </Card>
        ))
      )}
    </ScrollView>
  );
};

type TimeEntriesTabProps = {
  orderId: string;
  entries: TimeEntryItem[];
};

const TimeEntriesTab: React.FC<TimeEntriesTabProps> = ({ orderId, entries }) => {
  const navigation = useNavigation<NativeStackNavigationProp<OrdersStackParamList>>();

  return (
    <ScrollView contentContainerStyle={styles.requestsContainer}>
      <Button mode="contained" onPress={() => navigation.navigate('TimeEntry', { orderId })} style={styles.newRequest}>
        Novo apontamento
      </Button>

      {entries.length === 0 ? (
        <Text style={styles.empty}>Nenhum apontamento de horas registrado.</Text>
      ) : (
        entries.map(entry => (
          <Card key={entry.id} style={styles.requestCard}>
            <Card.Title
              title={`${formatTimeEntryDate(entry.date)} • ${entry.startTime} - ${entry.endTime}`}
              subtitle={`${entry.serviceType.code} • ${entry.durationHours}h`}
            />
            <Card.Content style={styles.timeEntryContent}>
              <Text style={styles.itemDesc}>{entry.serviceType.description}</Text>
              {entry.notes ? <Text style={styles.observations}>{entry.notes}</Text> : null}
            </Card.Content>
          </Card>
        ))
      )}
    </ScrollView>
  );
};

export const OrderDetailScreen: React.FC<Props> = ({ route }) => {
  const { orderId } = route.params;

  const order = useMemo<Order>(() => ({ ...MOCK_ORDER, id: orderId }), [orderId]);
  const requests = useMemo<PartsRequest[]>(() => MOCK_REQUESTS, []);
  const timeEntries = useMemo<TimeEntryItem[]>(() => MOCK_TIME_ENTRIES, []);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarIndicatorStyle: { backgroundColor: '#1976d2' },
        tabBarLabelStyle: { fontSize: 13, textTransform: 'none' },
        tabBarStyle: { elevation: 0, backgroundColor: '#fff' }
      }}
    >
      <Tab.Screen
        name="Info"
        options={{ title: 'Detalhes' }}
        children={() => <OrderInfoTab order={order} orderId={orderId} />}
      />
      <Tab.Screen
        name="Requests"
        options={{ title: 'Requisições' }}
        children={() => <PartsRequestsTab orderId={orderId} requests={requests} />}
      />
      <Tab.Screen
        name="TimeEntries"
        options={{ title: 'Horas' }}
        children={() => <TimeEntriesTab orderId={orderId} entries={timeEntries} />}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  infoContainer: { padding: 12 },
  requestsContainer: { padding: 12, gap: 10 },
  card: { borderRadius: 12, overflow: 'hidden' },
  sectionTitle: { marginBottom: 6, marginTop: 12 },
  paragraph: { marginBottom: 4, lineHeight: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  column: { flex: 1 },
  label: { fontSize: 12, color: '#616161', marginBottom: 2, textTransform: 'uppercase' },
  newRequest: { alignSelf: 'flex-start' },
  empty: { textAlign: 'center', color: '#757575', marginTop: 24 },
  requestCard: { borderRadius: 10 },
  requestContent: { gap: 6 },
  requestStatus: { marginBottom: 4 },
  divider: { marginVertical: 4 },
  requestItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  itemCode: { fontWeight: '600', fontSize: 12, width: '25%' },
  itemDesc: { flex: 1, fontSize: 12, paddingHorizontal: 4 },
  itemQty: { fontSize: 12, width: 60, textAlign: 'right' },
  observations: { fontSize: 12, color: '#424242', marginTop: 6 },
  timeEntryContent: { gap: 4 }
});

