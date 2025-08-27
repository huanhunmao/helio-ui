<template>
  <Teleport to="body">
    <div v-if="modelValue" class="hl-dialog__mask" @click="handleMask">
      <div
        class="hl-dialog hl-focus"
        role="dialog"
        :aria-label="title || t('dialog.title')"
        aria-modal="true"
        @click.stop
        ref="panelRef"
        :style="{ width }"
      >
        <header class="hl-dialog__header">
          <strong>{{ title || t('dialog.title') }}</strong>
          <button class="hl-dialog__close" aria-label="close" @click="close">×</button>
        </header>
        <section class="hl-dialog__body">
          <slot />
        </section>
        <footer class="hl-dialog__footer">
          <slot name="footer">
            <hl-button type="secondary" @click="close">{{ t('close') }}</hl-button>
          </slot>
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from '../hooks/useI18n'
const props = withDefaults(defineProps<{
  modelValue: boolean,
  title?: string,
  width?: string,
  closeOnEsc?: boolean,
  closeOnClickMask?: boolean
}>(), { width: '520px', closeOnEsc: true, closeOnClickMask: true })
const emit = defineEmits(['update:modelValue'])
const { t } = useI18n()

const panelRef = ref<HTMLElement|null>(null)
let lastActive: Element | null = null
function trapFocus() {
  lastActive = document.activeElement
  panelRef.value?.focus()
}
function restoreFocus() {
  if (lastActive instanceof HTMLElement) lastActive.focus()
}

function close(){ emit('update:modelValue', false) }
function onKeydown(e: KeyboardEvent){ if (e.key === 'Escape' && props.closeOnEsc) close() }
function handleMask(){ if (props.closeOnClickMask) close() }

onMounted(() => { document.addEventListener('keydown', onKeydown) })
onBeforeUnmount(() => { document.removeEventListener('keydown', onKeydown) })

watch(() => props.modelValue, v => { v ? trapFocus() : restoreFocus() })
</script>

<style scoped>
.hl-dialog__mask {
  position: fixed; inset: 0; background: rgba(0,0,0,.45);
  display: flex; align-items: center; justify-content: center; z-index: 1000;
}
.hl-dialog {
  background: var(--hl-color-bg); color: var(--hl-color-text);
  border: 1px solid var(--hl-color-border);
  border-radius: var(--hl-radius-lg);
  box-shadow: var(--hl-shadow-md);
  outline: none;
}
.hl-dialog__header, .hl-dialog__footer { padding: 12px 16px; }
.hl-dialog__body { padding: 16px; }
.hl-dialog__header { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--hl-color-border); }
.hl-dialog__footer { text-align: right; border-top: 1px solid var(--hl-color-border); }
.hl-dialog__close { background: transparent; border: none; cursor: pointer; font-size: 18px; }
</style>
