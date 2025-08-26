import { api } from './axios.ts'
import { UserResponse, UserUpdateRequest } from '../models/profile.ts'

export const userService = {
  getUser: async (): Promise<UserResponse> => {
    const response = await api.get('/user/')
    return response.data
  },

  updateUser: async (userData: UserUpdateRequest): Promise<UserResponse> => {
    const response = await api.put('/user/', userData)
    return response.data
  },
}