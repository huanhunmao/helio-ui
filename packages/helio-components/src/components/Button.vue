<template>
  <button
    class="hl-btn hl-focus"
    :class="[typeClass, sizeClass, { 'hl-block': block, 'is-loading': loading, 'is-round': round }]"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : 'false'"
    @click="onClick"
  >
    <span v-if="loading" class="hl-spinner" aria-hidden="true"></span>
    <slot />
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{
  type?: 'primary'|'secondary'|'danger'|'text'|'link',
  size?: 'sm'|'md'|'lg',
  block?: boolean,
  round?: boolean,
  loading?: boolean,
  disabled?: boolean
}>()

const emit = defineEmits<{ (e:'click', ev: MouseEvent): void }>()

const typeClass = computed(() => `hl-btn--${props.type || 'primary'}`)
const sizeClass = computed(() => `hl-btn--${props.size || 'md'}`)
function onClick(e: MouseEvent) { if (!props.loading && !props.disabled) emit('click', e) }
</script>

<style scoped>
.hl-btn {
  display: inline-flex; align-items: center; justify-content: center;
  gap: 8px; cursor: pointer; user-select: none;
  border: 1px solid var(--hl-color-border);
  padding: 6px 12px; border-radius: var(--hl-radius-md);
  font-size: var(--hl-font-size-md); background: #fff; color: var(--hl-color-text);
  transition: all .2s ease; box-shadow: var(--hl-shadow-sm);
}
.hl-btn:hover { transform: translateY(-1px); box-shadow: var(--hl-shadow-md); }
.hl-btn:disabled { opacity: .6; cursor: not-allowed; }

.hl-btn--primary { background: var(--hl-color-primary); color: var(--hl-color-primary-text); border-color: var(--hl-color-primary); }
.hl-btn--secondary { background: #fff; color: var(--hl-color-text); }
.hl-btn--danger { background: var(--hl-color-danger); color: #fff; border-color: var(--hl-color-danger); }
.hl-btn--text { background: transparent; border-color: transparent; color: var(--hl-color-primary); box-shadow: none; }
.hl-btn--link { background: transparent; border-color: transparent; color: var(--hl-color-primary); text-decoration: underline; box-shadow: none; }

.hl-btn--sm { padding: 4px 8px; font-size: var(--hl-font-size-sm); }
.hl-btn--md { padding: 6px 12px; font-size: var(--hl-font-size-md); }
.hl-btn--lg { padding: 10px 16px; font-size: var(--hl-font-size-lg); }

.hl-block { width: 100%; }
.is-round { border-radius: var(--hl-radius-pill); }
.hl-spinner {
  width: 14px; height: 14px; border-radius: 999px;
  border: 2px solid rgba(255,255,255,.6); border-top-color: rgba(255,255,255,1);
  animation: spin 1s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg) } }
</style>
