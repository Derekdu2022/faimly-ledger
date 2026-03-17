import http from './http'

export interface GiftRecord {
  id: number
  contactId: number
  contactName: string
  familyMemberId?: number
  familyMemberName?: string
  categoryId: number
  categoryName: string
  eventId?: number
  eventName?: string
  amount: number
  direction: 'INCOME' | 'EXPENSE'
  occurredAt: string
  remark?: string
  createdBy: number
  createdAt: string
}

export interface GiftRecordQuery {
  contactId?: number
  familyMemberId?: number
  categoryId?: number
  eventId?: number
  direction?: 'INCOME' | 'EXPENSE'
  startDate?: string
  endDate?: string
  minAmount?: number
  maxAmount?: number
  page?: number
  pageSize?: number
  sort?: string
  order?: 'ASC' | 'DESC'
}

export interface CreateGiftRecordDto {
  contactId: number
  amount: number
  direction: 'INCOME' | 'EXPENSE'
  categoryId: number
  occurredAt: string
  eventId?: number
  familyMemberId?: number
  remark?: string
}

export const recordsApi = {
  list: (params: GiftRecordQuery) =>
    http.get<{ data: GiftRecord[]; total: number; page: number; pageSize: number }>('/gift-records', { params }),
  create: (data: CreateGiftRecordDto) => http.post<GiftRecord>('/gift-records', data),
  update: (id: number, data: Partial<CreateGiftRecordDto>) => http.put<GiftRecord>(`/gift-records/${id}`, data),
  delete: (id: number) => http.delete(`/gift-records/${id}`),
  getById: (id: number) => http.get<GiftRecord>(`/gift-records/${id}`),
  exportCsv: (params: GiftRecordQuery) =>
    http.get('/gift-records/export', { params, responseType: 'blob' }),
  importCsv: (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    return http.post('/gift-records/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}
