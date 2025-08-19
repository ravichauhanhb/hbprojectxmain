export type LoginRequest = {
  email: string;
  password: string;
};

export type RoleDataType = "admin" | "user";

export type User = {
  id: string;
  email: string;
  first_name: string;
  last_name?: string;
  role: Array<RoleDataType>;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  is_admin: boolean;
};

export type LoginResponse = {
  access_token: string;
  refresh_token: string;
  message: string;
  user: User;
};

export type ForgotPasswordRequest = {
  email: string;
};

export type ForgotPasswordResponse = {
  message: string;
};

export type ChangePasswordRequest = {
  token: string;
  new_password: string;
};

export type ChangePasswordResponse = {
  message: string;
};

export type ValidateResetPasswordTokenRequest = {
  token: string;
};

export type ValidateResetPasswordTokenResponse = {
  valid: boolean;
  message: string;
};

export type RegisterRequest = {
  email: string;
  first_name: string;
  last_name?: string;
  password: string;
};

export type RegisterResponse = {
  message: string;
  user: User;
};
