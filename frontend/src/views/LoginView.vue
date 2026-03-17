<template>
  <div class="login-page">
    <div class="login-header">
      <h1>家庭人情记账</h1>
      <p>记录每一份人情往来</p>
    </div>

    <van-form @submit="handleLogin" class="login-form">
      <van-cell-group inset>
        <van-field
          v-model="username"
          name="username"
          label="用户名"
          placeholder="请输入用户名"
          :rules="[{ required: true, message: '请输入用户名' }]"
          autocomplete="username"
        />
        <van-field
          v-model="password"
          type="password"
          name="password"
          label="密码"
          placeholder="请输入密码"
          :rules="[{ required: true, message: '请输入密码' }]"
          autocomplete="current-password"
        />
      </van-cell-group>

      <div class="login-btn-wrap">
        <van-button
          round
          block
          type="primary"
          native-type="submit"
          :loading="loading"
          loading-text="登录中..."
        >
          登录
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  try {
    await authStore.login(username.value, password.value)
    router.push('/records')
  } catch (err: unknown) {
    const error = err as { response?: { data?: { message?: string }; status?: number } }
    if (error.response?.status === 423) {
      showToast({ message: '账户已锁定，请15分钟后重试', type: 'fail' })
    } else if (error.response?.status === 401) {
      showToast({ message: '用户名或密码错误', type: 'fail' })
    } else {
      showToast({ message: error.response?.data?.message || '登录失败，请重试', type: 'fail' })
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #f7f8fa;
  padding: 0 16px;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.login-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #323233;
  margin: 0 0 8px;
}

.login-header p {
  font-size: 14px;
  color: #969799;
  margin: 0;
}

.login-form {
  background: transparent;
}

.login-btn-wrap {
  margin: 24px 16px 0;
}
</style>
