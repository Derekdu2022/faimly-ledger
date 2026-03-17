import http from './http'

export interface User {
  id: number
  username: string
  role: 'ADMIN' | 'MEMBER'
  status: 'ACTIVE' | 'DISABLED'
  createdAt: string
}

export interface CreateUserDto {
  username: string
  password: string
  role: 'ADMIN' | 'MEMBER'
}

export interface UpdateUserDto {
  username?: string
  password?: string
  role?: 'ADMIN' | 'MEMBER'
}

export const usersApi = {
  list: () => http.get<User[]>('/admin/users'),
  create: (data: CreateUserDto) => http.post<User>('/admin/users', data),
  update: (id: number, data: UpdateUserDto) => http.put<User>(`/admin/users/${id}`, data),
  updateStatus: (id: number, status: 'ACTIVE' | 'DISABLED') =>
    http.patch(`/admin/users/${id}/status`, { status }),
}
