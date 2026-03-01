import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4200",
  timeout: 5000,
  headers: { "Content-Type": "application/json" },
});

export const fetcher = async <T>(url: string): Promise<T> => {
  const response = await api.get<T>(url);
  return response.data;
};

export default api;
