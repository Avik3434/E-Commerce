import type { AuthUser, LoginPayload } from "../../../api/auth.api";

export interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (
    data: LoginPayload
  ) => Promise<void>

  logout: () => Promise<void>;
}