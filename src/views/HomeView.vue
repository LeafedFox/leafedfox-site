<script setup>

import { DateTime } from 'luxon'
import { computed } from 'vue'

const londonToUser = (timeString) => {
  // Parse the time string as a DateTime in Europe/London timezone
  const londonTime = DateTime.fromFormat(timeString, 'HH:mm', { zone: 'Europe/London' })
  // Convert to the user's local timezone
  const userTime = londonTime.setZone(DateTime.local().zoneName)
  // Format the time for display
  return userTime.toLocaleString(DateTime.TIME_24_SIMPLE)
}

const nextWeekendStart = computed(() => {
  // Convert the next Saturday 09:00 in London time to the user's local timezone
  const now = DateTime.local()
  const daysUntilSaturday = (6 - now.weekday + 7) % 7
  const nextSaturdayLondon = now.plus({ days: daysUntilSaturday }).set({ hour: 9, minute: 0, second: 0, millisecond: 0 }).setZone('Europe/London')
  const nextSaturdayUser = nextSaturdayLondon.setZone(DateTime.local().zoneName)
  return nextSaturdayUser.toFormat('cccc d @ HH:mm')
})

</script>

<template>
  <main>
    <h1 class="text-4xl font-bold mb-4 text-pink-400">Hey there!</h1>
    <p class="mb-4">Welcome to my little corner of the web - I hope you enjoy your stay.</p>
    <h2 class="text-xl font-bold text-pink-400">My general availability</h2>
    <p class="italic text-gray-400 text-sm">The times below are in your local time :3</p>
    <p>🟠 Mon-Fri {{ londonToUser("09:00") }}-{{ londonToUser("17:00") }}</p>
    <p>🟡 Mon-Fri {{ londonToUser("07:30") }}-{{ londonToUser("09:00") }} & {{ londonToUser("17:00") }}-{{ londonToUser("18:30") }}</p>
    <p>🔴 Mon-Fri {{ londonToUser("00:00") }}-{{ londonToUser("07:30") }}</p>
    <p class="italic text-gray-400 text-sm">Weekends are generally available. My next weekend starts: {{ nextWeekendStart }}</p>
    <h2 class="text-xl font-bold text-pink-400 mt-6 mb-2">My dev stacks</h2>
    <h3 class="text-lg font-bold text-pink-300">Dev</h3>
    <ul class="list-none inline-block *:inline *:mr-2">
      <li>Laravel</li>
      <li>Vue.js</li>
    </ul>
    <h3 class="text-lg font-bold text-pink-300 mt-2">Homelab</h3>
    <ul class="list-none inline-block *:inline *:mr-2">
      <li>Docker</li>
      <li>Caddy</li>
      <li>Traefik</li>
      <li>Synapse</li>
    </ul>
  </main>
</template>
