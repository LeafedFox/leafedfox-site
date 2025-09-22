<script setup>

// Get the current time in Europe/London
import { useTime } from '@/composables/useTime.js'
const { localisedTime } = useTime('Europe/London')

</script>

<template>
  <div class="flex flex-col gap-2">
    <h1 class="text-5xl text-pink-300 font-medium mb-2">@leafedfox</h1>
    <p class="text-4xl">
      🏳️‍⚧️🏳️‍🌈<span title="Yeah, I'm sorry. If it helps, I hate being british sooooo">🇬🇧</span>
    </p>
    <h2 class="text-lg text-pink-200 font-medium">useful information</h2>
    <p>TZ: Europe/London<br />(The time for me is: <span class="font-black">{{ localisedTime }}</span>)</p>

  </div>
</template>

<style scoped>

</style>
