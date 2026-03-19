// src/services/api.ts
import axios from "axios";

export const getUsers = async () => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/users");
  return res.data.map((user: any) => ({
    ...user,
    active: Math.random() > 0.5 // Randomly assign active status for demo
  }));
};