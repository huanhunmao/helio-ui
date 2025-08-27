import { onMounted, ref } from 'vue'

export function useTheme() {
  const theme = ref<'light'|'dark'>(
    (document.documentElement.getAttribute('data-theme') as 'light'|'dark') || 'light'
  )
  const setTheme = (t: 'light'|'dark') => {
    theme.value = t
    document.documentElement.setAttribute('data-theme', t)
  }
  onMounted(() => setTheme(theme.value))
  return { theme, setTheme }
}
