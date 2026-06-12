<script setup>
import {ref, onMounted, watch} from 'vue'


//Data Fetching
const events = ref([])
const nextUrl = ref('http://localhost/module_d_api.php/events.json')

function getData() {
  fetch(nextUrl.value)
      .then(res => res.json())
      .then(data => {
            events.value.push(...data.events)
            nextUrl.value = 'http://localhost' + data.pages.next
      })
}



//Date Filter
const startDate = ref('')
const endDate = ref('')



watch([startDate, endDate],()=>{
  events.value=[]
  nextUrl.value=`http://localhost/module_d_api.php/events.json`

  const url = new URLSearchParams()

  if(starDate.value!==''){
    url.set('beginning_date',startDate.value)
  }
  if(endDate.value!==''){
    url.set('ending_date',endDate.value)
  }

  nextUrl.value = nextUrl.value + "?" + url.toString()
  getData()
})


const checker = ref(null)

onMounted(() => {
  getData()

  const observer = new IntersectionObserver(entries => {
      if(entries[0].isIntersecting){
        getData()
      }
    })
  observer.observe(checker.value)
})


</script>


<template>
  <input type="date" v-model="startDate" name="startDate" id="startDate">
  <input type="date" v-model="endDate" name="endDate" id="endDate">
  <ul>
    <li v-for="item in events" :key="item.title">
      {{ item.title }} - {{ item.date }}
      <img :src="'http://localhost'+item.image" width="100">
    </li>
  </ul>
  <div ref="checker"></div>
</template>