<script setup>
import { useTheme } from '@/composables/useTheme.js'

const { theme, setTheme } = useTheme()

const themes = [
  { id: 'default', label: '🌙 Default' },
  { id: 'win98',   label: '🖥 Win98'   },
  { id: 'macosx',  label: '🍎 Mac OS X' },
]
</script>

<template>
  <div class="theme-switcher">
    <button
      v-for="t in themes"
      :key="t.id"
      :class="{ active: theme === t.id }"
      @click="setTheme(t.id)"
    >{{ t.label }}</button>
  </div>
</template>

<style scoped>
.theme-switcher {
  position: fixed;
  bottom: 1.25rem;
  right: 1.25rem;
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(17, 24, 39, 0.9);
  border: 1px solid #374151;
  border-radius: 9999px;
  padding: 6px 10px;
  backdrop-filter: blur(4px);
}

.theme-switcher button {
  background: transparent;
  border: 1px solid transparent;
  border-radius: 9999px;
  color: #d1d5db;
  font-size: 0.75rem;
  padding: 3px 10px;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  white-space: nowrap;
}

.theme-switcher button:hover {
  background: #374151;
  color: #f9fafb;
}

.theme-switcher button.active {
  background: #f472b6;
  color: #111827;
  border-color: #f472b6;
  font-weight: bold;
}
</style>
