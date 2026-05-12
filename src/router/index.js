import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Apply from '../views/Apply.vue'
import Status from '../views/Status.vue'
import Dashboard from '../views/Dashboard.vue'
import About from '../views/About.vue'

const routes = [
  { path: '/', component: Home, meta: { title: 'BestLoans — Home' } },
  { path: '/apply', component: Apply, meta: { title: 'Apply for a Mortgage — BestLoans' } },
  { path: '/status', component: Status, meta: { title: 'Check Application Status — BestLoans' } },
  { path: '/dashboard', component: Dashboard, meta: { title: 'Broker Dashboard — BestLoans' } },
  { path: '/about', component: About, meta: { title: 'About Us — BestLoans' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() { return { top: 0 } }
})

router.afterEach((to) => {
  document.title = to.meta.title || 'BestLoans'
})

export default router
