import { api } from './api';

type LoginResponse = {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
};

export async function loginRequest(email: string, password: string): Promise<LoginResponse> {
  // MOCK provisório; substitua por chamada real ao backend quando disponível
  if (email === 'demo@empresa.com' && password === '123456') {
    return {
      accessToken: 'mock-token-123',
      user: {
        id: '1',
        name: 'Usuário Demo',
        email: 'demo@empresa.com'
      }
    };
  }

  // Exemplo para quando conectar com backend:
  // const response = await api.post<LoginResponse>('/auth/login', { email, password });
  // return response.data;

  throw new Error('Credenciais inválidas');
}

