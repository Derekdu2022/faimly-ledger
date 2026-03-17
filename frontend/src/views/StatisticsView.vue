<template>
  <div class="statistics-page">
    <van-nav-bar title="统计概览" fixed placeholder />

    <!-- Date range filter -->
    <div class="date-filter">
      <van-field
        v-model="startDate"
        label="开始"
        placeholder="YYYY-MM-DD"
        clearable
        @blur="loadAll"
        style="flex:1"
      />
      <span class="date-sep">至</span>
      <van-field
        v-model="endDate"
        label="结束"
        placeholder="YYYY-MM-DD"
        clearable
        @blur="loadAll"
        style="flex:1"
      />
    </div>

    <van-loading v-if="loading" type="spinner" class="page-loading" />

    <template v-else>
      <!-- Overview cards -->
      <div class="section-title">收支总览</div>
      <div class="overview-cards">
        <div class="overview-card income">
          <div class="card-label">总收入</div>
          <div class="card-amount">¥{{ formatAmount(overview.totalIncome) }}</div>
        </div>
        <div class="overview-card expense">
          <div class="card-label">总支出</div>
          <div class="card-amount">¥{{ formatAmount(overview.totalExpense) }}</div>
        </div>
        <div class="overview-card" :class="overview.netBalance >= 0 ? 'income' : 'expense'">
          <div class="card-label">净差额</div>
          <div class="card-amount">{{ overview.netBalance >= 0 ? '+' : '' }}¥{{ formatAmount(overview.netBalance) }}</div>
        </div>
      </div>

      <!-- Category breakdown -->
      <div class="section-title">按分类汇总</div>
      <van-cell-group inset>
        <van-empty v-if="categoryStats.length === 0" description="暂无数据" />
        <div v-for="cat in categoryStats" :key="cat.categoryId" class="stat-row">
          <div class="stat-row-header">
            <span class="stat-name">{{ cat.categoryName }}</span>
            <span class="stat-count">{{ cat.count }} 条</span>
          </div>
          <div class="stat-bars">
            <div class="bar-row">
              <span class="bar-label income-text">收入</span>
              <div class="bar-track">
                <div class="bar-fill income-bg" :style="{ width: getBarWidth(cat.totalIncome, maxCategoryAmount) }" />
              </div>
              <span class="bar-value income-text">¥{{ formatAmount(cat.totalIncome) }}</span>
            </div>
            <div class="bar-row">
              <span class="bar-label expense-text">支出</span>
              <div class="bar-track">
                <div class="bar-fill expense-bg" :style="{ width: getBarWidth(cat.totalExpense, maxCategoryAmount) }" />
              </div>
              <span class="bar-value expense-text">¥{{ formatAmount(cat.totalExpense) }}</span>
            </div>
          </div>
        </div>
      </van-cell-group>

      <!-- Contact breakdown -->
      <div class="section-title">按联系人汇总</div>
      <van-cell-group inset>
        <van-empty v-if="contactStats.length === 0" description="暂无数据" />
        <van-cell
          v-for="(contact, index) in contactStats"
          :key="contact.contactId"
          :title="contact.contactName"
          style="min-height:44px"
        >
          <template #label>
            <span class="income-text">收 ¥{{ formatAmount(contact.totalIncome) }}</span>
            <span style="margin:0 8px">|</span>
            <span class="expense-text">支 ¥{{ formatAmount(contact.totalExpense) }}</span>
          </template>
          <template #value>
            <span :class="contact.netBalance >= 0 ? 'income-text' : 'expense-text'">
              {{ contact.netBalance >= 0 ? '+' : '' }}¥{{ formatAmount(contact.netBalance) }}
            </span>
          </template>
          <template #right-icon>
            <van-tag type="primary" plain style="margin-left:4px">{{ index + 1 }}</van-tag>
          </template>
        </van-cell>
      </van-cell-group>

      <!-- Monthly trend -->
      <div class="section-title">月度趋势</div>
      <van-cell-group inset>
        <van-empty v-if="trendData.length === 0" description="暂无数据" />
        <div v-for="item in trendData" :key="item.month" class="stat-row">
          <div class="stat-row-header">
            <span class="stat-name">{{ item.month }}</span>
          </div>
          <div class="stat-bars">
            <div class="bar-row">
              <span class="bar-label income-text">收入</span>
              <div class="bar-track">
                <div class="bar-fill income-bg" :style="{ width: getBarWidth(item.totalIncome, maxTrendAmount) }" />
              </div>
              <span class="bar-value income-text">¥{{ formatAmount(item.totalIncome) }}</span>
            </div>
            <div class="bar-row">
              <span class="bar-label expense-text">支出</span>
              <div class="bar-track">
                <div class="bar-fill expense-bg" :style="{ width: getBarWidth(item.totalExpense, maxTrendAmount) }" />
              </div>
              <span class="bar-value expense-text">¥{{ formatAmount(item.totalExpense) }}</span>
            </div>
          </div>
        </div>
      </van-cell-group>
    </template>

    <!-- Bottom tab bar -->
    <van-tabbar v-model="activeTab" fixed>
      <van-tabbar-item icon="records" name="records" @click="$router.push('/records')">记录</van-tabbar-item>
      <van-tabbar-item icon="friends-o" name="contacts" @click="$router.push('/contacts')">联系人</van-tabbar-item>
      <van-tabbar-item icon="chart-trending-o" name="statistics" @click="$router.push('/statistics')">统计</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { statisticsApi, type OverviewStats, type CategoryStats, type ContactStats, type TrendData } from '../api/statistics'

const router = useRouter()
const activeTab = ref('statistics')
const loading = ref(false)

const startDate = ref('')
const endDate = ref('')

const overview = ref<OverviewStats>({ totalIncome: 0, totalExpense: 0, netBalance: 0 })
const categoryStats = ref<CategoryStats[]>([])
const contactStats = ref<ContactStats[]>([])
const trendData = ref<TrendData[]>([])

const maxCategoryAmount = computed(() => {
  if (categoryStats.value.length === 0) return 1
  return Math.max(...categoryStats.value.flatMap(c => [c.totalIncome, c.totalExpense]), 1)
})

const maxTrendAmount = computed(() => {
  if (trendData.value.length === 0) return 1
  return Math.max(...trendData.value.flatMap(t => [t.totalIncome, t.totalExpense]), 1)
})

function formatAmount(fen: number): string {
  return (Math.abs(fen) / 100).toFixed(2)
}

function getBarWidth(value: number, max: number): string {
  if (max === 0) return '0%'
  return `${Math.round((value / max) * 100)}%`
}

async function loadAll() {
  loading.value = true
  const params = {
    ...(startDate.value ? { startDate: startDate.value } : {}),
    ...(endDate.value ? { endDate: endDate.value } : {}),
  }

  const [overviewRes, categoryRes, contactRes, trendRes] = await Promise.allSettled([
    statisticsApi.overview(params),
    statisticsApi.byCategory(params),
    statisticsApi.byContact(params),
    statisticsApi.trend(params),
  ])

  if (overviewRes.status === 'fulfilled') overview.value = overviewRes.value.data
  if (categoryRes.status === 'fulfilled') categoryStats.value = categoryRes.value.data.data || []
  if (contactRes.status === 'fulfilled') contactStats.value = contactRes.value.data.data || []
  if (trendRes.status === 'fulfilled') trendData.value = trendRes.value.data.data || []

  loading.value = false
}

onMounted(() => {
  loadAll()
})
</script>

<style scoped>
.statistics-page {
  background: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 80px;
}

.date-filter {
  display: flex;
  align-items: center;
  background: #fff;
  padding: 0 8px;
  border-bottom: 1px solid #ebedf0;
}

.date-sep {
  font-size: 14px;
  color: #646566;
  white-space: nowrap;
  padding: 0 4px;
}

.page-loading {
  display: flex;
  justify-content: center;
  padding: 60px 0;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #323233;
  padding: 16px 16px 8px;
}

.overview-cards {
  display: flex;
  gap: 8px;
  padding: 0 12px 12px;
}

.overview-card {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  padding: 12px 8px;
  text-align: center;
  border-top: 3px solid #ebedf0;
}

.overview-card.income { border-top-color: #07c160; }
.overview-card.expense { border-top-color: #ee0a24; }

.card-label {
  font-size: 12px;
  color: #969799;
  margin-bottom: 6px;
}

.card-amount {
  font-size: 14px;
  font-weight: 600;
  color: #323233;
  word-break: break-all;
}

.stat-row {
  padding: 12px 16px;
  border-bottom: 1px solid #f7f8fa;
}

.stat-row:last-child { border-bottom: none; }

.stat-row-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.stat-name {
  font-size: 14px;
  color: #323233;
  font-weight: 500;
}

.stat-count {
  font-size: 12px;
  color: #969799;
}

.stat-bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.bar-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 20px;
}

.bar-label {
  font-size: 11px;
  width: 24px;
  flex-shrink: 0;
}

.bar-track {
  flex: 1;
  height: 8px;
  background: #f2f3f5;
  border-radius: 4px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease;
  min-width: 2px;
}

.bar-value {
  font-size: 11px;
  width: 70px;
  text-align: right;
  flex-shrink: 0;
}

.income-text { color: #07c160; }
.expense-text { color: #ee0a24; }
.income-bg { background: #07c160; }
.expense-bg { background: #ee0a24; }
</style>
