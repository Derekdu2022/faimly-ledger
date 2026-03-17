import http from './http'

export interface Category {
  id: number
  name: string
  icon?: string
  status: 'ACTIVE' | 'INACTIVE'
  isDefault: boolean
  sortOrder: number
}

export const categoriesApi = {
  list: () => http.get<{ data: Category[] }>('/categories'),
}
