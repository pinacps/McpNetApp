import React, { useEffect, useMemo, useState } from 'react';
import { Keyboard, Platform, ScrollView, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Card, IconButton, Text, TextInput } from 'react-native-paper';
import DateTimePicker, { DateTimePickerAndroid, DateTimePickerEvent } from '@react-native-community/datetimepicker';

import { OrdersStackParamList } from '@navigation/index';
import { SERVICE_TYPES, ServiceType, TimeEntryItem } from '@data/serviceTypes';

type Props = NativeStackScreenProps<OrdersStackParamList, 'TimeEntry'>;

const timeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }
  return hours * 60 + minutes;
};

const calculateDuration = (start: string, end: string) => {
  const startMinutes = timeToMinutes(start);
  const endMinutes = timeToMinutes(end);
  if (startMinutes === null || endMinutes === null) {
    return null;
  }
  const diff = endMinutes - startMinutes;
  if (diff <= 0) {
    return null;
  }
  return diff / 60;
};

export const TimeEntryScreen: React.FC<Props> = ({ route, navigation }) => {
  const { orderId, selectedServiceType, existingEntries, parentKey } = route.params;

  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [serviceCode, setServiceCode] = useState(selectedServiceType?.code ?? '');
  const [serviceDescription, setServiceDescription] = useState(selectedServiceType?.description ?? '');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  const [entries, setEntries] = useState<TimeEntryItem[]>(existingEntries ?? []);
  const [iosDatePickerVisible, setIosDatePickerVisible] = useState(false);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());

  useEffect(() => {
    if (selectedServiceType) {
      setServiceCode(selectedServiceType.code);
      setServiceDescription(selectedServiceType.description);
      navigation.setParams({
        selectedServiceType: undefined,
        existingEntries: entries,
        parentKey: parentKey ?? route.key
      });
    }
  }, [selectedServiceType, navigation, entries, parentKey, route.key]);

  useEffect(() => {
    navigation.setParams({ existingEntries: entries, parentKey: parentKey ?? route.key });
  }, [navigation, entries, parentKey, route.key]);

  const findServiceTypeByCode = (code: string): ServiceType | undefined => {
    const normalized = code.trim().toUpperCase();
    return SERVICE_TYPES.find(type => type.code.toUpperCase() === normalized);
  };

  const formatDateInput = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    if (digits.length === 0) {
      return '';
    }
    if (digits.length <= 2) {
      return digits;
    }
    if (digits.length <= 4) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  };

  const formatTimeInput = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length === 0) {
      return '';
    }
    if (digits.length <= 2) {
      return digits;
    }
    return `${digits.slice(0, 2)}:${digits.slice(2)}`;
  };

  const formatDateForStorage = (value: string) => {
    const [day, month, year] = value.split('/');
    if (day && month && year) {
      return `${year}-${month}-${day}`;
    }
    return value;
  };

const formatDateForDisplay = (value: string) => {
  if (!value) return '';
  if (value.includes('-')) {
    const [year, month, day] = value.split('-');
    if (year && month && day) {
      return `${day}/${month}/${year}`;
    }
  }
  return value;
};

  const openDatePicker = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        mode: 'date',
        value: currentDate,
        onChange: (_event: DateTimePickerEvent, selectedDate?: Date) => {
          if (selectedDate) {
            setCurrentDate(selectedDate);
            const day = String(selectedDate.getDate()).padStart(2, '0');
            const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
            const year = selectedDate.getFullYear();
            setDate(`${day}/${month}/${year}`);
          }
        }
      });
    } else {
      setIosDatePickerVisible(true);
    }
  };

  const handleServiceCodeBlur = () => {
    if (!serviceCode.trim()) {
      setServiceDescription('');
      return;
    }
    const found = findServiceTypeByCode(serviceCode);
    if (found) {
      setServiceCode(found.code);
      setServiceDescription(found.description);
      setError(null);
    } else {
      setServiceDescription('');
      setError('Tipo de serviço não encontrado. Utilize a pesquisa ou informe um código válido.');
    }
  };

  const handleAddEntry = () => {
    if (!date.trim() || !startTime.trim() || !endTime.trim() || !serviceCode.trim()) {
      setError('Preencha data, horário e tipo de serviço.');
      return;
    }

    const dateDigits = date.replace(/\D/g, '');
    if (dateDigits.length !== 8) {
      setError('Data inválida. Utilize o formato DD/MM/AAAA.');
      return;
    }

    const duration = calculateDuration(startTime, endTime);
    if (duration === null) {
      setError('Horários inválidos. Use o formato HH:MM e finalize depois do início.');
      return;
    }

    if (!serviceDescription) {
      setError('Informe um tipo de serviço válido.');
      return;
    }

    const resolvedServiceType: ServiceType =
      findServiceTypeByCode(serviceCode) ??
      {
        id: serviceCode,
        code: serviceCode,
        description: serviceDescription || serviceCode
      };

    const newEntry: TimeEntryItem = {
      id: `local-${Date.now()}`,
      date: formatDateForStorage(date),
      startTime,
      endTime,
      durationHours: Number(duration.toFixed(2)),
      serviceType: resolvedServiceType,
      notes: notes.trim() || undefined
    };

    setEntries(prev => [...prev, newEntry]);
    setDate('');
    setStartTime('');
    setEndTime('');
    setServiceCode('');
    setServiceDescription('');
    setNotes('');
    setError(null);
    Keyboard.dismiss();
  };

  const handleRemoveEntry = (id: string) => {
    setEntries(prev => prev.filter(item => item.id !== id));
  };

  const handleSubmit = () => {
    console.log('Apontamentos salvos', {
      orderId,
      entries
    });
    Keyboard.dismiss();
    navigation.goBack();
  };

  const hasEntries = useMemo(() => entries.length > 0, [entries]);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Card style={styles.card}>
          <Card.Title
            title={`Ordem ${orderId}`}
            subtitle="Apontamento de horas"
            titleStyle={styles.cardTitle}
            subtitleStyle={styles.cardSubtitle}
          />
          <Card.Content>
            <View style={styles.row}>
              <TextInput
                label="Data (DD/MM/AAAA)"
                value={date}
                onChangeText={value => {
                  setDate(formatDateInput(value));
                  if (error) setError(null);
                }}
                mode="outlined"
                keyboardType="number-pad"
                style={[styles.input, styles.flex]}
                onBlur={() => {
                  const digits = date.replace(/\D/g, '');
                  if (digits.length === 8) {
                    const day = parseInt(digits.slice(0, 2), 10);
                    const month = parseInt(digits.slice(2, 4), 10) - 1;
                    const year = parseInt(digits.slice(4), 10);
                    const next = new Date(year, month, day);
                    if (!Number.isNaN(next.getTime())) {
                      setCurrentDate(next);
                    }
                  }
                }}
              />
              <View style={styles.buttonColumn}>
                <Button mode="outlined" onPress={openDatePicker} style={styles.calendarButton}>
                  Calendário
                </Button>
                <Button
                  mode="outlined"
                  onPress={() =>
                    navigation.navigate('TimeEntrySearch', {
                      orderId,
                      currentEntries: entries,
                      parentKey: parentKey ?? route.key
                    })
                  }
                  style={styles.typeButton}
                >
                  Tipo serviço
                </Button>
              </View>
            </View>

            <View style={styles.row}>
              <TextInput
                label="Início (HH:MM)"
                value={startTime}
                onChangeText={value => {
                  setStartTime(formatTimeInput(value));
                  if (error) setError(null);
                }}
                mode="outlined"
                keyboardType="number-pad"
                style={[styles.input, styles.flex]}
              />
              <TextInput
                label="Fim (HH:MM)"
                value={endTime}
                onChangeText={value => {
                  setEndTime(formatTimeInput(value));
                  if (error) setError(null);
                }}
                mode="outlined"
                keyboardType="number-pad"
                style={[styles.input, styles.flex]}
              />
            </View>

            <TextInput
              label="Código do tipo"
              value={serviceCode}
              onChangeText={value => {
                setServiceCode(value.toUpperCase());
                if (error) setError(null);
              }}
              onBlur={handleServiceCodeBlur}
              mode="outlined"
              autoCapitalize="characters"
              style={styles.input}
            />
            <TextInput label="Descrição" value={serviceDescription} mode="outlined" editable={false} style={styles.input} />
            <TextInput
              label="Observações"
              value={notes}
              onChangeText={setNotes}
              mode="outlined"
              multiline
              numberOfLines={3}
              style={styles.input}
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Button mode="contained" onPress={handleAddEntry} style={styles.addButton}>
              Adicionar apontamento
            </Button>
          </Card.Content>
        </Card>

        {Platform.OS === 'ios' && iosDatePickerVisible ? (
          <DateTimePicker
            mode="date"
            value={currentDate}
            onChange={(_event: DateTimePickerEvent, selectedDate?: Date) => {
              setIosDatePickerVisible(false);
              if (selectedDate) {
                setCurrentDate(selectedDate);
                const day = String(selectedDate.getDate()).padStart(2, '0');
                const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
                const year = selectedDate.getFullYear();
                setDate(`${day}/${month}/${year}`);
              }
            }}
          />
        ) : null}

        <Text variant="titleMedium" style={styles.sectionTitle}>
          Apontamentos no período
        </Text>

        {hasEntries ? (
          entries.map(entry => (
            <View key={entry.id} style={styles.entryRow}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryDate}>
                  {formatDateForDisplay(entry.date)} • {entry.startTime}-{entry.endTime}
                </Text>
                <IconButton
                  icon="delete"
                  size={18}
                  onPress={() => handleRemoveEntry(entry.id)}
                  accessibilityLabel="Remover apontamento"
                />
              </View>
              <Text style={styles.entryType}>
                {entry.serviceType.code} • {entry.serviceType.description}
              </Text>
              <Text style={styles.entryDuration}>Horas: {entry.durationHours}</Text>
              {entry.notes ? <Text style={styles.entryNotes}>{entry.notes}</Text> : null}
            </View>
          ))
        ) : (
          <Text style={styles.empty}>Nenhum apontamento adicionado.</Text>
        )}

        <Button mode="contained" onPress={handleSubmit} disabled={!hasEntries} style={styles.submitButton}>
          Salvar apontamentos
        </Button>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, paddingHorizontal: 10, paddingTop: 6, paddingBottom: 20, backgroundColor: '#f5f5f5' },
  card: { marginBottom: 10 },
  cardTitle: { fontSize: 16 },
  cardSubtitle: { fontSize: 11 },
  row: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  input: { marginBottom: 6 },
  flex: { flex: 1, marginRight: 6 },
  buttonColumn: { justifyContent: 'space-between', gap: 6, width: 120, marginLeft: 4 },
  calendarButton: { height: 36, justifyContent: 'center', paddingHorizontal: 8 },
  typeButton: { height: 36, justifyContent: 'center', paddingHorizontal: 8 },
  addButton: { marginTop: 6 },
  sectionTitle: { marginVertical: 8, fontSize: 15 },
  empty: { textAlign: 'center', color: '#757575', marginTop: 12 },
  entryRow: {
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#d0d0d0'
  },
  entryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  entryDate: { fontWeight: '600', fontSize: 13 },
  entryType: { fontSize: 12, color: '#4f4f4f', marginTop: 2 },
  entryDuration: { fontSize: 12, marginTop: 2 },
  entryNotes: { fontSize: 12, color: '#424242', marginTop: 2 },
  submitButton: { marginTop: 16 },
  error: { color: '#d32f2f', fontSize: 11 }
});


