<script setup>
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import MainSidebar from './components/MainSidebar.vue'
</script>

<template>
  <header>
    <div class="wrapper">
      <MainSidebar/>

      <nav class="flex gap-4 my-4">
        <RouterLink class="hover:text-pink-50 hover:underline" active-class="font-bold underline" to="/">Home</RouterLink>
        <RouterLink class="hover:text-pink-50 hover:underline" active-class="font-bold underline" to="/projects">Projects</RouterLink>
        <RouterLink class="hover:text-pink-50 hover:underline" active-class="font-bold underline" to="/credits">Credits</RouterLink>
      </nav>
    </div>
  </header>
  <hr class="lg:hidden"/>

  <RouterView class="max-h-screen overflow-y-auto lg:py-8"/>
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}
</style>
