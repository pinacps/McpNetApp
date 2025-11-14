import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Button, Card, Chip, Text } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { OrdersStackParamList } from '@navigation/index';

type Props = NativeStackScreenProps<OrdersStackParamList, 'OrdersList'>;

type Order = {
  id: string;
  client: string;
  description: string;
  status: 'Pendente' | 'Em andamento' | 'Concluída';
};

const MOCK_ORDERS: Order[] = [
  { id: '1', client: 'Empresa A', description: 'Manutenção elétrica', status: 'Pendente' },
  { id: '2', client: 'Empresa B', description: 'Instalação de rede', status: 'Em andamento' }
];

const getStatusColor = (status: Order['status']) => {
  switch (status) {
    case 'Pendente':
      return '#fbc02d';
    case 'Em andamento':
      return '#1976d2';
    case 'Concluída':
      return '#388e3c';
    default:
      return '#757575';
  }
};

export const OrdersListScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={MOCK_ORDERS}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Button
            icon="home"
            mode="text"
            onPress={() => navigation.getParent()?.navigate('Home')}
            style={styles.headerButton}
          >
            Voltar para Home
          </Button>
        }
        renderItem={({ item }) => (
          <Card style={styles.card} onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}>
            <Card.Title title={item.client} subtitle={item.description} />
            <Card.Content>
              <Chip style={[styles.chip, { backgroundColor: getStatusColor(item.status) }]} textStyle={styles.chipText}>
                {item.status}
              </Chip>
            </Card.Content>
          </Card>
        )}
        ListFooterComponent={
          <Button mode="outlined" onPress={() => console.log('Nova ordem')}>
            Nova Ordem
          </Button>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  listContent: { padding: 16, gap: 16 },
  card: { borderRadius: 8 },
  headerButton: { alignSelf: 'flex-start', marginBottom: 8 },
  chip: { alignSelf: 'flex-start', marginTop: 8 },
  chipText: { color: '#ffffff', fontWeight: 'bold' }
});

