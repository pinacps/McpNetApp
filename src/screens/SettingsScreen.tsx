import React from 'react';
import { StyleSheet, View } from 'react-native';
import { List, Switch, Text } from 'react-native-paper';
import { useState } from 'react';

export const SettingsScreen: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.title}>
        Configurações
      </Text>

      <List.Section>
        <List.Item
          title="Notificações"
          description="Receber alertas sobre novas ordens e atualizações."
          right={() => (
            <Switch value={notifications} onValueChange={setNotifications} accessibilityLabel="Notificações" />
          )}
        />

        <List.Item
          title="Modo escuro"
          description="Alternar entre temas claro e escuro."
          right={() => <Switch value={darkMode} onValueChange={setDarkMode} accessibilityLabel="Modo escuro" />}
        />
      </List.Section>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { marginBottom: 16 }
});

