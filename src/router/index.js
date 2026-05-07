import { createRouter, createWebHistory } from 'vue-router'
import StarBackground from '../components/StarBackground.vue'
import Hero from '../components/Hero.vue'
import Portfolio from '../components/Portfolio.vue'
import Footer from '../components/Footer.vue'
import AdminLogin from '../components/AdminLogin.vue'
import AdminDashboard from '../components/AdminDashboard.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: {
      template: `
        <div class="page-wrapper">
          <StarBackground />
          <Hero />
          <Portfolio />
          <Footer />
        </div>
      `,
      components: { StarBackground, Hero, Portfolio, Footer }
    }
  },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: AdminLogin
  },
  {
    path: '/admin/dashboard',
    name: 'admin-dashboard',
    component: AdminDashboard
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
