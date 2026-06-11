import { createRouter,createWebHistory } from 'vue-router'
import Carparks from '../views/Carparks.vue'
import Events from '../views/Events.vue'
import Weather from '../views/Weather.vue'
import Settings from '../views/Settings.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path : '/', component : Carparks},
        { path:'/events', component : Events},
        { path: '/weather',component:  Weather},
        { path: '/settings', component: Settings}
    ]
})

export default router
