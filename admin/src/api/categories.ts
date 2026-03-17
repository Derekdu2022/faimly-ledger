import http from './http'

export interface Category {
  id: number
  name: string
  icon?: string
  status: 'ACTIVE' | 'INACTIVE'
  isDefault: boolean
  sortOrder: number
  createdAt: string
}

export interface CreateCategoryDto {
  name: string
  icon?: string
  sortOrder?: number
}

export const categoriesApi = {
  list: () => http.get<Category[]>('/categories'),
  create: (data: CreateCategoryDto) => http.post<Category>('/categories', data),
  update: (id: number, data: Partial<CreateCategoryDto>) =>
    http.put<Category>(`/categories/${id}`, data),
  updateStatus: (id: number, status: 'ACTIVE' | 'INACTIVE') =>
    http.patch(`/categories/${id}/status`, { status }),
}
