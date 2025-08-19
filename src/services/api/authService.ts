import api from "./axios";
import {
  LoginRequest,
  LoginResponse,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  ChangePasswordRequest,
  ChangePasswordResponse,
  ValidateResetPasswordTokenRequest,
  ValidateResetPasswordTokenResponse,
  RegisterRequest,
  RegisterResponse,
} from "../../features/users/types/users";

// Auth API service functions
export const authApi = {
  // POST login
  login: async (inputObj: LoginRequest): Promise<LoginResponse> => {
    try {
      const response = await api.post("/auth/login", inputObj);
      return response?.data;
    } catch (error) {
      console.error("Error during login:", error);
      throw error;
    }
  },

  // Forgot password
  forgotPassword: async (
    inputObj: ForgotPasswordRequest
  ): Promise<ForgotPasswordResponse> => {
    try {
      const response = await api.post("/auth/forgot-password", inputObj);
      return response?.data;
    } catch (error) {
      console.error("Error during forgot password:", error);
      throw error;
    }
  },
  // Reset password with token
  changePassword: async (
    inputObj: ChangePasswordRequest
  ): Promise<ChangePasswordResponse> => {
    try {
      const response = await api.post("/auth/reset-password", inputObj);
      return response?.data;
    } catch (error) {
      console.error("Error during password reset:", error);
      throw error;
    }
  },
  // Validate reset password token
  validateResetPasswordToken: async (
    inputObj: ValidateResetPasswordTokenRequest
  ): Promise<ValidateResetPasswordTokenResponse> => {
    try {
      const response = await api.post("auth/validate-reset-token", inputObj);
      return response?.data;
    } catch (error) {
      console.error("Error during password reset:", error);
      throw error;
    }
  },
  // Register user
  register: async (
    inputObj: RegisterRequest
  ): Promise<RegisterResponse> => {
    try {
      const response = await api.post("auth/register", inputObj);
      return response?.data;
    } catch (error) {
      console.error("Error during password reset:", error);
      throw error;
    }
  },
};

export default authApi;
