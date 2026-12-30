import { api } from "./axios";
import { setToken, clearToken } from "./tokenStore";

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface EmailPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
  captchaId: string;
  userAnswer: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export interface RefreshResponse {
  accessToken: string;
}

export interface MeResponse {
  user: AuthUser;
}

export interface GetCaptchaResponse {
  captchaId: string;
  image: string;
}
export async function getCaptcha(): Promise<GetCaptchaResponse> {
  const response = await api.get("/auth/captcha");
  return response.data.data;
}

export const register = async (data: RegisterPayload) => {
  const response = await api.post("/auth/register", data)
  return response.data;
}

export const login = async (data: LoginPayload) => {
  const response = await api.post<ApiResponse<LoginResponse>>(
    "/auth/login",
    data
  );

  const result = response.data.data
  setToken(result.accessToken)
  return result
};

export const logout = async () => {
  const response = await api.post("/auth/logout");
  clearToken();
  return response.data;
};

export const refreshToken = async () => {
  const response = await api.post<ApiResponse<RefreshResponse>>(
    "/auth/refresh"
  );

  return response.data.data;
};

export const resendVerificationEmail = async (data: EmailPayload) => {
  const response = await api.post("/auth/resend-verification", data)
  return response.data;
}

export const verifyEmail = async (token: string) => {
  const response = await api.post("/auth/verify-email", { token })
  return response.data;
}

export const logoutAll = async () =>{
  const response = await api.post("/auth/logout-all");
  return response.data;
}

export const forgotPassword = async (email: EmailPayload) => {
  const response = await api.post("/auth/forgot-password", email);
  return response.data;
}

export const resetPassword = async (data: ResetPasswordPayload) => {
  const response = await api.post("/auth/reset-password", data);
  return response.data;
};

export const changePassword = async (data: ChangePasswordPayload) => {
  const response = await api.post("/auth/change-password", data);
  return response.data;
}

export const getMe = async () => {
  const response = await api.get<ApiResponse<MeResponse>>("/auth/me");

  return response.data.data;
};
