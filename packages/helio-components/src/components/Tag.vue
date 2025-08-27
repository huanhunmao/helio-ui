<template>
  <span class="hl-tag" :class="`hl-tag--${type}`"><slot /></span>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ type?: 'default'|'success'|'warning'|'danger' }>(), { type: 'default' })
</script>

<style scoped>
.hl-tag { display: inline-block; padding: 2px 8px; border-radius: var(--hl-radius-pill); border: 1px solid var(--hl-color-border); background: #fff; }
.hl-tag--success { background: rgba(16,185,129,.12); color: #067a55; border-color: rgba(16,185,129,.3); }
.hl-tag--warning { background: rgba(245,158,11,.12); color: #8a5a0a; border-color: rgba(245,158,11,.3); }
.hl-tag--danger  { background: rgba(239,68,68,.12); color: #8a1212; border-color: rgba(239,68,68,.3); }
</style>
