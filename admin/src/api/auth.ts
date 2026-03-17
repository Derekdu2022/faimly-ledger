import http from './http'

export interface LoginResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
  role: string
}

export const authApi = {
  adminLogin: (data: { username: string; password: string }) =>
    http.post<LoginResponse>('/auth/admin/login', data),
  logout: () => http.post('/auth/logout'),
}
