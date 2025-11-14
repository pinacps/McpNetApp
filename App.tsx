import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';

import { AuthProvider } from '@context/AuthContext';
import { AppNavigator } from '@navigation/index';

const App: React.FC = () => {
  return (
    <PaperProvider>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </PaperProvider>
  );
};

export default App;
