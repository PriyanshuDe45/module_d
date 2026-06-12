<script setup>
import {ref, onMounted, computed, watch} from 'vue'


//Data Loading
const carparks = ref({})

onMounted(() => {

  fetch('http://localhost/module_d_api.php/carparks.json')
      .then(res => res.json())
      .then(data => {
        carparks.value = data
      })
})

//Pinning Location function
const pinnedNames = ref([])

function togglePin(place) {
  if (pinnedNames.value.includes(place)) {
    pinnedNames.value = pinnedNames.value.filter(p => p !== place)
  } else {
    pinnedNames.value.push(place)
  }
}

//Computed Filters
const pinnedKeys = computed(() => {
  return Object.keys(carparks.value).filter(place => pinnedNames.value.includes(place))
})

const unpinnedKeys = computed(() => {
  return Object.keys(carparks.value).filter(place => !pinnedNames.value.includes(place))
})

//Local Storage

if (localStorage.getItem('savedPins')) {
  pinnedNames.value = JSON.parse(localStorage.getItem('savedPins'))
}

watch(pinnedNames, () => {
  localStorage.setItem('savedPins', JSON.stringify(pinnedNames.value))
}, {deep: true})
</script>

<template>
  <h3>Pinned Carparks</h3>
  <ul>
    <li v-for="place in pinnedKeys" :key="place">
      {{ place }} - {{ carparks[place].availableSpaces }} spaces
      <button class="btn btn-sm btn-danger" @click="togglePin(place)">Unpin</button>
    </li>
  </ul>
  <ul>
    <li v-for="(data, place) in carparks" :key="place">
      {{ place }} - {{ data.availableSpaces }} spaces
      <button class="btn btn-sm btn-primary" @click="togglePin(place)">Pin</button>
    </li>
  </ul>
</template>