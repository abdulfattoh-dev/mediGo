import axios from "axios";

export const api = axios.create({
  baseURL: "https://www.mybarbershop.store/",
});

api.interceptors.request.use((config) => {
  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Miwicm9sZSI6ImRvY3RvciIsImlhdCI6MTc1NzkxMzcwOSwiZXhwIjoxNzU4Nzc3NzA5fQ.LHdQUIZsmjiWlGT-8oVNONaUy7FCzMiRZ4NpZ1mWAZk'
  // const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
