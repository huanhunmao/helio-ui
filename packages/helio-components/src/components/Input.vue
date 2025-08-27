<template>
  <div class="hl-input hl-focus" :class="{ 'is-disabled': disabled }">
    <span v-if="$slots.prefix" class="hl-input__prefix"><slot name="prefix" /></span>
    <input
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @change="$emit('change', modelValue)"
    />
    <span v-if="clearable && modelValue" class="hl-input__clear" role="button" tabindex="0" @click="$emit('update:modelValue', '')" aria-label="clear">×</span>
    <span v-if="$slots.suffix" class="hl-input__suffix"><slot name="suffix" /></span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
}>()
defineEmits(['update:modelValue','change'])
</script>

<style scoped>
.hl-input {
  display: inline-flex; align-items: center; gap: 6px;
  border: 1px solid var(--hl-color-border);
  padding: 6px 10px; border-radius: var(--hl-radius-md);
  background: #fff; color: var(--hl-color-text);
}
.hl-input input {
  border: none; outline: none; background: transparent; color: inherit; width: 100%;
}
.hl-input__prefix, .hl-input__suffix { color: var(--hl-color-sub-text); }
.hl-input__clear { cursor: pointer; color: var(--hl-color-sub-text); }
.is-disabled { opacity: .6; cursor: not-allowed; }
</style>
