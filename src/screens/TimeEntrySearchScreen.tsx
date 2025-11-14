import React, { useMemo, useState } from 'react';
import { FlatList, Keyboard, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Card, Text, TextInput } from 'react-native-paper';

import { OrdersStackParamList } from '@navigation/index';
import { SERVICE_TYPES, ServiceType, TimeEntryItem } from '@data/serviceTypes';

type Props = NativeStackScreenProps<OrdersStackParamList, 'TimeEntrySearch'>;

export const TimeEntrySearchScreen: React.FC<Props> = ({ route, navigation }) => {
  const { orderId, currentEntries, parentKey } = route.params;
  const preservedEntries: TimeEntryItem[] = (currentEntries as TimeEntryItem[] | undefined) ?? [];

  const [searchTerm, setSearchTerm] = useState('');

  const filteredTypes = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) {
      return SERVICE_TYPES;
    }
    return SERVICE_TYPES.filter(
      type => type.code.toLowerCase().includes(term) || type.description.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  const handleSelect = (serviceType: ServiceType) => {
    Keyboard.dismiss();
    navigation.navigate({
      key: parentKey,
      name: 'TimeEntry',
      merge: true,
      params: { orderId, selectedServiceType: serviceType, existingEntries: preservedEntries }
    });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <TextInput
            label="Buscar tipo de serviço"
            value={searchTerm}
            onChangeText={setSearchTerm}
            mode="outlined"
            autoCapitalize="characters"
          />
        </Card.Content>
      </Card>

      <FlatList
        data={filteredTypes}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Card style={styles.itemCard}>
            <Card.Title title={`${item.code}`} subtitle={item.description} />
            <Card.Actions>
              <Button mode="contained" onPress={() => handleSelect(item)}>
                Selecionar
              </Button>
            </Card.Actions>
          </Card>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum tipo encontrado.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 10, paddingTop: 6, backgroundColor: '#f5f5f5' },
  card: { marginBottom: 10 },
  listContent: { gap: 6, paddingBottom: 16 },
  itemCard: { borderRadius: 8 },
  empty: { textAlign: 'center', color: '#616161', marginTop: 12, fontSize: 12 }
});


