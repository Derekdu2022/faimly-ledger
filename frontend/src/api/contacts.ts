import http from './http'

export interface Contact {
  id: number
  name: string
  relationTag?: string
  phone?: string
  remark?: string
  createdAt: string
}

export interface CreateContactDto {
  name: string
  relationTag?: string
  phone?: string
  remark?: string
}

export const contactsApi = {
  list: (params?: { keyword?: string; relationTag?: string }) =>
    http.get<{ data: Contact[]; total: number }>('/contacts', { params }),
  create: (data: CreateContactDto) => http.post<Contact>('/contacts', data),
  update: (id: number, data: Partial<CreateContactDto>) => http.put<Contact>(`/contacts/${id}`, data),
  delete: (id: number) => http.delete(`/contacts/${id}`),
}
