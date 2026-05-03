<script setup>
import { ref } from 'vue'
import { useTime } from '@/composables/useTime.js'
const { localisedTime } = useTime('Europe/London')
const infoOpen = ref(false)
</script>

<template>
  <div class="flex flex-col gap-6 mb-6">
    <div>
    <h1 class="text-5xl text-pink-400 font-bold mb-2">@leafedfox</h1>
    <p class="text-4xl">
      🏳️‍⚧️🏳️‍🌈<span title="Yeah, I'm sorry. If it helps, I hate being british sooooo">🇬🇧</span>
    </p>
    <p>
    <a href="https://leafedfox.xyz"><img class="badge mt-2 ml-1" src="@/assets/leafedfox_80x15.png"></a>
    <a href="https://tgirl.dog"><img class="badge mt-2 ml-1" src="@/assets/tgirl-dog.png"></a>
    </p>
    </div>
    <div>
    <h2
      class="text-lg text-pink-300 font-bold flex justify-between items-center cursor-pointer lg:cursor-default"
      @click="infoOpen = !infoOpen"
    >
      useful information
      <span class="lg:hidden text-xs">{{ infoOpen ? '▾' : '▸' }}</span>
    </h2>
    <div :class="{ 'hidden lg:block': !infoOpen }">
      <p><strong>Pronouns:</strong> she/they/it</p>
      <p><strong>TZ:</strong> Europe/London<br />(The time for me is: <span class="font-black">{{ localisedTime }}</span>)</p>
    </div>
    </div>
  </div>
</template>

<style scoped>
img.badge { 
    image-rendering: optimizeSpeed;             /* STOP SMOOTHING, GIVE ME SPEED  */
    image-rendering: -moz-crisp-edges;          /* Firefox                        */
    image-rendering: -o-crisp-edges;            /* Opera                          */
    image-rendering: -webkit-optimize-contrast; /* Chrome (and eventually Safari) */
    image-rendering: pixelated;                 /* Universal support since 2021   */
    image-rendering: optimize-contrast;         /* CSS3 Proposed                  */
    -ms-interpolation-mode: nearest-neighbor;   /* IE8+                           */
    display: inline;
    margin-right: 0.5rem;
}
</style>
