<script setup>
import { RouterLink, RouterView } from 'vue-router'
import MainSidebar from './components/MainSidebar.vue'
import ThemeSwitcher from './components/ThemeSwitcher.vue'
import { useTheme } from '@/composables/useTheme.js'

const { theme } = useTheme()
</script>

<template>
  <!-- ── Win98 layout ── -->
  <template v-if="theme === 'win98'">
    <div class="win98-window">
      <div class="win98-titlebar">
        <div class="win98-titlebar-left">
          <span>📄 leafedfox.xyz</span>
        </div>
        <div class="win98-controls">
          <button title="Minimize">_</button>
          <button title="Maximize">□</button>
          <button title="Close">✕</button>
        </div>
      </div>
      <div class="win98-menubar">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Help</span>
      </div>
      <div class="win98-body">
        <aside class="win98-sidebar-pane">
          <MainSidebar />
          <nav class="win98-nav">
            <RouterLink to="/">Home</RouterLink>
            <RouterLink to="/projects">Projects</RouterLink>
            <RouterLink to="/credits">Credits</RouterLink>
          </nav>
        </aside>
        <div class="win98-content-pane">
          <RouterView />
        </div>
      </div>
    </div>
  </template>

  <!-- ── Mac OS X Aqua layout ── -->
  <template v-else-if="theme === 'macosx'">
    <div class="macosx-window">
      <div class="macosx-titlebar">
        <div class="macosx-traffic-lights">
          <button class="macosx-close" title="Close"></button>
          <button class="macosx-minimize" title="Minimize"></button>
          <button class="macosx-zoom" title="Zoom"></button>
        </div>
        <span class="macosx-title">leafedfox.xyz</span>
      </div>
      <div class="macosx-body">
        <aside class="macosx-sidebar-pane">
          <MainSidebar />
          <nav class="macosx-nav">
            <RouterLink to="/">Home</RouterLink>
            <RouterLink to="/projects">Projects</RouterLink>
            <RouterLink to="/credits">Credits</RouterLink>
          </nav>
        </aside>
        <div class="macosx-content-pane">
          <RouterView />
        </div>
      </div>
    </div>
  </template>

  <!-- ── Default layout ── -->
  <template v-else>
    <header>
      <div class="wrapper">
        <MainSidebar />
        <nav class="flex gap-4 my-4">
          <RouterLink class="hover:text-pink-50 hover:underline" active-class="font-bold underline" to="/">Home</RouterLink>
          <RouterLink class="hover:text-pink-50 hover:underline" active-class="font-bold underline" to="/projects">Projects</RouterLink>
          <RouterLink class="hover:text-pink-50 hover:underline" active-class="font-bold underline" to="/credits">Credits</RouterLink>
        </nav>
      </div>
    </header>
    <hr class="lg:hidden" />
    <RouterView class="max-h-screen overflow-y-auto lg:py-8" />
  </template>

  <ThemeSwitcher />
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}
</style>
