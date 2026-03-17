<template>
  <n-card title="审计日志">
    <n-data-table
      :columns="columns"
      :data="logs"
      :loading="loading"
      :pagination="pagination"
      remote
      @update:page="handlePageChange"
    />
  </n-card>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { NCard, NDataTable, useMessage, type DataTableColumns } from 'naive-ui'
import { adminApi, type AuditLog } from '../api/admin'

const message = useMessage()
const logs = ref<AuditLog[]>([])
const loading = ref(false)
const total = ref(0)

const pagination = reactive({
  page: 1,
  pageSize: 20,
  itemCount: 0,
  showSizePicker: false,
})

const columns: DataTableColumns<AuditLog> = [
  { title: '操作人', key: 'operatorName', width: 120 },
  { title: '操作类型', key: 'action', width: 100 },
  { title: '操作对象类型', key: 'entityType', width: 140 },
  { title: '操作对象ID', key: 'entityId', width: 120 },
  {
    title: '操作时间',
    key: 'createdAt',
    render: row => new Date(row.createdAt).toLocaleString('zh-CN'),
  },
]

async function fetchLogs(page = 1) {
  loading.value = true
  try {
    const { data } = await adminApi.getAuditLogs({ page, pageSize: pagination.pageSize })
    logs.value = data.data
    total.value = data.total
    pagination.itemCount = data.total
    pagination.page = page
  } catch {
    message.error('加载审计日志失败')
  } finally {
    loading.value = false
  }
}

function handlePageChange(page: number) {
  fetchLogs(page)
}

onMounted(() => fetchLogs())
</script>
