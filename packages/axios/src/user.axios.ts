import api, { fetcher } from "./connection";

// Fetch users from `/users` endpoint
export const getUsers = async () => {
  return fetcher("/");
};

// Fetch a single user by ID
export const getUserById = async (id: string) => {
  return fetcher(`/users/${id}`);
};

// Create a new user
export const createUser = async (userData: { name: string; email: string }) => {
  const response = await api.post("/users", userData);
  return response.data;
};
