export default [
  {
    path: '/',
    name: 'Index',
    component: () => import('../../views/Index.vue')
  },
  {
    path: '/userinfo',
    name: 'UserInfo',
    component: () => import('../../views/UserInfo.vue')
  },
]
