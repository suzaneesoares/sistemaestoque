import axios from 'axios';

const api = axios.create({
  baseURL: '/api/', // Aponta direto para a pasta app/api criada acima
});

export default api;