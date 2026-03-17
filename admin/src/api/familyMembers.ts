import http from './http'

export interface FamilyMember {
  id: number
  name: string
  relation: string
  phone?: string
  status: 'ACTIVE' | 'INACTIVE'
  createdAt: string
}

export interface CreateFamilyMemberDto {
  name: string
  relation: string
  phone?: string
}

export const familyMembersApi = {
  list: () => http.get<FamilyMember[]>('/family-members'),
  create: (data: CreateFamilyMemberDto) => http.post<FamilyMember>('/family-members', data),
  update: (id: number, data: Partial<CreateFamilyMemberDto>) =>
    http.put<FamilyMember>(`/family-members/${id}`, data),
  updateStatus: (id: number, status: 'ACTIVE' | 'INACTIVE') =>
    http.patch(`/family-members/${id}/status`, { status }),
}
