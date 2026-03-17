<template>
  <div class="record-form-page">
    <van-nav-bar
      :title="isEdit ? '编辑记录' : '新增记录'"
      left-arrow
      @click-left="$router.back()"
      fixed
      placeholder
    />

    <van-form @submit="handleSubmit" class="form-body">
      <!-- Contact (required) -->
      <van-cell-group inset title="基本信息">
        <van-field
          v-model="form.contactName"
          label="往来对象"
          placeholder="请选择往来对象"
          readonly
          is-link
          :rules="[{ required: true, message: '请选择往来对象' }]"
          @click="showContactPicker = true"
        />

        <!-- Direction toggle -->
        <van-field label="收支方向" :rules="[{ required: true }]">
          <template #input>
            <van-radio-group v-model="form.direction" direction="horizontal">
              <van-radio name="INCOME" style="min-height:44px;align-items:center">收入</van-radio>
              <van-radio name="EXPENSE" style="min-height:44px;align-items:center">支出</van-radio>
            </van-radio-group>
          </template>
        </van-field>

        <!-- Amount (yuan, stored as fen) -->
        <van-field
          v-model="amountYuan"
          label="金额（元）"
          type="number"
          placeholder="请输入金额"
          :rules="[
            { required: true, message: '请输入金额' },
            { validator: validateAmount, message: '金额必须为正整数' }
          ]"
        />

        <!-- Category (required) -->
        <van-field
          v-model="form.categoryName"
          label="分类"
          placeholder="请选择分类"
          readonly
          is-link
          :rules="[{ required: true, message: '请选择分类' }]"
          @click="showCategoryPicker = true"
        />

        <!-- Date (required) -->
        <van-field
          v-model="form.occurredAt"
          label="发生日期"
          placeholder="请选择日期"
          readonly
          is-link
          :rules="[{ required: true, message: '请选择日期' }]"
          @click="showDatePicker = true"
        />
      </van-cell-group>

      <!-- Optional fields -->
      <van-cell-group inset title="可选信息" style="margin-top:12px">
        <van-field
          v-model="form.eventName"
          label="关联事件"
          placeholder="请选择事件（可选）"
          readonly
          is-link
          clearable
          @click="showEventPicker = true"
        >
          <template #right-icon>
            <van-icon v-if="form.eventId" name="cross" @click.stop="clearEvent" style="min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center" />
          </template>
        </van-field>

        <van-field
          v-model="form.familyMemberName"
          label="家庭成员"
          placeholder="请选择家庭成员（可选）"
          readonly
          is-link
          @click="showFamilyMemberPicker = true"
        >
          <template #right-icon>
            <van-icon v-if="form.familyMemberId" name="cross" @click.stop="clearFamilyMember" style="min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center" />
          </template>
        </van-field>

        <van-field
          v-model="form.remark"
          label="备注"
          type="textarea"
          placeholder="请输入备注（最多500字）"
          maxlength="500"
          show-word-limit
          rows="3"
          :rules="[{ validator: validateRemark, message: '备注不能超过500字符' }]"
        />
      </van-cell-group>

      <div class="form-actions">
        <van-button
          v-if="isEdit"
          plain
          type="danger"
          block
          @click="handleDelete"
          style="min-height:44px;margin-bottom:12px"
        >
          删除记录
        </van-button>
        <van-button
          type="primary"
          block
          native-type="submit"
          :loading="submitting"
          style="min-height:44px"
        >
          {{ isEdit ? '保存修改' : '保存记录' }}
        </van-button>
      </div>
    </van-form>

    <!-- Contact picker -->
    <van-popup v-model:show="showContactPicker" position="bottom" round>
      <van-picker
        :columns="contactColumns"
        @confirm="onContactConfirm"
        @cancel="showContactPicker = false"
        show-toolbar
        title="选择往来对象"
      />
    </van-popup>

    <!-- Category picker -->
    <van-popup v-model:show="showCategoryPicker" position="bottom" round>
      <van-picker
        :columns="categoryColumns"
        @confirm="onCategoryConfirm"
        @cancel="showCategoryPicker = false"
        show-toolbar
        title="选择分类"
      />
    </van-popup>

    <!-- Date picker -->
    <van-popup v-model:show="showDatePicker" position="bottom" round>
      <van-date-picker
        v-model="dateParts"
        @confirm="onDateConfirm"
        @cancel="showDatePicker = false"
        title="选择日期"
      />
    </van-popup>

    <!-- Event picker -->
    <van-popup v-model:show="showEventPicker" position="bottom" round>
      <van-picker
        :columns="eventColumns"
        @confirm="onEventConfirm"
        @cancel="showEventPicker = false"
        show-toolbar
        title="选择事件"
      />
    </van-popup>

    <!-- Family member picker -->
    <van-popup v-model:show="showFamilyMemberPicker" position="bottom" round>
      <van-picker
        :columns="familyMemberColumns"
        @confirm="onFamilyMemberConfirm"
        @cancel="showFamilyMemberPicker = false"
        show-toolbar
        title="选择家庭成员"
      />
    </van-popup>

    <!-- Delete confirm dialog -->
    <van-dialog
      v-model:show="showDeleteConfirm"
      title="确认删除"
      message="删除后记录将被软删除，确认继续？"
      show-cancel-button
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import { recordsApi } from '../api/records'
import { contactsApi } from '../api/contacts'
import { categoriesApi } from '../api/categories'
import { eventsApi } from '../api/events'
import { familyMembersApi } from '../api/familyMembers'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => !!route.params.id)
const recordId = computed(() => Number(route.params.id))

const submitting = ref(false)
const showDeleteConfirm = ref(false)

// Picker visibility
const showContactPicker = ref(false)
const showCategoryPicker = ref(false)
const showDatePicker = ref(false)
const showEventPicker = ref(false)
const showFamilyMemberPicker = ref(false)

// Form state
const form = reactive({
  contactId: 0,
  contactName: '',
  direction: 'INCOME' as 'INCOME' | 'EXPENSE',
  categoryId: 0,
  categoryName: '',
  occurredAt: '',
  eventId: 0,
  eventName: '',
  familyMemberId: 0,
  familyMemberName: '',
  remark: '',
})

const amountYuan = ref('')
const dateParts = ref(['', '', ''])

// Picker data
interface PickerOption { text: string; value: number }
const contactColumns = ref<PickerOption[]>([])
const categoryColumns = ref<PickerOption[]>([])
const eventColumns = ref<PickerOption[]>([])
const familyMemberColumns = ref<PickerOption[]>([])

// Validators
function validateAmount(val: string) {
  const n = Number(val)
  return Number.isInteger(n) && n > 0
}

function validateRemark(val: string) {
  return !val || val.length <= 500
}

// Picker confirm handlers
function onContactConfirm({ selectedOptions }: { selectedOptions: PickerOption[] }) {
  const opt = selectedOptions[0]
  form.contactId = opt.value
  form.contactName = opt.text
  showContactPicker.value = false
}

function onCategoryConfirm({ selectedOptions }: { selectedOptions: PickerOption[] }) {
  const opt = selectedOptions[0]
  form.categoryId = opt.value
  form.categoryName = opt.text
  showCategoryPicker.value = false
}

function onDateConfirm({ selectedValues }: { selectedValues: string[] }) {
  form.occurredAt = selectedValues.join('-')
  showDatePicker.value = false
}

function onEventConfirm({ selectedOptions }: { selectedOptions: PickerOption[] }) {
  const opt = selectedOptions[0]
  form.eventId = opt.value
  form.eventName = opt.text
  showEventPicker.value = false
}

function onFamilyMemberConfirm({ selectedOptions }: { selectedOptions: PickerOption[] }) {
  const opt = selectedOptions[0]
  form.familyMemberId = opt.value
  form.familyMemberName = opt.text
  showFamilyMemberPicker.value = false
}

function clearEvent() {
  form.eventId = 0
  form.eventName = ''
}

function clearFamilyMember() {
  form.familyMemberId = 0
  form.familyMemberName = ''
}

async function loadPickerData() {
  const [contactsRes, categoriesRes, eventsRes, familyRes] = await Promise.allSettled([
    contactsApi.list(),
    categoriesApi.list(),
    eventsApi.list(),
    familyMembersApi.list(),
  ])

  if (contactsRes.status === 'fulfilled') {
    contactColumns.value = (contactsRes.value.data.data || []).map(c => ({ text: c.name, value: c.id }))
  }
  if (categoriesRes.status === 'fulfilled') {
    categoryColumns.value = (categoriesRes.value.data.data || [])
      .filter(c => c.status === 'ACTIVE')
      .map(c => ({ text: c.name, value: c.id }))
  }
  if (eventsRes.status === 'fulfilled') {
    eventColumns.value = (eventsRes.value.data.data || []).map(e => ({ text: e.name, value: e.id }))
  }
  if (familyRes.status === 'fulfilled') {
    familyMemberColumns.value = (familyRes.value.data.data || [])
      .filter(m => m.status === 'ACTIVE')
      .map(m => ({ text: `${m.name}（${m.relation}）`, value: m.id }))
  }
}

async function loadRecord() {
  if (!isEdit.value) return
  try {
    const { data } = await recordsApi.getById(recordId.value)
    form.contactId = data.contactId
    form.contactName = data.contactName
    form.direction = data.direction
    form.categoryId = data.categoryId
    form.categoryName = data.categoryName
    form.occurredAt = data.occurredAt
    form.eventId = data.eventId || 0
    form.eventName = data.eventName || ''
    form.familyMemberId = data.familyMemberId || 0
    form.familyMemberName = data.familyMemberName || ''
    form.remark = data.remark || ''
    amountYuan.value = String(data.amount / 100)
    const parts = data.occurredAt.split('-')
    dateParts.value = parts
  } catch {
    showToast({ message: '加载记录失败', type: 'fail' })
    router.back()
  }
}

async function handleSubmit() {
  submitting.value = true
  try {
    const payload = {
      contactId: form.contactId,
      amount: Math.round(Number(amountYuan.value) * 100),
      direction: form.direction,
      categoryId: form.categoryId,
      occurredAt: form.occurredAt,
      ...(form.eventId ? { eventId: form.eventId } : {}),
      ...(form.familyMemberId ? { familyMemberId: form.familyMemberId } : {}),
      ...(form.remark ? { remark: form.remark } : {}),
    }

    if (isEdit.value) {
      await recordsApi.update(recordId.value, payload)
      showToast({ message: '修改成功', type: 'success' })
    } else {
      await recordsApi.create(payload)
      showToast({ message: '保存成功', type: 'success' })
    }
    router.back()
  } catch (err: unknown) {
    const error = err as { response?: { data?: { message?: string } } }
    showToast({ message: error.response?.data?.message || '保存失败', type: 'fail' })
  } finally {
    submitting.value = false
  }
}

function handleDelete() {
  showDeleteConfirm.value = true
}

async function confirmDelete() {
  try {
    await recordsApi.delete(recordId.value)
    showToast({ message: '删除成功', type: 'success' })
    router.back()
  } catch {
    showToast({ message: '删除失败', type: 'fail' })
  }
}

onMounted(async () => {
  await loadPickerData()
  await loadRecord()
  // Set default date to today if new record
  if (!isEdit.value && !form.occurredAt) {
    const today = new Date()
    const y = today.getFullYear()
    const m = String(today.getMonth() + 1).padStart(2, '0')
    const d = String(today.getDate()).padStart(2, '0')
    form.occurredAt = `${y}-${m}-${d}`
    dateParts.value = [String(y), m, d]
  }
})
</script>

<style scoped>
.record-form-page {
  background: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 20px;
}

.form-body {
  padding-top: 8px;
}

.form-actions {
  padding: 20px 16px;
}
</style>
