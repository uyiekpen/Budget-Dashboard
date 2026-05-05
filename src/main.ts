import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './styles/globals.css'

// Import pages
import Dashboard from './pages/Dashboard.vue'
import Transactions from './pages/Transactions.vue'
import Categories from './pages/Categories.vue'
import Budget from './pages/Budget.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/transactions', component: Transactions },
  { path: '/categories', component: Categories },
  { path: '/budget', component: Budget }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
