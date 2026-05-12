<template>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm dark:bg-gray-900/95 dark:border-gray-700">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2 group">
          <div class="w-8 h-8 bg-navy-700 rounded-lg flex items-center justify-center group-hover:bg-gold-400 transition-colors duration-200">
            <svg class="w-5 h-5 text-gold-400 group-hover:text-navy-800 transition-colors" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </div>
          <span class="font-display font-bold text-xl text-navy-700 dark:text-white">Best<span class="text-gold-400">Loans</span></span>
        </RouterLink>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-navy-700 hover:bg-navy-50 transition-all duration-150 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800"
            active-class="text-navy-700 bg-navy-50 font-semibold dark:text-white dark:bg-gray-800"
          >
            {{ link.label }}
          </RouterLink>
        </nav>

        <!-- CTA, Dark Toggle & Mobile Menu -->
        <div class="flex items-center gap-2">
          <RouterLink to="/apply" class="hidden md:inline-flex btn-primary text-sm py-2 px-4">
            Apply Now
          </RouterLink>

          <!-- Dark Mode Toggle -->
          <button
            @click="toggleDark()"
            class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          >
            <!-- Sun icon (shown in dark mode) -->
            <svg v-if="isDark" class="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
            </svg>
            <!-- Moon icon (shown in light mode) -->
            <svg v-else class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
            </svg>
          </button>

          <button @click="menuOpen = !menuOpen" class="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <svg class="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="!menuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition name="slide">
        <div v-if="menuOpen" class="md:hidden py-3 border-t border-gray-100 dark:border-gray-700">
          <nav class="flex flex-col gap-1">
            <RouterLink
              v-for="link in navLinks"
              :key="link.path"
              :to="link.path"
              @click="menuOpen = false"
              class="px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:text-navy-700 hover:bg-navy-50 transition dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800"
              active-class="text-navy-700 bg-navy-50 font-semibold dark:text-white dark:bg-gray-800"
            >
              {{ link.label }}
            </RouterLink>
            <RouterLink to="/apply" @click="menuOpen = false" class="btn-primary text-sm mt-2 text-center">
              Apply Now
            </RouterLink>
          </nav>
        </div>
      </Transition>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useDark } from '../composables/useDark'

const menuOpen = ref(false)
const { isDark, toggleDark } = useDark()

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/apply', label: 'Apply' },
  { path: '/status', label: 'Track Status' },
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/about', label: 'About' },
]
</script>

<style scoped>
.slide-enter-active, .slide-leave-active {
  transition: all 0.2s ease;
}
.slide-enter-from, .slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
