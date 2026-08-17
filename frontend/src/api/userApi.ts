import axios from 'axios';

// La URL toma la variable de entorno o usa localhost por defecto
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const getUsers = async () => {
  const response = await axios.get(`${API_URL}/users`);
  return response.data;
};

export const createUser = async (userData: { nombre: string; email: string; password: string }) => {
  const response = await axios.post(`${API_URL}/users`, userData);
  return response.data;
};

export const deleteUser = async (id: string) => {
  const response = await axios.delete(`${API_URL}/users/${id}`);
  return response.data;
};