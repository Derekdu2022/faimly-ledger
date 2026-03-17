import http from './http'

export interface Event {
  id: number
  name: string
  eventDate: string
  location?: string
  remark?: string
  status: 'ACTIVE' | 'ARCHIVED'
}

export const eventsApi = {
  list: (params?: { keyword?: string; startDate?: string; endDate?: string }) =>
    http.get<{ data: Event[]; total: number }>('/events', { params }),
}
