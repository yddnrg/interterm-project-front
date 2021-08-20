export default [
  {
    path: '/',
    name: 'Home',
    component: () => import('../../views/Home.vue')
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../../views/About.vue')
  },
  {
    path: '/userinfo',
    name: 'UserInfo',
    component: () => import('../../views/UserInfo.vue')
  },
]