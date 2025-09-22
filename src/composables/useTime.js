// src/composables/useTime.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useTime(timezone = 'UTC') {
  const localisedTime = ref('')
  let intervalId = null

  function updateTime() {
    try {
      const now = new Date()
      // Use Intl.DateTimeFormat for timezone support
      localisedTime.value = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: timezone,
        hour12: false
      }).format(now)
    } catch (e) {
      localisedTime.value = 'Invalid timezone'
    }
  }

  onMounted(() => {
    updateTime()
    intervalId = setInterval(updateTime, 10000)
  })

  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId)
  })

  return { localisedTime }
}
