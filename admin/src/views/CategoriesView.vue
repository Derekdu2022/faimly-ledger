<template>
  <n-card title="分类管理">
    <template #header-extra>
      <n-button type="primary" @click="openCreate">新增分类</n-button>
    </template>
    <n-data-table :columns="columns" :data="categories" :loading="loading" />
  </n-card>

  <n-modal v-model:show="showModal" :title="editing ? '编辑分类' : '新增分类'" preset="card" style="width: 420px;">
    <n-form ref="formRef" :model="form" :rules="rules">
      <n-form-item label="分类名称" path="name">
        <n-input v-model:value="form.name" placeholder="请输入分类名称" />
      </n-form-item>
      <n-form-item label="图标标识">
        <n-input v-model:value="form.icon" placeholder="可选" />
      </n-form-item>
      <n-form-item label="排序权重">
        <n-input-number v-model:value="form.sortOrder" :min="0" style="width: 100%;" />
      </n-form-item>
    </n-form>
    <template #footer>
      <n-space justify="end">
        <n-button @click="showModal = false">取消</n-button>
        <n-button type="primary" :loading="saving" @click="handleSave">保存</n-button>
      </n-space>
    </template>
  </n-modal>
</template>

<script setup lang="ts">
import { ref, onMounted, h } from 'vue'
import {
  NCard, NButton, NDataTable, NModal, NForm, NFormItem, NInput, NInputNumber, NSpace,
  NTag, useMessage, type FormInst, type FormRules, type DataTableColumns,
} from 'naive-ui'
import { categoriesApi, type Category } from '../api/categories'

const message = useMessage()
const categories = ref<Category[]>([])
const loading = ref(false)
const showModal = ref(false)
const saving = ref(false)
const editing = ref<Category | null>(null)
const formRef = ref<FormInst | null>(null)
const form = ref({ name: '', icon: '', sortOrder: 0 })

const rules: FormRules = {
  name: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
}

const columns: DataTableColumns<Category> = [
  { title: '分类名称', key: 'name' },
  { title: '图标', key: 'icon', render: row => row.icon || '-' },
  { title: '排序', key: 'sortOrder' },
  {
    title: '类型',
    key: 'isDefault',
    render: row => row.isDefault ? h(NTag, { type: 'info' }, { default: () => '系统预置' }) : '-',
  },
  {
    title: '状态',
    key: 'status',
    render: row => h(NTag, { type: row.status === 'ACTIVE' ? 'success' : 'default' }, { default: () => row.status === 'ACTIVE' ? '正常' : '已停用' }),
  },
  {
    title: '操作',
    key: 'actions',
    render: row => h(NSpace, {}, {
      default: () => [
        h(NButton, { size: 'small', onClick: () => openEdit(row) }, { default: () => '编辑' }),
        h(NButton, {
          size: 'small',
          type: row.status === 'ACTIVE' ? 'warning' : 'primary',
          disabled: row.isDefault,
          title: row.isDefault ? '系统预置分类不可停用' : '',
          onClick: () => !row.isDefault && toggleStatus(row),
        }, { default: () => row.status === 'ACTIVE' ? '停用' : '启用' }),
      ],
    }),
  },
]

async function fetchCategories() {
  loading.value = true
  try {
    const { data } = await categoriesApi.list()
    categories.value = data
  } catch {
    message.error('加载失败')
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editing.value = null
  form.value = { name: '', icon: '', sortOrder: 0 }
  showModal.value = true
}

function openEdit(cat: Category) {
  editing.value = cat
  form.value = { name: cat.name, icon: cat.icon || '', sortOrder: cat.sortOrder }
  showModal.value = true
}

async function handleSave() {
  try {
    await formRef.value?.validate()
  } catch {
    return
  }
  saving.value = true
  try {
    const payload = { name: form.value.name, icon: form.value.icon || undefined, sortOrder: form.value.sortOrder }
    if (editing.value) {
      await categoriesApi.update(editing.value.id, payload)
      message.success('已更新')
    } else {
      await categoriesApi.create(payload)
      message.success('已创建')
    }
    showModal.value = false
    fetchCategories()
  } catch {
    message.error('操作失败')
  } finally {
    saving.value = false
  }
}

async function toggleStatus(cat: Category) {
  const newStatus = cat.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
  try {
    await categoriesApi.updateStatus(cat.id, newStatus)
    message.success(newStatus === 'INACTIVE' ? '已停用' : '已启用')
    fetchCategories()
  } catch {
    message.error('操作失败')
  }
}

onMounted(fetchCategories)
</script>
