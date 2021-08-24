export default [
  {
    path: "/login",
    name: "Login",
    component: () => import("../../views/account/Login.vue"),
  },
  {
    path: "/find_password",
    name: "FindPsw",
    component: () => import("../../views/account/FindPsw.vue"),
  },
  {
    path: "/user/home",
    name: "User",
    component: () => import("../../views/account/User.vue"),
    children: [
      {
        path: "/recycle",
        name: "recycle",
        component: () => import("../../views/form/recycle/Recycle.vue"),
      },
      {
        path: "/manage",
        name: "Manage",
        component: () => import("../../views/form/manage/Manage.vue"),
      },
      {
        path: '/userinfo',
        name: 'UserInfo',
        component: () => import('../../views/account/UserInfo.vue')
      },
    ],
  },


];
