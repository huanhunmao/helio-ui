<template>
  <div class="hl-form-item">
    <label v-if="label" class="hl-form-item__label">{{ label }}</label>
    <div class="hl-form-item__control" :class="{ 'is-error': !!error }">
      <slot />
      <div v-if="error" class="hl-form-item__error" role="alert">{{ error }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, ref, watch } from 'vue'
const props = defineProps<{ prop: string, label?: string }>()

const form: any = inject('hl-form')
const error = ref<string>('')
async function run() {
  const ret = await form.validateField(props.prop, form.model[props.prop])
  error.value = ret === true ? '' : String(ret)
}
watch(() => form.model[props.prop], run, { immediate: true })
</script>

<style scoped>
.hl-form-item { margin-bottom: 12px; }
.hl-form-item__label { display: inline-block; width: 120px; color: var(--hl-color-sub-text); }
.hl-form-item__control { display: inline-flex; flex-direction: column; width: 360px; }
.hl-form-item__error { margin-top: 6px; color: var(--hl-color-danger); font-size: var(--hl-font-size-sm); }
.is-error :deep(input), .is-error :deep(textarea), .is-error :deep(.hl-input) {
  border-color: var(--hl-color-danger);
}
</style>
