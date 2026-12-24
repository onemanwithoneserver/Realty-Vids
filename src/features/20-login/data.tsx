import type { AppTheme } from "../../lib/types";

export const page = { path: "/login", label: "Login" } as const;

export interface LoginPageProps {
  theme: AppTheme;
  onLoginSuccess: (identifier: string) => void;
  onGoToCreateAccount: () => void;
  onForgotPassword: (identifier: string) => void;
}

export function validateLoginForm(identifier: string, password: string) {
  const cleanId = identifier.trim();
  if (!cleanId) {
    return { field: "identifier" as const, message: "Enter your email, username, or mobile number." };
  }
  if (!password || password.length < 4) {
    return { field: "password" as const, message: "Enter a password with at least 4 characters." };
  }
  return null;
}
