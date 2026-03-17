import http from './http'

export interface OverviewStats {
  totalIncome: number
  totalExpense: number
  netBalance: number
}

export interface CategoryStats {
  categoryId: number
  categoryName: string
  totalIncome: number
  totalExpense: number
  count: number
}

export interface ContactStats {
  contactId: number
  contactName: string
  totalIncome: number
  totalExpense: number
  netBalance: number
}

export interface TrendData {
  month: string
  totalIncome: number
  totalExpense: number
}

export const statisticsApi = {
  overview: (params?: { startDate?: string; endDate?: string }) =>
    http.get<OverviewStats>('/statistics/overview', { params }),
  byCategory: (params?: { startDate?: string; endDate?: string }) =>
    http.get<{ data: CategoryStats[] }>('/statistics/by-category', { params }),
  byContact: (params?: { startDate?: string; endDate?: string }) =>
    http.get<{ data: ContactStats[] }>('/statistics/by-contact', { params }),
  trend: (params?: { startDate?: string; endDate?: string }) =>
    http.get<{ data: TrendData[] }>('/statistics/trend', { params }),
}
