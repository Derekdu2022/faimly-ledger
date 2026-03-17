import http from './http'

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export const authApi = {
  login: (data: LoginRequest) => http.post<LoginResponse>('/auth/login', data),
  refresh: (refreshToken: string) => http.post<LoginResponse>('/auth/refresh', { refreshToken }),
  logout: () => http.post('/auth/logout'),
}
