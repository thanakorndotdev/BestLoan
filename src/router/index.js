import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Apply from '../views/Apply.vue'
import Status from '../views/Status.vue'

const routes = [
  { path: '/', component: Home, meta: { title: 'BestLoans — Home' } },
  { path: '/apply', component: Apply, meta: { title: 'Apply for a Mortgage — BestLoans' } },
  { path: '/status', component: Status, meta: { title: 'Check Application Status — BestLoans' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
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
