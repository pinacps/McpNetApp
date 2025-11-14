import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text } from 'react-native-paper';

export const HomeScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.heading}>
        Painel Administrativo
      </Text>

      <Card style={styles.card}>
        <Card.Title title="Empresa DuPina Serviços" subtitle="Gestão de Ordens de Serviço" />
        <Card.Content>
          <Text variant="bodyMedium" style={styles.body}>
            Utilize o menu lateral para acessar suas ordens de serviço, criar novas solicitações e configurar o
            aplicativo. Aqui você pode acompanhar o status das operações do dia a dia.
          </Text>
          <Text variant="bodyMedium">
            • Total de técnicos cadastrados: 12{'\n'}• Atendimentos realizados neste mês: 48{'\n'}• Ordens pendentes: 5
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Informações do aplicativo" />
        <Card.Content>
          <Text variant="bodyMedium">Versão: 1.0.0</Text>
          <Text variant="bodyMedium">Última atualização: 12/11/2025</Text>
          <Text variant="bodyMedium">Suporte: suporte@DupinaServicos.com</Text>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5', gap: 16 },
  heading: { textAlign: 'center', marginBottom: 8 },
  card: { borderRadius: 12 },
  body: { marginBottom: 12 }
});

