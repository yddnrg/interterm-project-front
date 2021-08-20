import Vue from 'vue'
import VueRouter from 'vue-router'
import loginRouters from './moudules/LoginRouters'
import homeRouters from './moudules/HomeRouters.js'

Vue.use(VueRouter)

const routes = [
  ...homeRouters
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
