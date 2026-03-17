<template>
  <n-card title="用户管理">
    <template #header-extra>
      <n-button type="primary" @click="openCreate">新建用户</n-button>
    </template>
    <n-data-table :columns="columns" :data="users" :loading="loading" />
  </n-card>

  <!-- Create / Edit Dialog -->
  <n-modal v-model:show="showModal" :title="editingUser ? '编辑用户' : '新建用户'" preset="card" style="width: 420px;">
    <n-form ref="formRef" :model="form" :rules="rules">
      <n-form-item label="用户名" path="username">
        <n-input v-model:value="form.username" placeholder="请输入用户名" />
      </n-form-item>
      <n-form-item label="密码" path="password">
        <n-input v-model:value="form.password" type="password" :placeholder="editingUser ? '留空则不修改' : '请输入密码'" show-password-on="click" />
      </n-form-item>
      <n-form-item label="角色" path="role">
        <n-select v-model:value="form.role" :options="roleOptions" />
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
  NCard, NButton, NDataTable, NModal, NForm, NFormItem, NInput, NSelect, NSpace,
  NTag, useMessage, type FormInst, type FormRules, type DataTableColumns,
} from 'naive-ui'
import { usersApi, type User } from '../api/users'

const message = useMessage()
const users = ref<User[]>([])
const loading = ref(false)
const showModal = ref(false)
const saving = ref(false)
const editingUser = ref<User | null>(null)
const formRef = ref<FormInst | null>(null)
const form = ref({ username: '', password: '', role: 'MEMBER' as 'ADMIN' | 'MEMBER' })

const roleOptions = [
  { label: '普通成员', value: 'MEMBER' },
  { label: '管理员', value: 'ADMIN' },
]

const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    {
      required: true,
      validator: (_rule, value: string) => {
        if (!editingUser.value && !value) return new Error('请输入密码')
        return true
      },
      trigger: 'blur',
    },
  ],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }],
}

const columns: DataTableColumns<User> = [
  { title: '用户名', key: 'username' },
  {
    title: '角色',
    key: 'role',
    render: row => h(NTag, { type: row.role === 'ADMIN' ? 'warning' : 'default' }, { default: () => row.role === 'ADMIN' ? '管理员' : '普通成员' }),
  },
  {
    title: '状态',
    key: 'status',
    render: row => h(NTag, { type: row.status === 'ACTIVE' ? 'success' : 'error' }, { default: () => row.status === 'ACTIVE' ? '正常' : '已禁用' }),
  },
  {
    title: '操作',
    key: 'actions',
    render: row => h(NSpace, {}, {
      default: () => [
        h(NButton, { size: 'small', onClick: () => openEdit(row) }, { default: () => '编辑' }),
        h(NButton, {
          size: 'small',
          type: row.status === 'ACTIVE' ? 'error' : 'primary',
          onClick: () => toggleStatus(row),
        }, { default: () => row.status === 'ACTIVE' ? '禁用' : '启用' }),
      ],
    }),
  },
]

async function fetchUsers() {
  loading.value = true
  try {
    const { data } = await usersApi.list()
    users.value = data
  } catch {
    message.error('加载用户列表失败')
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editingUser.value = null
  form.value = { username: '', password: '', role: 'MEMBER' }
  showModal.value = true
}

function openEdit(user: User) {
  editingUser.value = user
  form.value = { username: user.username, password: '', role: user.role }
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
    if (editingUser.value) {
      const payload: Record<string, string> = { username: form.value.username, role: form.value.role }
      if (form.value.password) payload.password = form.value.password
      await usersApi.update(editingUser.value.id, payload)
      message.success('用户已更新')
    } else {
      await usersApi.create(form.value)
      message.success('用户已创建')
    }
    showModal.value = false
    fetchUsers()
  } catch {
    message.error('操作失败，请重试')
  } finally {
    saving.value = false
  }
}

async function toggleStatus(user: User) {
  const newStatus = user.status === 'ACTIVE' ? 'DISABLED' : 'ACTIVE'
  try {
    await usersApi.updateStatus(user.id, newStatus)
    message.success(newStatus === 'DISABLED' ? '用户已禁用' : '用户已启用')
    fetchUsers()
  } catch {
    message.error('操作失败')
  }
}

onMounted(fetchUsers)
</script>
