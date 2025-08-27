<template>
  <div class="hl-tabs" role="tablist">
    <div class="hl-tabs__nav">
      <button
        v-for="(tab, i) in items"
        :key="tab.value"
        class="hl-tab-btn"
        :class="{ 'is-active': modelValue===tab.value }"
        role="tab"
        :aria-selected="modelValue===tab.value"
        :tabindex="modelValue===tab.value?0:-1"
        @click="$emit('update:modelValue', tab.value)"
        @keydown.arrow-right.prevent="focusNext(i)"
        @keydown.arrow-left.prevent="focusPrev(i)"
      >{{ tab.label }}</button>
    </div>
    <div class="hl-tabs__content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ items: { label: string, value: string }[], modelValue: string }>()
defineEmits(['update:modelValue'])
function focusNext(i: number) {
  const btns = document.querySelectorAll('.hl-tab-btn') as NodeListOf<HTMLButtonElement>
  btns[Math.min(i+1, btns.length-1)].focus()
}
function focusPrev(i: number) {
  const btns = document.querySelectorAll('.hl-tab-btn') as NodeListOf<HTMLButtonElement>
  btns[Math.max(i-1, 0)].focus()
}
</script>

<style scoped>
.hl-tabs__nav { display: flex; gap: 8px; border-bottom: 1px solid var(--hl-color-border); }
.hl-tab-btn {
  background: transparent; border: none; padding: 8px 12px; cursor: pointer;
  border-bottom: 2px solid transparent; color: var(--hl-color-sub-text);
}
.is-active { color: var(--hl-color-text); border-color: var(--hl-color-primary); }
</style>
