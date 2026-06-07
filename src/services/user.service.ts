import { apiClient } from '../clients/api.client';
import { API_CONFIG } from '../config/api.config';
import { CreateUserRequest, CreateUserResponse } from '../models/user.model';
import { UpdateUserRequest, UpdateUserResponse } from '../models/user.model';
import { SingleUserResponse } from '../models/user.model';
import { GetUsersResponse } from '../models/user.model';
import { AxiosResponse } from 'axios';

export const createUser = async (
  payload: CreateUserRequest
): Promise<AxiosResponse<CreateUserResponse>> => {
  return apiClient.post<CreateUserResponse>(API_CONFIG.ENDPOINTS.USERS, payload);
};

export const updateUser = async (
  id: number,
  payload: UpdateUserRequest
): Promise<AxiosResponse<UpdateUserResponse>> => {
  return apiClient.put<UpdateUserResponse>(
    `${API_CONFIG.ENDPOINTS.USERS}/${id}`,
    payload
  );
};

export const deleteUser = async (id: number): Promise<AxiosResponse> => {
  return apiClient.delete(`${API_CONFIG.ENDPOINTS.USERS}/${id}`);
};

export const getUserById = async (
  id: number
): Promise<AxiosResponse<SingleUserResponse>> => {
  return apiClient.get<SingleUserResponse>(
    `${API_CONFIG.ENDPOINTS.USERS}/${id}`
  );
};

export const getUsers = async (
  page: number = 2
): Promise<AxiosResponse<GetUsersResponse>> => {
  return apiClient.get<GetUsersResponse>(API_CONFIG.ENDPOINTS.USERS, {
    params: { page },
  });
};

