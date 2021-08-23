export default [
  {
    path: "/editor",
    component: () => import("@/views/form/editor"),
  },
  {
    path: "/preview",
    meta: { requireLogin: true },
    component: () => import("@/views/form/preview"),
  },
];
