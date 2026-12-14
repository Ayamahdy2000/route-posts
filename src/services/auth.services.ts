import type { SignUpFormData,LoginFormData, ChangePasswordFormData } from "../schemas/auth.schemas";
import api from "./api.services";
// signUp function to send a POST request to the API for user registration
export const signUp = async (data: SignUpFormData) => {
  const response = await api.post(`/users/signup`, data);
  return response.data;
};

// login function to send a POST request to the API for user authentication
export const login = async (data: LoginFormData) => {
  const response = await api.post(`/users/signin`, data);
  return response.data;
};

// change password
export const changePassword = async (data: ChangePasswordFormData) => {
  const response = await api.patch(`/users/change-password`, data);
  return response.data;
};

