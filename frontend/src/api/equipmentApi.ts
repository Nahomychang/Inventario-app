import axios, { AxiosInstance } from "axios";
import {
  CreateEquipmentInput,
  Equipment,
  UpdateEquipmentInput,
} from "../types/equipment";

const API_BASE_URL: string =
  (import.meta.env.VITE_API_URL as string | undefined) ??
  "http://localhost:3000/api";

const client: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const equipmentApi = {
  async getAll(): Promise<Equipment[]> {
    const { data } = await client.get<Equipment[]>("/equipos"); // <- Cambiado a /equipos
    return data;
  },

  async getById(id: string): Promise<Equipment> {
    const { data } = await client.get<Equipment>(`/equipos/${id}`); // <- Cambiado a /equipos
    return data;
  },

  async create(payload: CreateEquipmentInput): Promise<Equipment> {
    const { data } = await client.post<Equipment>("/equipos", payload); // <- Cambiado a /equipos
    return data;
  },

  async update(
    id: string,
    payload: UpdateEquipmentInput
  ): Promise<Equipment> {
    const { data } = await client.put<Equipment>(
      `/equipos/${id}`, // <- Cambiado a /equipos
      payload
    );
    return data;
  },

  async remove(id: string): Promise<void> {
    await client.delete(`/equipos/${id}`); // <- Cambiado a /equipos
  },
};