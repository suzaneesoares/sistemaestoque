import axios from 'axios';

// Cria a conexão base apontando para o Spring Boot
const api = axios.create({
  baseURL: '/api/', 
});

export default api;