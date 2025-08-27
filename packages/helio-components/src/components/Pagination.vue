<template>
  <nav class="hl-pagination" role="navigation" aria-label="pagination">
    <button class="hl-page-btn" :disabled="page<=1" @click="set(page-1)">{{ t('pagination.prev') }}</button>
    <span class="hl-page-desc">{{ page }} / {{ pages }}</span>
    <button class="hl-page-btn" :disabled="page>=pages" @click="set(page+1)">{{ t('pagination.next') }}</button>
  </nav>
</template>

<script setup lang="ts">
import { useI18n } from '../hooks/useI18n'
const props = defineProps<{ total: number, pageSize: number, modelValue: number }>()
const emit = defineEmits(['update:modelValue','change'])
const { t } = useI18n()

const pages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))
const page = computed(() => Math.min(Math.max(1, props.modelValue || 1), pages.value))
function set(p: number){ emit('update:modelValue', p); emit('change', p) }
</script>

<style scoped>
.hl-pagination { display: inline-flex; align-items: center; gap: 8px; }
.hl-page-btn {
  padding: 6px 10px; border: 1px solid var(--hl-color-border); background: #fff; border-radius: var(--hl-radius-sm); cursor: pointer;
}
.hl-page-desc { color: var(--hl-color-sub-text); }
</style>
