import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'  // Ensure these paths are correct
import TimerDetails from '../views/TimerDetails.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/timer/:id', component: TimerDetails, props: true }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
