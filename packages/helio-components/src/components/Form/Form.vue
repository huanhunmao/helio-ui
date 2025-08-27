<template>
  <form class="hl-form" @submit.prevent="onSubmit">
    <slot />
  </form>
</template>

<script setup lang="ts">
import { provide, reactive } from 'vue'
import type { Rules } from './types'
const props = defineProps<{ model: Record<string, any>, rules?: Rules }>()
const emit = defineEmits<{ (e:'submit', valid: boolean): void }>()

const ctx = reactive({
  model: props.model,
  rules: props.rules || {},
  async validateField(key: string, value: any) {
    const rules = ctx.rules[key] || []
    for (const r of rules) {
      if (r.required && (value === undefined || value === null || value === '')) return r.message || '必填项'
      if (r.validator) {
        const ret = await r.validator(value)
        if (ret !== true) return typeof ret === 'string' ? ret : '校验失败'
      }
    }
    return true
  }
})
provide('hl-form', ctx)

async function onSubmit() {
  const keys = Object.keys(ctx.rules)
  const results = await Promise.all(keys.map(k => ctx.validateField(k, ctx.model[k])))
  const ok = results.every(r => r === true)
  emit('submit', ok)
}
</script>

<style scoped>
.hl-form { display: block; }
</style>
