import http from './http'

export interface FamilyMember {
  id: number
  name: string
  relation: string
  phone?: string
  status: 'ACTIVE' | 'INACTIVE'
}

export const familyMembersApi = {
  list: () => http.get<{ data: FamilyMember[] }>('/family-members'),
}
