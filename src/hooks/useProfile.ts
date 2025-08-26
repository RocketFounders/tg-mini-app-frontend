import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { userService } from '../services/profile.ts'
import { UserUpdateRequest } from '../models/profile.ts'
import { useSnackbar } from './useSnackbar.ts'

const USER_QUERY_KEY = ['user']

export const useUser = () => {
  return useQuery({
    queryKey: USER_QUERY_KEY,
    queryFn: userService.getUser,
    retry: 1,
  })
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient()
  const { showSnackbar } = useSnackbar()

  return useMutation({
    mutationFn: (userData: UserUpdateRequest) => userService.updateUser(userData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY })
      showSnackbar('Успешно', 'Профиль обновлен')
    },
    onError: () => {
      showSnackbar('Ошибка', 'Не удалось обновить профиль')
    },
  })
}