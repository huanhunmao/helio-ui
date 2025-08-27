import { inject, provide, ref } from 'vue'
import type { Messages } from '@helio/core/src/i18n/types'

const KEY = Symbol('hl-i18n')

export function createI18n(messages: Record<string, Messages>, locale = 'zh-CN') {
  const _locale = ref(locale)
  const _messages = ref(messages)
  const t = (path: string): string => {
    const segs = path.split('.')
    let cur: any = _messages.value[_locale.value] || {}
    for (const s of segs) {
      cur = cur?.[s]
      if (!cur) break
    }
    return typeof cur === 'string' ? cur : path
  }
  const setLocale = (loc: string) => { _locale.value = loc }
  const install = (app: any) => {
    app.provide(KEY, { t, setLocale, locale: _locale })
  }
  return { t, setLocale, locale: _locale, install }
}

export function useI18n() {
  const ctx = inject<any>(KEY)
  if (!ctx) throw new Error('Helio I18n not provided')
  return ctx
}
