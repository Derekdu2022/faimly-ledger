<template>
  <div class="contacts-page">
    <van-nav-bar title="往来对象" fixed placeholder>
      <template #right>
        <van-icon
          name="plus"
          size="20"
          style="min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center"
          @click="openAddDialog"
        />
      </template>
    </van-nav-bar>

    <!-- Search bar -->
    <van-search
      v-model="keyword"
      placeholder="搜索姓名或关系标签"
      @search="onSearch"
      @clear="onClear"
      show-action
    >
      <template #action>
        <div @click="onSearch" style="min-height:44px;display:flex;align-items:center;padding:0 8px">搜索</div>
      </template>
    </van-search>

    <!-- Contact list -->
    <van-pull-refresh v-model="refreshing" @refresh="loadContacts">
      <van-empty v-if="!loading && contacts.length === 0" description="暂无联系人" />
      <van-cell-group inset v-if="contacts.length > 0">
        <van-swipe-cell
          v-for="contact in contacts"
          :key="contact.id"
        >
          <van-cell
            :title="contact.name"
            :label="contact.relationTag || ''"
            :value="contact.phone || ''"
            style="min-height:44px"
            @click="openEditDialog(contact)"
          />
          <template #right>
            <van-button
              square
              type="danger"
              text="删除"
              style="height:100%;min-width:65px"
              @click="handleDelete(contact)"
            />
          </template>
        </van-swipe-cell>
      </van-cell-group>
    </van-pull-refresh>

    <!-- Bottom tab bar -->
    <van-tabbar v-model="activeTab" fixed>
      <van-tabbar-item icon="records" name="records" @click="$router.push('/records')">记录</van-tabbar-item>
      <van-tabbar-item icon="friends-o" name="contacts" @click="$router.push('/contacts')">联系人</van-tabbar-item>
      <van-tabbar-item icon="chart-trending-o" name="statistics" @click="$router.push('/statistics')">统计</van-tabbar-item>
    </van-tabbar>

    <!-- Add/Edit dialog -->
    <van-dialog
      v-model:show="showDialog"
      :title="editingContact ? '编辑联系人' : '新增联系人'"
      show-cancel-button
      :before-close="beforeDialogClose"
    >
      <van-form ref="formRef" class="dialog-form">
        <van-field
          v-model="dialogForm.name"
          label="姓名"
          placeholder="请输入姓名（必填）"
          :rules="[{ required: true, message: '请输入姓名' }]"
          required
        />
        <van-field
          v-model="dialogForm.relationTag"
          label="关系标签"
          placeholder="如：亲戚、同事（可选）"
        />
        <van-field
          v-model="dialogForm.phone"
          label="联系电话"
          type="tel"
          placeholder="请输入电话（可选）"
        />
        <van-field
          v-model="dialogForm.remark"
          label="备注"
          type="textarea"
          placeholder="备注（可选）"
          rows="2"
        />
      </van-form>
    </van-dialog>

    <!-- Delete confirm dialog -->
    <van-dialog
      v-model:show="showDeleteConfirm"
      title="确认删除"
      :message="`确认删除联系人「${deletingContact?.name}」？`"
      show-cancel-button
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { contactsApi, type Contact } from '../api/contacts'

const router = useRouter()

const contacts = ref<Contact[]>([])
const loading = ref(false)
const refreshing = ref(false)
const keyword = ref('')
const activeTab = ref('contacts')

// Dialog state
const showDialog = ref(false)
const editingContact = ref<Contact | null>(null)
const formRef = ref()
const dialogForm = reactive({
  name: '',
  relationTag: '',
  phone: '',
  remark: '',
})

// Delete state
const showDeleteConfirm = ref(false)
const deletingContact = ref<Contact | null>(null)

async function loadContacts() {
  loading.value = true
  try {
    const params = keyword.value ? { keyword: keyword.value } : undefined
    const { data } = await contactsApi.list(params)
    contacts.value = data.data || []
  } catch {
    showToast({ message: '加载失败', type: 'fail' })
  } finally {
    loading.value = false
    refreshing.value = false
  }
}

function onSearch() {
  loadContacts()
}

function onClear() {
  keyword.value = ''
  loadContacts()
}

function openAddDialog() {
  editingContact.value = null
  dialogForm.name = ''
  dialogForm.relationTag = ''
  dialogForm.phone = ''
  dialogForm.remark = ''
  showDialog.value = true
}

function openEditDialog(contact: Contact) {
  editingContact.value = contact
  dialogForm.name = contact.name
  dialogForm.relationTag = contact.relationTag || ''
  dialogForm.phone = contact.phone || ''
  dialogForm.remark = contact.remark || ''
  showDialog.value = true
}

async function beforeDialogClose(action: string) {
  if (action === 'cancel') return true
  // Validate form
  try {
    await formRef.value?.validate()
  } catch {
    return false
  }

  try {
    const payload = {
      name: dialogForm.name,
      ...(dialogForm.relationTag ? { relationTag: dialogForm.relationTag } : {}),
      ...(dialogForm.phone ? { phone: dialogForm.phone } : {}),
      ...(dialogForm.remark ? { remark: dialogForm.remark } : {}),
    }

    if (editingContact.value) {
      await contactsApi.update(editingContact.value.id, payload)
      showToast({ message: '修改成功', type: 'success' })
    } else {
      await contactsApi.create(payload)
      showToast({ message: '新增成功', type: 'success' })
    }
    await loadContacts()
    return true
  } catch (err: unknown) {
    const error = err as { response?: { data?: { message?: string } } }
    showToast({ message: error.response?.data?.message || '操作失败', type: 'fail' })
    return false
  }
}

function handleDelete(contact: Contact) {
  deletingContact.value = contact
  showDeleteConfirm.value = true
}

async function confirmDelete() {
  if (!deletingContact.value) return
  try {
    await contactsApi.delete(deletingContact.value.id)
    showToast({ message: '删除成功', type: 'success' })
    await loadContacts()
  } catch (err: unknown) {
    const error = err as { response?: { status?: number; data?: { message?: string } } }
    if (error.response?.status === 409) {
      showToast({ message: '该联系人存在关联记录，无法删除', type: 'fail', duration: 3000 })
    } else {
      showToast({ message: error.response?.data?.message || '删除失败', type: 'fail' })
    }
  }
}

onMounted(() => {
  loadContacts()
})
</script>

<style scoped>
.contacts-page {
  background: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 60px;
}

.dialog-form {
  padding: 8px 0;
}
</style>
