export default [
  {
    path: '/',
    name: 'Index',
    component: () => import('../../views/Index.vue')
  },
  {
    path: "/newQuestionnire",
    name: "newQuestionnire",
    component: () => import("../../views/newQuestionnire.vue"),
  },
]