<script setup>
import {ref, onMounted} from 'vue'
import Cloudy from '../components/Cloudy.vue'
import Rainy from '../components/Rainy.vue'
import Sunny from '../components/Sunny.vue'


const weatherData = ref([])

onMounted(() => {
  fetch('http://localhost/module_d_api.php/weather.json')
      .then(res => res.json())
      .then(data => {
        weatherData.value = data
      })
})

function getSvg(status) {
  if (status === 'Cloudy') return Cloudy
  if (status === 'Rainy') return Rainy
  if (status === 'Sunny') return Sunny
}
</script>

<template>
  <div class="wrapper">
    <div class="slider">
      <div v-for="item in weatherData" class="list-item" :key="item.date">
        <h2>{{ item.date }}</h2>
        <component :is="getSvg(item.status)"></component>

        <p>{{ item.lower_temperature }} - {{ item.upper_temperature }} *C</p>
        <p>{{ item.status }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  overflow-x:scroll;
  scroll-snap-type: x mandatory;
}

.slider{
  display: flex;
}

.list-item{
  min-width: 100vw;
  scroll-snap-align:center;
  text-align: center;
}

</style>