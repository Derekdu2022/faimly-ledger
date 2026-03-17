<template>
  <n-layout style="height: 100vh">
    <n-layout-header bordered style="padding: 0 24px; height: 56px; display: flex; align-items: center; justify-content: space-between;">
      <span style="font-size: 18px; font-weight: 600;">家庭人情记账 · 管理后台</span>
      <n-button text @click="handleLogout">退出登录</n-button>
    </n-layout-header>
    <n-layout has-sider style="height: calc(100vh - 56px)">
      <n-layout-sider bordered :width="200" content-style="padding: 12px 0;">
        <n-menu :options="menuOptions" :value="activeKey" @update:value="handleMenuSelect" />
      </n-layout-sider>
      <n-layout-content content-style="padding: 24px;">
        <router-view :key="route.fullPath" />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { NLayout, NLayoutHeader, NLayoutSider, NLayoutContent, NMenu, NButton } from 'naive-ui'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const activeKey = computed(() => route.name as string)

const menuOptions = [
  { label: '用户管理', key: 'Users' },
  { label: '家庭成员管理', key: 'FamilyMembers' },
  { label: '分类管理', key: 'Categories' },
  { label: '审计日志', key: 'AuditLogs' },
  { label: '系统配置', key: 'Config' },
]

function handleMenuSelect(key: string) {
  router.push({ name: key })
}

async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}
</script>
