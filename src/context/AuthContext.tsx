import React, { createContext, useCallback, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import * as SecureStore from 'expo-secure-store';

import { loginRequest } from '@services/auth';

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextValue = {
  user: User | null;
  token: string | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  token: null,
  loading: false,
  signIn: async () => {},
  signOut: async () => {}
});

type Props = {
  children: React.ReactNode;
};

const TOKEN_KEY = 'ORDERS_TOKEN';

export const AuthProvider: React.FC<Props> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const signIn = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      const { accessToken, user } = await loginRequest(email, password);
      await SecureStore.setItemAsync(TOKEN_KEY, accessToken);

      setToken(accessToken);
      setUser(user);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível autenticar. Verifique suas credenciais.');
    } finally {
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setLoading(true);
    try {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      setToken(null);
      setUser(null);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível encerrar a sessão.');
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      signIn,
      signOut
    }),
    [user, token, loading, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

