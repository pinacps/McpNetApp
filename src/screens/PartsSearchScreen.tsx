import React, { useMemo, useState } from 'react';
import { FlatList, Keyboard, StyleSheet, View } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Card, Text, TextInput } from 'react-native-paper';

import { OrdersStackParamList } from '@navigation/index';
import { MOCK_PARTS, Part, PartRequestItem } from '@data/parts';

type Props = NativeStackScreenProps<OrdersStackParamList, 'PartsSearch'>;

export const PartsSearchScreen: React.FC<Props> = ({ route, navigation }) => {
  const { orderId, currentItems } = route.params;
  const preservedItems: PartRequestItem[] = (currentItems as PartRequestItem[] | undefined) ?? [];
  const [searchTerm, setSearchTerm] = useState('');

  const filteredParts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) {
      return MOCK_PARTS;
    }
    return MOCK_PARTS.filter(
      part => part.code.toLowerCase().includes(term) || part.name.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  const handleSelect = (part: Part) => {
    Keyboard.dismiss();
    navigation.dispatch(state => {
      const routesWithoutSearch = state.routes.slice(0, -1);
      const updatedRoutes = routesWithoutSearch.map(route =>
        route.name === 'PartsRequest'
          ? {
              ...route,
              params: {
                ...(route.params ?? {}),
                orderId,
                selectedPart: part,
                existingItems: preservedItems
              }
            }
          : route
      );

      return CommonActions.reset({
        ...state,
        routes: updatedRoutes,
        index: updatedRoutes.length - 1
      });
    });
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <TextInput
            label="Buscar peça (código ou nome)"
            value={searchTerm}
            onChangeText={setSearchTerm}
            mode="outlined"
            autoCapitalize="characters"
          />
        </Card.Content>
      </Card>

      <FlatList
        data={filteredParts}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Card style={styles.partCard}>
            <Card.Title title={`${item.code} - ${item.name}`} subtitle={`Estoque: ${item.stock}`} />
            <Card.Actions>
              <Button mode="contained" onPress={() => handleSelect(item)}>
                Selecionar
              </Button>
            </Card.Actions>
          </Card>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma peça encontrada. Ajuste a pesquisa.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 10, paddingTop: 6, backgroundColor: '#f5f5f5' },
  card: { marginBottom: 10 },
  listContent: { gap: 6, paddingBottom: 16 },
  partCard: { borderRadius: 8 },
  emptyText: { textAlign: 'center', color: '#616161', marginTop: 6, fontSize: 11 }
});

