import { ref, watch, onMounted } from 'vue'

const isDark = ref(false)

export function useDark() {
  onMounted(() => {
    const stored = localStorage.getItem('bl-dark')
    if (stored === 'true' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      isDark.value = true
    }
    applyDark(isDark.value)
  })

  watch(isDark, (val) => {
    applyDark(val)
    localStorage.setItem('bl-dark', val)
  })

  function applyDark(val) {
    document.documentElement.classList.toggle('dark', val)
  }

  function toggleDark() {
    isDark.value = !isDark.value
  }

  return { isDark, toggleDark }
}
