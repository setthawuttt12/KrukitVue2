import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/users/:id', name: 'user',component: () => import('../views/UserView.vue') },
    { path: '/:pathMatch(.*)*',component: () => import('../views/NotFoundView.vue') },
    { path: '/about',component: () => import('../views/AboutView.vue') },
    { path: '/contact',component: () => import('../views/Contact.vue') },
    { path: '/login',component: () => import('../views/login.vue') },
    { path: '/signUp',component: () => import('../views/signUp.vue') }
  ],
})
export default router
