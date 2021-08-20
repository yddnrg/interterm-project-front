export default [
  {
    path: "/newQuestionnire",
    name: "newQuestionnire",
    component: () => import("../../views/newQuestionnire.vue"),
  },
  {
    path: "/manageQuestionnire",
    name: "manageQuestionnire",
    component: () => import("../../views/manageQuestionnire.vue"),
  },
];
