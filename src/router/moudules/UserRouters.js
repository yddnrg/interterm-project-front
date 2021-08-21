export default [
  {
    path: "/user",
    name: "User",
    component: () => import("../../views/User.vue"),
    redirect:"info",
    children: [
      {
        path: "/editor",
        name: "Editor",
        component: () => import("../../views/form/editor/index.vue"),
      },
      {
        path: "/manage",
        name: "Manage",
        component: () => import("../../views/Manage.vue"),
      },
      {
        path: "/recycle",
        name: "recycle",
        component: () => import("../../views/Recycle.vue"),
      },
      {
        path: "/info",
        name: "info",
        component: () => import("../../views/Info.vue"),
      },
    ],
  },
];
