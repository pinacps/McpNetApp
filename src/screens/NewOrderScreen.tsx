import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';

type FormValues = {
  client: string;
  description: string;
  dueDate: string;
};

export const NewOrderScreen: React.FC = () => {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      client: '',
      description: '',
      dueDate: ''
    }
  });

  const onSubmit = handleSubmit(data => {
    console.log('Nova ordem criada', data);
    reset();
  });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>
        Criar nova ordem
      </Text>

      <Controller
        control={control}
        name="client"
        render={({ field: { onChange, value } }) => (
          <TextInput label="Cliente" mode="outlined" value={value} onChangeText={onChange} style={styles.input} />
        )}
      />

      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, value } }) => (
          <TextInput
            label="Descrição"
            mode="outlined"
            value={value}
            onChangeText={onChange}
            multiline
            numberOfLines={4}
            style={styles.input}
          />
        )}
      />

      <Controller
        control={control}
        name="dueDate"
        render={({ field: { onChange, value } }) => (
          <TextInput
            label="Prazo (YYYY-MM-DD)"
            mode="outlined"
            value={value}
            onChangeText={onChange}
            style={styles.input}
          />
        )}
      />

      <Button mode="contained" onPress={onSubmit} style={styles.button}>
        Salvar Ordem
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { marginBottom: 16 },
  input: { marginBottom: 12 },
  button: { marginTop: 16 }
});

