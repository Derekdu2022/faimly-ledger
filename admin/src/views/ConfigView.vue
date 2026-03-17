<template>
  <n-card title="系统配置">
    <n-spin :show="loading">
      <n-form v-if="configs.length > 0" label-placement="left" label-width="160px">
        <n-form-item
          v-for="config in configs"
          :key="config.configKey"
          :label="labelMap[config.configKey] || config.configKey"
        >
          <n-input v-model:value="config.configValue" style="max-width: 300px;" />
        </n-form-item>
        <n-form-item>
          <n-button type="primary" :loading="saving" @click="handleSave">保存配置</n-button>
        </n-form-item>
      </n-form>
    </n-spin>
  </n-card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { NCard, NForm, NFormItem, NInput, NButton, NSpin, useMessage } from 'naive-ui'
import { adminApi, type SystemConfig } from '../api/admin'

const message = useMessage()
const configs = ref<SystemConfig[]>([])
const loading = ref(false)
const saving = ref(false)

const labelMap: Record<string, string> = {
  currency_unit: '默认货币单位',
  system_name: '系统名称',
  page_size: '每页默认条数',
}

async function fetchConfig() {
  loading.value = true
  try {
    const { data } = await adminApi.getConfig()
    configs.value = data
  } catch {
    message.error('加载配置失败')
  } finally {
    loading.value = false
  }
}

async function handleSave() {
  saving.value = true
  try {
    const payload = configs.value.map(c => ({ configKey: c.configKey, configValue: c.configValue }))
    await adminApi.updateConfig(payload)
    message.success('配置已保存')
  } catch {
    message.error('保存失败')
  } finally {
    saving.value = false
  }
}

onMounted(fetchConfig)
</script>
