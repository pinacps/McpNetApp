import React, { useEffect, useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Card, IconButton, Text, TextInput } from 'react-native-paper';

import { OrdersStackParamList } from '@navigation/index';
import { MOCK_PARTS, Part, PartRequestItem } from '@data/parts';

type Props = NativeStackScreenProps<OrdersStackParamList, 'PartsRequest'>;

export const PartsRequestScreen: React.FC<Props> = ({ route, navigation }) => {
  const { orderId, selectedPart, existingItems } = route.params;

  const [code, setCode] = useState(selectedPart?.code ?? '');
  const [name, setName] = useState(selectedPart?.name ?? '');
  const [quantity, setQuantity] = useState('1');
  const [codeError, setCodeError] = useState<string | null>(null);

  const [selectedParts, setSelectedParts] = useState<PartRequestItem[]>(existingItems ?? []);

  useEffect(() => {
    if (selectedPart) {
      setCode(selectedPart.code);
      setName(selectedPart.name);
      setCodeError(null);
      navigation.setParams({ selectedPart: undefined });
    }
  }, [selectedPart, navigation, orderId]);

  useEffect(() => {
    navigation.setParams({ existingItems: selectedParts });
  }, [navigation, selectedParts]);

  const findPartByCode = (input: string) => {
    const normalized = input.trim().toUpperCase();
    return MOCK_PARTS.find(part => part.code.toUpperCase() === normalized);
  };

  const handleCodeBlur = () => {
    if (!code.trim()) {
      setName('');
      setCodeError(null);
      return;
    }
    const found = findPartByCode(code);
    if (found) {
      setName(found.name);
      setCode(found.code);
      setCodeError(null);
    } else {
      setName('');
      setCodeError('Peça não encontrada. Verifique o código ou utilize a pesquisa.');
    }
  };

  const handleAddCurrentPart = () => {
    const part = findPartByCode(code);
    if (!part) {
      setCodeError('Peça não encontrada. Informe um código válido ou pesquise.');
      return;
    }

    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    setSelectedParts(prev => {
      const existing = prev.find(item => item.id === part.id);
      if (existing) {
        return prev.map(item => (item.id === part.id ? { ...item, quantity: item.quantity + qty } : item));
      }
      return [...prev, { ...part, quantity: qty }];
    });

    setCode('');
    setName('');
    setQuantity('1');
    setCodeError(null);
    Keyboard.dismiss();
  };

  const handleQuantityChange = (partId: string, value: string) => {
    const numeric = value.replace(/[^0-9]/g, '');
    const qty = Math.max(1, parseInt(numeric, 10) || 1);
    setSelectedParts(prev => prev.map(item => (item.id === partId ? { ...item, quantity: qty } : item)));
  };

  const handleRemovePart = (partId: string) => {
    setSelectedParts(prev => prev.filter(item => item.id !== partId));
  };

  const handleSubmit = () => {
    console.log('Requisição de peças salva', {
      orderId,
      items: selectedParts
    });
    navigation.goBack();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Card style={styles.card}>
        <Card.Title
          title={`Ordem ${orderId}`}
          subtitle="Requisição de peças"
          titleStyle={styles.cardTitle}
          subtitleStyle={styles.cardSubtitle}
        />
        <Card.Content>
          <View style={styles.row}>
            <TextInput
              label="Código da peça"
              value={code}
              onChangeText={setCode}
              onBlur={handleCodeBlur}
              mode="outlined"
              autoCapitalize="characters"
              style={[styles.input, styles.flex]}
              error={!!codeError}
            />
            <Button
              mode="outlined"
              onPress={() => navigation.navigate('PartsSearch', { orderId, currentItems: selectedParts })}
              style={styles.searchButton}
            >
              Pesquisar
            </Button>
          </View>

          <TextInput label="Nome da peça" value={name} mode="outlined" editable={false} style={styles.input} />

          <View style={styles.row}>
            <TextInput
              label="Quantidade"
              value={quantity}
              onChangeText={value => setQuantity(value.replace(/[^0-9]/g, ''))}
              mode="outlined"
              keyboardType="number-pad"
              style={[styles.input, styles.quantityInput]}
            />
            <Button mode="contained" onPress={handleAddCurrentPart} style={styles.addButton}>
              Adicionar
            </Button>
          </View>

          {codeError ? <Text style={styles.error}>{codeError}</Text> : null}
        </Card.Content>
        </Card>

        <Text variant="titleMedium" style={styles.sectionTitle}>
          Itens selecionados
        </Text>

        {selectedParts.length === 0 ? (
          <Text style={styles.emptyText}>Nenhuma peça adicionada à requisição.</Text>
        ) : (
          selectedParts.map(item => (
            <View key={item.id} style={styles.selectedRow}>
              <View style={styles.rowHeader}>
                <Text style={styles.rowCode}>{item.code}</Text>
                <Text style={styles.rowQuantity}>Qtd: {item.quantity}</Text>
                <IconButton
                  icon="delete"
                  onPress={() => handleRemovePart(item.id)}
                  accessibilityLabel="Remover peça"
                  size={18}
                />
              </View>
              <Text style={styles.rowDescription}>{item.name}</Text>
            </View>
          ))
        )}

        <Button
          mode="contained"
          onPress={() => {
            Keyboard.dismiss();
            handleSubmit();
          }}
          disabled={selectedParts.length === 0}
          style={styles.submitButton}
        >
          Salvar requisição
        </Button>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#f5f5f5' },
  container: { flexGrow: 1, paddingHorizontal: 10, paddingTop: 6, paddingBottom: 20, backgroundColor: '#f5f5f5' },
  card: { marginBottom: 10 },
  cardTitle: { fontSize: 16 },
  cardSubtitle: { fontSize: 11 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  input: { marginBottom: 6 },
  flex: { flex: 1, marginRight: 6 },
  searchButton: { height: 42, justifyContent: 'center', paddingHorizontal: 8 },
  addButton: { height: 42, justifyContent: 'center', paddingHorizontal: 10 },
  sectionTitle: { marginBottom: 4, marginTop: 10, fontSize: 15 },
  emptyText: { textAlign: 'center', color: '#616161', marginTop: 6, fontSize: 11 },
  selectedRow: {
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#d0d0d0'
  },
  rowHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowCode: { fontWeight: '600', fontSize: 13 },
  rowQuantity: { fontSize: 12, color: '#4f4f4f' },
  rowDescription: { fontSize: 12, color: '#4f4f4f', marginTop: 2 },
  quantityInput: { width: 64, marginBottom: 0 },
  submitButton: { marginTop: 16 },
  error: { color: '#d32f2f', fontSize: 11 }
});

