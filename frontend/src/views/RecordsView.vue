<template>
  <div class="records-page">
    <!-- Top bar -->
    <van-nav-bar title="人情记录" fixed placeholder>
      <template #right>
        <van-icon name="filter-o" size="20" style="min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center" @click="showFilter = true" />
      </template>
    </van-nav-bar>

    <!-- Sort bar -->
    <div class="sort-bar">
      <span class="sort-label">排序：</span>
      <van-button
        size="small"
        :type="sortOrder === 'DESC' ? 'primary' : 'default'"
        @click="toggleSort"
        style="min-height:44px;padding:0 16px"
      >
        {{ sortOrder === 'DESC' ? '最新在前' : '最早在前' }}
      </van-button>
      <span class="total-info" v-if="total > 0">共 {{ total }} 条</span>
    </div>

    <!-- Record list with pull-refresh and load-more -->
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
      >
        <van-empty v-if="!loading && records.length === 0" description="暂无记录" />
        <div
          v-for="record in records"
          :key="record.id"
          class="record-item"
          @click="goEdit(record.id)"
        >
          <div class="record-main">
            <div class="record-contact">{{ record.contactName }}</div>
            <div
              class="record-amount"
              :class="record.direction === 'INCOME' ? 'income' : 'expense'"
            >
              {{ record.direction === 'INCOME' ? '+' : '-' }}¥{{ formatAmount(record.amount) }}
            </div>
          </div>
          <div class="record-sub">
            <span class="record-category">{{ record.categoryName }}</span>
            <span v-if="record.eventName" class="record-event">{{ record.eventName }}</span>
            <span class="record-date">{{ record.occurredAt }}</span>
          </div>
          <div v-if="record.remark" class="record-remark">{{ record.remark }}</div>
        </div>
      </van-list>
    </van-pull-refresh>

    <!-- FAB: add new record -->
    <div class="fab-wrap">
      <van-button
        type="primary"
        round
        icon="plus"
        class="fab-btn"
        @click="$router.push('/records/new')"
        aria-label="新增记录"
      />
    </div>

    <!-- Bottom tab bar -->
    <van-tabbar v-model="activeTab" fixed>
      <van-tabbar-item icon="records" name="records" @click="$router.push('/records')">记录</van-tabbar-item>
      <van-tabbar-item icon="friends-o" name="contacts" @click="$router.push('/contacts')">联系人</van-tabbar-item>
      <van-tabbar-item icon="chart-trending-o" name="statistics" @click="$router.push('/statistics')">统计</van-tabbar-item>
    </van-tabbar>

    <!-- Filter popup -->
    <van-popup v-model:show="showFilter" position="right" :style="{ width: '80%', height: '100%' }">
      <div class="filter-panel">
        <div class="filter-header">
          <span>筛选条件</span>
          <van-icon name="cross" size="20" style="min-width:44px;min-height:44px;display:flex;align-items:center" @click="showFilter = false" />
        </div>

        <div class="filter-section">
          <div class="filter-title">收支方向</div>
          <van-radio-group v-model="filter.direction" direction="horizontal">
            <van-radio name="">全部</van-radio>
            <van-radio name="INCOME">收入</van-radio>
            <van-radio name="EXPENSE">支出</van-radio>
          </van-radio-group>
        </div>

        <div class="filter-section">
          <div class="filter-title">分类</div>
          <van-dropdown-menu>
            <van-dropdown-item v-model="filter.categoryId" :options="categoryOptions" />
          </van-dropdown-menu>
        </div>

        <div class="filter-section">
          <div class="filter-title">日期范围</div>
          <van-field
            v-model="filter.startDate"
            label="开始日期"
            placeholder="YYYY-MM-DD"
            clearable
          />
          <van-field
            v-model="filter.endDate"
            label="结束日期"
            placeholder="YYYY-MM-DD"
            clearable
          />
        </div>

        <div class="filter-actions">
          <van-button block plain @click="resetFilter" style="min-height:44px">重置</van-button>
          <van-button block type="primary" @click="applyFilter" style="min-height:44px">应用</van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { recordsApi, type GiftRecord } from '../api/records'
import { categoriesApi } from '../api/categories'

const router = useRouter()

const records = ref<GiftRecord[]>([])
const loading = ref(false)
const finished = ref(false)
const refreshing = ref(false)
const total = ref(0)
const page = ref(1)
const pageSize = 20
const sortOrder = ref<'ASC' | 'DESC'>('DESC')
const showFilter = ref(false)
const activeTab = ref('records')

const filter = reactive({
  direction: '' as '' | 'INCOME' | 'EXPENSE',
  categoryId: 0,
  startDate: '',
  endDate: '',
})

const categoryOptions = ref([{ text: '全部分类', value: 0 }])

function formatAmount(fen: number): string {
  return (fen / 100).toFixed(2)
}

function goEdit(id: number) {
  router.push(`/records/${id}/edit`)
}

function toggleSort() {
  sortOrder.value = sortOrder.value === 'DESC' ? 'ASC' : 'DESC'
  resetAndLoad()
}

async function loadCategories() {
  try {
    const { data } = await categoriesApi.list()
    const cats = data.data || []
    categoryOptions.value = [
      { text: '全部分类', value: 0 },
      ...cats.map(c => ({ text: c.name, value: c.id })),
    ]
  } catch {
    // ignore
  }
}

async function fetchRecords(reset = false) {
  if (reset) {
    page.value = 1
    finished.value = false
  }

  try {
    const params: Record<string, unknown> = {
      page: page.value,
      pageSize,
      sort: 'occurredAt',
      order: sortOrder.value,
    }
    if (filter.direction) params.direction = filter.direction
    if (filter.categoryId) params.categoryId = filter.categoryId
    if (filter.startDate) params.startDate = filter.startDate
    if (filter.endDate) params.endDate = filter.endDate

    const { data } = await recordsApi.list(params as Parameters<typeof recordsApi.list>[0])
    const newRecords = data.data || []
    total.value = data.total

    if (reset) {
      records.value = newRecords
    } else {
      records.value.push(...newRecords)
    }

    if (records.value.length >= data.total) {
      finished.value = true
    } else {
      page.value++
    }
  } catch {
    finished.value = true
  }
}

async function onLoad() {
  await fetchRecords()
  loading.value = false
}

async function onRefresh() {
  await fetchRecords(true)
  refreshing.value = false
}

function resetAndLoad() {
  records.value = []
  finished.value = false
  loading.value = true
  fetchRecords(true).finally(() => { loading.value = false })
}

function resetFilter() {
  filter.direction = ''
  filter.categoryId = 0
  filter.startDate = ''
  filter.endDate = ''
}

function applyFilter() {
  showFilter.value = false
  resetAndLoad()
}

onMounted(() => {
  loadCategories()
})
</script>

<style scoped>
.records-page {
  background: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 100px;
}

.sort-bar {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  background: #fff;
  border-bottom: 1px solid #ebedf0;
  gap: 8px;
}

.sort-label {
  font-size: 14px;
  color: #646566;
}

.total-info {
  margin-left: auto;
  font-size: 12px;
  color: #969799;
}

.record-item {
  background: #fff;
  margin: 8px 12px;
  border-radius: 8px;
  padding: 12px 16px;
  cursor: pointer;
  min-height: 44px;
}

.record-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.record-contact {
  font-size: 16px;
  font-weight: 500;
  color: #323233;
}

.record-amount {
  font-size: 18px;
  font-weight: 600;
}

.record-amount.income {
  color: #07c160;
}

.record-amount.expense {
  color: #ee0a24;
}

.record-sub {
  display: flex;
  gap: 8px;
  font-size: 12px;
  color: #969799;
  flex-wrap: wrap;
}

.record-remark {
  margin-top: 4px;
  font-size: 12px;
  color: #c8c9cc;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fab-wrap {
  position: fixed;
  right: 20px;
  bottom: 70px;
  z-index: 100;
}

.fab-btn {
  width: 56px;
  height: 56px;
  font-size: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.filter-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 16px;
  overflow-y: auto;
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
  min-height: 44px;
}

.filter-section {
  margin-bottom: 20px;
}

.filter-title {
  font-size: 14px;
  color: #646566;
  margin-bottom: 8px;
}

.filter-actions {
  margin-top: auto;
  display: flex;
  gap: 12px;
  padding-top: 20px;
}
</style>
