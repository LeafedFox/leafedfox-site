import { ref, watch } from 'vue'

const VALID_THEMES = ['default', 'win98', 'macosx']
const stored = localStorage.getItem('theme')
const theme = ref(VALID_THEMES.includes(stored) ? stored : 'default')

document.documentElement.dataset.theme = theme.value

watch(theme, (t) => {
  document.documentElement.dataset.theme = t
  localStorage.setItem('theme', t)
})

export function useTheme() {
  return {
    theme,
    setTheme: (t) => {
      if (VALID_THEMES.includes(t)) theme.value = t
    },
  }
}
