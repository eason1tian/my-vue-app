import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/page1', component: () => import('../views/Page1.vue') },
    { path: '/page2', component: () => import('../views/Page2.vue') },
    { path: '/page3', component: () => import('../views/Page3.vue') },
    { path: '/page4', component: () => import('../views/Page4.vue') },
  ],
})

export default router
