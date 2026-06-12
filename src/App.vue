<script setup>
import router from './router'

</script>

<template>
  
  <main>
    <router-view></router-view>
  </main>

  <footer>
    <router-link to="/">Carparks</router-link>
    <router-link to="/events">Events</router-link>
    <router-link to="/weather">Weather</router-link>
    <router-link to="/settings">Settings</router-link>
  </footer>
</template>

<style scoped>

header{
  position: fixed;
  top: 0;
}

footer{
  position: fixed;
  bottom: 0;
  width: 100%;
  padding-top: 50px;
  padding-bottom: 50px;
  display: flex;
  justify-content: space-around;
  align-items: center;
}

main{
  padding-top:50px;
  padding-bottom:50px;
}
</style>