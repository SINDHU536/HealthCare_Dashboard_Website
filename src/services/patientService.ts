import { api } from "./api";
import type { Patient } from "../types/patient";

export const getPatients = async (): Promise<Patient[]> => {
  const response = await api.get("/");
  return response.data;
};