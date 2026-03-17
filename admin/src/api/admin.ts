import http from './http'

export interface AuditLog {
  id: number
  operatorId: number
  operatorName: string
  action: string
  entityType: string
  entityId: number
  details?: Record<string, unknown>
  createdAt: string
}

export interface AuditLogQuery {
  page?: number
  pageSize?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

export interface SystemConfig {
  id: number
  configKey: string
  configValue: string
  updatedAt: string
}

export const adminApi = {
  getAuditLogs: (params?: AuditLogQuery) =>
    http.get<PaginatedResponse<AuditLog>>('/admin/audit-logs', { params }),
  getConfig: () => http.get<SystemConfig[]>('/admin/config'),
  updateConfig: (data: { configKey: string; configValue: string }[]) =>
    http.put('/admin/config', { configs: data }),
}
