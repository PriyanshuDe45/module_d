<script setup>
import {ref, onMounted} from 'vue'

const currentTheme = ref('light');

function applyTheme(newTheme) {
  currentTheme.value = newTheme
  localStorage.setItem('savedTheme', newTheme)

  let actualTheme = newTheme
  if (newTheme === 'system') {
    actualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  document.body.setAttribute('data-bs-theme', actualTheme)
}

onMounted(() => {
  if (localStorage.getItem('savedTheme')) {
    applyTheme(localStorage.getItem('savedTheme'))
  }
})
</script>

<template>
  <div class="p-4">
    <h2 class="mb-4">Settings</h2>
    <div class="d-flex gap-2">
      <button
          class="btn"
          :class="currentTheme === 'light' ? 'btn-primary' : 'btn-outline-primary'"
          @click="applyTheme('light')"
      >Light
      </button>

      <button
          class="btn"
          :class="currentTheme === 'dark' ? 'btn-primary' : 'btn-outline-primary'"
          @click="applyTheme('dark')"
      >Dark
      </button>


      <button
          class="btn"
          :class="currentTheme === 'system' ? 'btn-primary' : 'btn-outline-primary'"
          @click="applyTheme('system')"
      >System
      </button>
    </div>
  </div>
</template>