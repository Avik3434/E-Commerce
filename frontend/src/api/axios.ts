import axios from "axios";
import { clearToken, getToken, setToken } from "./tokenStore";

const API_URL = import.meta.env.VITE_API_URL;

async function doRefresh(): Promise<string> {
  const response = await axios.post(
    `${API_URL}/auth/refresh`,
    {},
    {
      withCredentials: true,
    }
  );

  const accessToken = response.data.data.accessToken;

  if (typeof accessToken !== 'string' || !accessToken) {
    throw new Error("Invalid refresh response");
  }

  setToken(accessToken)

  return accessToken
}

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  }
})

let refreshing: Promise<string> | null = null;

export async function refreshOnce(): Promise<string> {

  refreshing ??= doRefresh().finally(() => {
    refreshing = null
  })

  return refreshing
}

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    if (originalRequest.url?.includes("/auth/login")) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const newToken = await refreshOnce();

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      clearToken();
      return Promise.reject(refreshError);
    }
  }
);