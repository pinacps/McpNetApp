import React, { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text, TextInput, ActivityIndicator } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import { AuthContext } from '@context/AuthContext';

type FormValues = {
  email: string;
  password: string;
};

const schema = yup.object({
  email: yup.string().email('E-mail inválido').required('Informe o e-mail'),
  password: yup.string().min(4, 'Mínimo de 4 caracteres').required('Informe a senha')
});

export const LoginScreen: React.FC = () => {
  const { signIn, loading } = useContext(AuthContext);

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = handleSubmit(async ({ email, password }) => {
    await signIn(email, password);
  });

  return (
    <View style={styles.container}>
      <Text variant="headlineLarge" style={styles.title}>
        Bem-vindo
      </Text>

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput
            label="E-mail"
            mode="outlined"
            value={value}
            onChangeText={onChange}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            error={!!errors.email}
          />
        )}
      />
      {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <TextInput
            label="Senha"
            mode="outlined"
            value={value}
            onChangeText={onChange}
            secureTextEntry
            style={styles.input}
            error={!!errors.password}
          />
        )}
      />
      {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}

      <Button mode="contained" onPress={onSubmit} style={styles.button} disabled={loading}>
        {loading ? <ActivityIndicator animating /> : 'Entrar'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#ffffff' },
  title: { textAlign: 'center', marginBottom: 32 },
  input: { marginBottom: 8 },
  button: { marginTop: 16 },
  error: { color: '#d32f2f', marginBottom: 8 }
});

