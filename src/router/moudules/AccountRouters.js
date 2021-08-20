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
];
