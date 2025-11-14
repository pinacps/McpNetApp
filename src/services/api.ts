import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://seu-backend-aqui.com/api'
});

api.interceptors.request.use(config => {
  // Adicione token ou outras configurações aqui, se necessário
  return config;
});

