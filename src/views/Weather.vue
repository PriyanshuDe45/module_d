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
      <div v-for="item in weatherData" class="list-item d-flex flex-column align-items-center justify-content-center gap-4" :key="item.date">
        <h2 class="display-5 fw-bold">{{ item.date }}</h2>
        <component :is="getSvg(item.status)"></component>

        <p>{{ item.lower_temperature }} - {{ item.upper_temperature }} *C</p>
        <p>{{ item.status }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  height: 70vh;
  overflow-x:scroll;
  overflow-y:hidden ;
  scroll-snap-type: x mandatory;
}

.wrapper::-webkit-scrollbar {
  display: none;
}

.slider{
  height: 100%;
  display: flex;
}

.list-item{
  min-width: 100vw;
  height: 100%;
  scroll-snap-align:center;
  text-align: center;
}
:deep(svg) path {
  stroke: #1c3e60;
  stroke-width: 1px;
  fill: none;
}

:deep(svg):hover path {

  animation: 2s dashAnim infinite alternate;
}

@keyframes dashAnim {
  0% {
    stroke-dasharray: 50;
    stroke-dashoffset: 200;
  }
  100% {
    stroke-dasharray: 200;
    stroke-dashoffset: 0;
  }
}


</style>