<template>
  <n-card title="家庭成员管理">
    <template #header-extra>
      <n-button type="primary" @click="openCreate">新增成员</n-button>
    </template>
    <n-data-table :columns="columns" :data="members" :loading="loading" />
  </n-card>

  <n-modal v-model:show="showModal" :title="editing ? '编辑成员' : '新增成员'" preset="card" style="width: 420px;">
    <n-form ref="formRef" :model="form" :rules="rules">
      <n-form-item label="姓名" path="name">
        <n-input v-model:value="form.name" placeholder="请输入姓名" />
      </n-form-item>
      <n-form-item label="与户主关系" path="relation">
        <n-input v-model:value="form.relation" placeholder="如：父亲、母亲、兄弟" />
      </n-form-item>
      <n-form-item label="联系电话">
        <n-input v-model:value="form.phone" placeholder="可选" />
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
  NCard, NButton, NDataTable, NModal, NForm, NFormItem, NInput, NSpace,
  NTag, useMessage, type FormInst, type FormRules, type DataTableColumns,
} from 'naive-ui'
import { familyMembersApi, type FamilyMember } from '../api/familyMembers'

const message = useMessage()
const members = ref<FamilyMember[]>([])
const loading = ref(false)
const showModal = ref(false)
const saving = ref(false)
const editing = ref<FamilyMember | null>(null)
const formRef = ref<FormInst | null>(null)
const form = ref({ name: '', relation: '', phone: '' })

const rules: FormRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  relation: [{ required: true, message: '请输入与户主关系', trigger: 'blur' }],
}

const columns: DataTableColumns<FamilyMember> = [
  { title: '姓名', key: 'name' },
  { title: '与户主关系', key: 'relation' },
  { title: '联系电话', key: 'phone', render: row => row.phone || '-' },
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
          onClick: () => toggleStatus(row),
        }, { default: () => row.status === 'ACTIVE' ? '停用' : '启用' }),
      ],
    }),
  },
]

async function fetchMembers() {
  loading.value = true
  try {
    const { data } = await familyMembersApi.list()
    members.value = data
  } catch {
    message.error('加载失败')
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editing.value = null
  form.value = { name: '', relation: '', phone: '' }
  showModal.value = true
}

function openEdit(member: FamilyMember) {
  editing.value = member
  form.value = { name: member.name, relation: member.relation, phone: member.phone || '' }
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
    const payload = { name: form.value.name, relation: form.value.relation, phone: form.value.phone || undefined }
    if (editing.value) {
      await familyMembersApi.update(editing.value.id, payload)
      message.success('已更新')
    } else {
      await familyMembersApi.create(payload)
      message.success('已创建')
    }
    showModal.value = false
    fetchMembers()
  } catch {
    message.error('操作失败')
  } finally {
    saving.value = false
  }
}

async function toggleStatus(member: FamilyMember) {
  const newStatus = member.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
  try {
    await familyMembersApi.updateStatus(member.id, newStatus)
    message.success(newStatus === 'INACTIVE' ? '已停用' : '已启用')
    fetchMembers()
  } catch {
    message.error('操作失败')
  }
}

onMounted(fetchMembers)
</script>
